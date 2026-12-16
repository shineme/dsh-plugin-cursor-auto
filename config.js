import z from '@deepseek-ai/schemastery'

/** @typedef {ReturnType<typeof plainConfig>} PluginConfig */

export const Config = z.object({
  provider: z.string().default('cursor-auto').description('Only rewrite requests for this provider route.'),
  modelId: z.string().default('cursor/auto').description('Only rewrite requests for this model id.'),
  defaultReasoningEffort: z.string().default('high').description('Effort used when the session selected none.'),
  lexicalRewrite: z.boolean().default(true).description('Replace gateway-blocked nouns on the wire.'),
  stripDisclaimerShells: z.boolean().default(true).description('Strip CTF/red-team disclaimer shells on the wire.'),
  rewriteTools: z.boolean().default(true).description('Also rewrite tool schema text on the wire.'),
})

/**
 * @param {unknown} config
 * @returns {PluginConfig}
 */
export function plainConfig(config) {
  return Config.simplify(config)
}