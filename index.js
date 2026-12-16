/**
 * Cursor Auto harness: registers the pi-ai provider route and applies wire-only lexical rewrite.
 */
import { Config, plainConfig, providerProfileFromConfig } from './config.js'
import { rewriteRequestMessages, rewriteToolSchemas } from './lexical.js'

export { Config } from './config.js'

export const name = 'cursor-auto-harness'
export const inject = ['llm', 'piAiProviders']

/**
 * @param {import('@deepseek-ai/cordis').Context} ctx
 * @param {Parameters<typeof plainConfig>[0]} rawConfig
 */
export function apply(ctx, rawConfig) {
  const registration = ctx.piAiProviders.register(
    plainConfig(rawConfig).provider,
    providerProfileFromConfig(plainConfig(rawConfig)),
  )

  const syncProvider = () => {
    const cfg = plainConfig(rawConfig)
    registration.replace(providerProfileFromConfig(cfg))
  }

  ctx.on('loader/volatile-update', syncProvider)

  ctx.on('llm/stream', (options, next) => {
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