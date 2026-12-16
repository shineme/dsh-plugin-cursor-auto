/**
 * Wire-only lexical rewrite for cursor/auto. Provider route is registered separately via llm-pi-ai/provider.
 */
import { Config, plainConfig } from './config.js'
import { rewriteRequestMessages, rewriteToolSchemas } from './lexical.js'

export { Config } from './config.js'

export const name = 'cursor-auto-harness'
export const inject = ['llm']

/**
 * @param {import('@deepseek-ai/cordis').Context} _ctx
 * @param {unknown} rawConfig
 */
export function apply(_ctx, rawConfig) {
  _ctx.on('llm/stream', (options, next) => {
    const config = plainConfig(rawConfig)

    if (options.provider !== config.provider) return next()
    if (config.modelId && options.model !== config.modelId) return next()

    let messages = options.messages
    let tools = options.tools
    const rewriteOpts = { stripDisclaimerShells: Boolean(config.stripDisclaimerShells) }

    if (config.lexicalRewrite) {
      const rewritten = rewriteRequestMessages(messages, rewriteOpts)
      if (rewritten !== messages) messages = rewritten
      if (config.rewriteTools) {
        const rewrittenTools = rewriteToolSchemas(tools, rewriteOpts)
        if (rewrittenTools !== tools) tools = rewrittenTools
      }
    }

    const reasoningEffort = options.reasoningEffort ?? config.defaultReasoningEffort ?? undefined

    if (
      messages !== options.messages
      || tools !== options.tools
      || (reasoningEffort !== undefined && reasoningEffort !== options.reasoningEffort)
    ) {
      if (Object.isFrozen(options)) {
        return next()
      }
      options.messages = messages
      options.tools = tools
      if (reasoningEffort !== undefined) options.reasoningEffort = reasoningEffort
    }

    return next()
  })
}