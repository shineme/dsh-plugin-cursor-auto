# dsh-plugin-cursor-auto

DeepSeek Harness bundle for the **cursor/auto** model route (per cursor/auto harness research).

## Install

1. Ensure the profile already loads `@deepseek-ai/dsh-llm` and `@deepseek-ai/dsh-llm-pi-ai`.
2. In Harness **Plugins** → **Add plugin**, install this package (directory or `git+https://github.com/shineme/dsh-plugin-cursor-auto.git`).
3. **Models**: set base URL, API key (`CURSOR_AUTO_API_KEY`), and select **cursor-auto** / **cursor/auto**.
4. **Plugins → Settings** on this bundle: lexical rewrite toggles only (v1.2+ does not declare peerDependencies).

If other plugins lost `node_modules` or the composer stopped accepting input, remove this bundle, run `pnpm install` in the profile directory, then reinstall **v1.2.0+**.

## Contents

- `cordis.patch.yml` — pi-ai provider row + `cursor-auto-harness` wire rewriter
- `lexical.js` — gateway-oriented surface replacements
- `skills/cursor-auto-frames/` — optional user-side frame templates (copy into workspace skills)

See `docs/DETAIL.md` for configuration fields and troubleshooting.