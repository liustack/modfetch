# Project Overview (for AI Agent)

## Goal

Provide the `modfetch` CLI tool that securely fetches remote web pages and converts them into structured text evidence for LLM agent workflows.

## Technical Approach

- **Security-first remote fetch** — default protections against common SSRF targets and risky request patterns
- **JSON output**: normalized fetch metadata + extracted readable text
- **Single responsibility**: this project only handles web page fetch (no search / no image parsing)

```bash
pnpm install
```

## Code Organization

```
src/
├── main.ts       # CLI entry
└── fetcher.ts    # URL validation, secure fetch, content extraction
```

## Skills Directory

```
skills/
└── modfetch/
    ├── SKILL.md
    └── references/
        └── output-schema.md
```

The CLI is exposed via `dist/main.js`.

## CLI Usage

```bash
modfetch -u https://example.com
modfetch -u https://example.com -o page.json
```

## Operational Docs (`docs/`)

1. Operational docs use front-matter metadata (`summary`, `read_when`).
2. Before creating a new doc, run `pnpm docs:list` to review the existing index.
3. Before coding, check the `read_when` hints and read relevant docs as needed.
4. Existing docs: `commit`, `testing`, `research-web-fetch-security`.

## .gitignore must include

- `node_modules/`
- `dist/`
- `skills/**/outputs/`
- common logs/cache/system files
