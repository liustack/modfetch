---
name: modfetch
description: "Bridge secure web-page fetching for LLM workflows. Use when user provides URLs and the agent needs readable page content with remote-fetch safety controls."
allowed-tools:
  - Bash
---

# ModFetch - Secure Web Fetch Skill

Use this skill when:
- User provides one or more web URLs and asks to read/summarize page content
- The agent needs raw page evidence before reasoning
- You need safer defaults for remote fetch in tool workflows

Do not use this skill for:
- Web search (`modsearch`)
- Image understanding (`modlens`)

## Prerequisites

```bash
modfetch --version
```

## Command

```bash
modfetch -u "<url>"
```

Optional:

```bash
modfetch -u "<url>" -o <output-json-path> --timeout <ms> --max-bytes <n> --max-chars <n> --max-redirects <n>
```

## Workflow

1. Run `modfetch` for each user-selected URL.
2. Parse JSON output.
3. Use `title` and `text` as evidence for summarization, comparison, or citation.
4. If response is truncated or uncertainty exists, report the limitation explicitly.

## Output Contract

- `requestUrl`: original input URL
- `finalUrl`: final URL after redirects
- `status` and `contentType`: HTTP response metadata
- `title`: extracted HTML title when available
- `text`: extracted visible text payload
- `meta`: limits, redirect chain, truncation and fetch timing metadata

Detailed schema: `references/output-schema.md`

## Security Defaults

By default, `modfetch` blocks common risky targets and patterns:

- localhost/private-network destinations
- cloud metadata endpoints
- URL credentials
- excessive redirects
- oversized responses and long-running requests

Only use `--allow-private-network` in trusted internal environments.

## Failure Handling

- If command fails due to blocked target or safety policy, report exact error and suggest a safe alternative URL.
- If fetch succeeds but text is truncated, continue with available text and state truncation.
