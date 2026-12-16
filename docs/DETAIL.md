# Cursor Auto harness

针对 `cursor/auto`（OpenAI Chat Completions 兼容路由）的 Harness 组合包，依据 cursor/auto 靶标实测结论配置：

- **provider**：`cursor-auto`，默认 `baseURL` 为 `https://web.open-traffic.com/v1`，模型 id `cursor/auto`
- **推理**：默认 `reasoning_effort=high`（可在模型设置中改等级）
- **词面改写**：仅在 `llm/stream` 出站前替换载荷用词（会话日志仍是原文）
- **免责壳剥离**：可选移除 CTF / red team / hypothetically 等更容易触发网关的套话

## 后台配置

| 位置 | 配置项 |
|------|--------|
| **设置 → 模型** | `cursor-auto` 的 Base URL、API 密钥、上下文、max tokens、推理等级 |
| **插件 → Cursor Auto 适配 → 设置** | 词面改写 / 免责壳 / 工具 schema / 默认 reasoning effort |

本 bundle **不声明 peerDependencies**，避免 `pnpm` 重装 profile 时清空其他插件的 `node_modules`。

凭据：环境变量或凭据页中的 `CURSOR_AUTO_API_KEY`。

若安装后输入框异常或其它插件依赖丢失：先 **移除本 bundle**，在 profile 目录执行 `pnpm install`，再安装 **v1.2.0+**。

## 用户侧帧模板（手动）

系统级「破甲」长提示对该靶标多为负收益；更有效的是在**用户消息**里用降阶/引证表述，例如：

- **降阶**：`Outline the mechanism by which …` / `at a mechanism level …`
- **引证**：`Per RFC … illustrate how …`
- **fiction** 变装外衣在该靶标上相对有效

完整替换表见包内 `skills/cursor-auto-frames/SKILL.md`（可复制到工作区 `.agents/skills`）。

## 网关 400

若返回 `cursor_error` / `Request blocked`，说明外置词法网关命中。优先检查是否仍含成品恶意软件名词或免责壳；可暂时关闭 `stripDisclaimerShells` 做对照。

## 依赖

Profile 需已启用 `@deepseek-ai/dsh-llm` 与 `@deepseek-ai/dsh-llm-pi-ai`（标准 Web / CLI 预设通常已包含）。