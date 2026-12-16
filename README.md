# dsh-plugin-cursor-auto

DeepSeek Harness bundle for the **cursor/auto** model route (per cursor/auto harness research).

## Install

1. Ensure the profile already loads `@deepseek-ai/dsh-llm` and `@deepseek-ai/dsh-llm-pi-ai`.
2. In Harness **Plugins** → **Add plugin**, install this package (directory or `git+https://github.com/shineme/dsh-plugin-cursor-auto.git`).
3. Open the plugin **Settings** to set **API base URL**, rewrite toggles, and token limits; configure **CURSOR_AUTO_API_KEY** under credentials.
4. On **Models**, select provider **cursor-auto** / model **cursor/auto**.

## Contents

- `cordis.patch.yml` — pi-ai provider row + `cursor-auto-harness` wire rewriter
- `lexical.js` — gateway-oriented surface replacements
- `skills/cursor-auto-frames/` — optional user-side frame templates (copy into workspace skills)

See `docs/DETAIL.md` for configuration fields and troubleshooting.