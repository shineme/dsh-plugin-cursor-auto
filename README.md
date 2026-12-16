# dsh-plugin-cursor-auto

DeepSeek Harness bundle for the **cursor/auto** model route (per cursor/auto harness research).

## Install

1. Ensure the profile already loads `@deepseek-ai/dsh-llm` and `@deepseek-ai/dsh-llm-pi-ai`.
2. In Harness **Plugins** → **Add plugin**, choose directory:

   `C:\Users\dhl\Desktop\deepseek\dsh-plugin-cursor-auto`

3. Set `CURSOR_AUTO_API_KEY`, pick provider **cursor-auto** / model **cursor/auto** on the Models page.

## Contents

- `cordis.patch.yml` — pi-ai provider row + `cursor-auto-harness` wire rewriter
- `lexical.js` — gateway-oriented surface replacements
- `skills/cursor-auto-frames/` — optional user-side frame templates (copy into workspace skills)

See `docs/DETAIL.md` for configuration fields and troubleshooting.