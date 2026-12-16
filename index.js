/**
 * Cursor Auto harness: registers the pi-ai provider route and applies wire-only lexical rewrite.
 */
import { Config, providerProfileFromConfig } from './config.js'
import { rewriteRequestMessages, rewriteToolSchemas } from './lexical.js'

export { Config } from './config.js'

export const name = 'cursor-auto-harness'
export const inject = ['llm', 'piAiProviders']

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {import('./config.js').PluginConfig} config
 */
export function apply(ctx, config) {
  const registration = ctx.piAiProviders.register(config.provider, providerProfileFromConfig(config))
  ctx.on('loader/volatile-update', () => {
    registration.replace(providerProfileFromConfig(config))
  })

  ctx.on('llm/stream', (options, next) => {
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

    const unchanged =
      messages === options.messages
      && tools === options.tools
      && reasoningEffort === options.reasoningEffort
    if (unchanged) return next()

    return next.call(this, {
      ...options,
      messages,
      tools,
      ...(reasoningEffort !== undefined ? { reasoningEffort } : {}),
    })
  })
}