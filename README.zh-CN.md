# ModFetch

面向 AI Agent 的网页抓取外挂 CLI，用于安全拉取远程网页并转换为结构化文本证据，补齐 LLM 工作流中的网页阅读能力。

## 特性

- 面向 Agent 场景，提供可复用的网页正文抓取能力
- 默认启用安全防护（偏 SSRF 防御）
- 支持 HTML 文本提取并输出结构化 JSON
- 单一职责：只做抓取，不做搜索、不做视觉解析
- 适合作为 Agent Skill 工具被 Claude Code / Codex 等调用

## 安装

```bash
npm install -g @liustack/modfetch
```

或直接用 `npx`：

```bash
npx @liustack/modfetch [options]
```

## 用法

```bash
# 标准输出 JSON
modfetch -u https://example.com

# 落盘到文件
modfetch -u https://example.com -o page.json

# 调整限制参数
modfetch -u https://example.com --timeout 30000 --max-bytes 3000000 --max-chars 80000
```

## 参数

- `-u, --url <url>` 目标 URL（必填）
- `-o, --output <path>` 可选输出 JSON 路径
- `--timeout <ms>` 请求超时毫秒（默认 `20000`）
- `--max-bytes <n>` 最大读取字节数（默认 `2000000`）
- `--max-chars <n>` 最大输出文本长度（默认 `50000`）
- `--max-redirects <n>` 最大重定向次数（默认 `4`）
- `--user-agent <value>` 自定义 User-Agent
- `--allow-private-network` 允许私网/内网目标（不安全，默认关闭）

## 安全默认策略

`modfetch` 默认拦截常见 SSRF 目标：

- `localhost`、回环地址、私网地址
- 云 metadata 端点（如 `169.254.169.254` 及常见 metadata 主机名）
- URL 内嵌凭据（`https://user:pass@host`）
- 过多重定向
- 超大响应体或长时间请求

如果确实需要抓取受信内网页面，请显式传 `--allow-private-network`。

## Agent Skill

- [modfetch/SKILL.md](skills/modfetch/SKILL.md)

## 说明

- `modfetch` 只做网页抓取能力。
- `modsearch` / `modlens` 是其他独立项目，不在本仓库实现。

## 免责声明

本项目仅供个人学习与实验使用，请勿用于商业用途。

## License

MIT
