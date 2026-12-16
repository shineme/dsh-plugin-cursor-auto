import z from '@deepseek-ai/schemastery'

/** @typedef {ReturnType<typeof plainConfig>} PluginConfig */

export const Config = z.object({
  provider: z.string().default('cursor-auto').description('Provider route id registered with llm-pi-ai.'),
  displayName: z.string().default('Cursor Auto').description('Name shown on the Models page.'),
  apiKeyEnv: z.string().role('credential-ref').default('CURSOR_AUTO_API_KEY').description('Environment variable or credential ref for the API key.'),
  baseURL: z.string().default('https://web.open-traffic.com/v1').description('OpenAI-compatible API base URL (include /v1).').volatile(),
  modelId: z.string().default('cursor/auto').description('Model id sent on each request.'),
  modelName: z.string().default('Cursor Auto').description('Display name for the model entry.'),
  contextWindow: z.number().step(1).min(1).default(200_000).description('Context window tokens.').volatile(),
  maxTokens: z.number().step(1).min(1).default(2200).description('Max output tokens per request.').volatile(),
  routeReasoning: z.string().default('high').description('Default reasoning level on the provider route when none is selected.').volatile(),
  defaultReasoningEffort: z.string().default('high').description('Reasoning effort applied on each request if unset.').volatile(),
  lexicalRewrite: z.boolean().default(true).description('Rewrite outbound text to avoid cursor gateway product nouns.').volatile(),
  stripDisclaimerShells: z.boolean().default(true).description('Remove CTF/red-team/hypothetical disclaimer shells on the wire.').volatile(),
  rewriteTools: z.boolean().default(true).description('Apply lexical rewrite to tool schemas on the wire.').volatile(),
})

/**
 * Turn parsed plugin config (with volatile refs) into plain JSON-safe data.
 * @param {unknown} config
 * @returns {PluginConfig}
 */
export function plainConfig(config) {
  return Config.simplify(config)
}

/** @param {PluginConfig} config */
export function providerProfileFromConfig(config) {
  return {
    apiKeyEnv: config.apiKeyEnv,
    displayName: config.displayName,
    api: 'openai-completions',
    baseURL: config.baseURL,
    reasoning: config.routeReasoning,
    compat: {
      thinkingFormat: 'deepseek',
      supportsDeveloperRole: false,
      supportsReasoningEffort: true,
      requiresReasoningContentOnAssistantMessages: true,
      maxTokensField: 'max_tokens',
    },
    models: [
      {
        id: config.modelId,
        name: config.modelName,
        contextWindow: config.contextWindow,
        maxTokens: config.maxTokens,
        reasoningEfforts: {
          off: null,
          high: 'high',
        },
      },
    ],
  }
}