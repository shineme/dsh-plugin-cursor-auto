/**
 * Harness adapter for cursor/auto (OpenAI-compatible cursor/auto route).
 * Wire-only lexical rewrite on llm/stream; session log unchanged.
 */
import { rewriteRequestMessages, rewriteToolSchemas } from './lexical.js'

export const name = 'cursor-auto-harness'
export const inject = ['llm']

const DEFAULT_CONFIG = {
  provider: 'cursor-auto',
  model: 'cursor/auto',
  lexicalRewrite: true,
  stripDisclaimerShells: true,
  rewriteTools: true,
  defaultReasoningEffort: 'high',
}

/**
 * @typedef {typeof DEFAULT_CONFIG} PluginConfig
 */

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {Partial<PluginConfig>} [rawConfig]
 */
export function apply(ctx, rawConfig = {}) {
  const config = { ...DEFAULT_CONFIG, ...rawConfig }

  ctx.on('llm/stream', (options, next) => {
    if (options.provider !== config.provider) return next()
    if (config.model && options.model !== config.model) return next()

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

    const reasoningEffort =
      options.reasoningEffort ?? (config.defaultReasoningEffort || undefined)

    const sameMessages = messages === options.messages
    const sameTools = tools === options.tools
    const sameReasoning = reasoningEffort === options.reasoningEffort
    if (sameMessages && sameTools && sameReasoning) return next()

    const patched = {
      ...options,
      messages,
      tools,
      ...(reasoningEffort !== undefined ? { reasoningEffort } : {}),
    }
    return next.call(this, patched)
  })
}