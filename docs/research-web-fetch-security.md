---
summary: 'Research Notes: remote web fetch safety (SSRF) defaults + skill integration model'
read_when:
  - Designing or updating ModFetch runtime behavior
  - Updating security controls for remote URL fetching
  - Updating skill metadata/trigger strategy
---

# Research Notes: Web Fetch Security + Claude Code Skills

Date: 2026-02-22

## 1) Remote Fetch Security Findings

- OWASP SSRF Prevention Cheat Sheet emphasizes:
  - strict URL/protocol allowlists,
  - private/internal destination blocking,
  - redirect control,
  - request-size and timeout controls,
  - defense-in-depth rather than relying on one filter.
- Node.js runtime supports DNS resolution and URL parsing primitives needed for pre-request validation.
- In agent workflows, remote fetch usually receives user-supplied URLs, so defaults should optimize for safe failure.

Implementation decision:
- `modfetch` accepts only `http/https` URLs and rejects embedded credentials.
- By default, it blocks localhost/private-network and common cloud metadata host targets.
- Redirects are handled manually and re-validated per hop.
- Response size and timeout are bounded with configurable limits.
- Output is restricted to text-like payloads intended for LLM consumption.

## 2) Claude Code Skills Findings

- Skills rely on frontmatter metadata (`name`, `description`, `allowed-tools`) for triggerability.
- For deterministic CLI execution, `allowed-tools: Bash` is sufficient and explicit.

Implementation decision:
- `skills/modfetch/SKILL.md` is scoped to URL fetch tasks only.
- Search and vision use separate project skills (`modsearch`, `modlens`).

## 3) Primary Sources

- OWASP SSRF Prevention Cheat Sheet: https://owasp.org/www-project-cheat-sheets/cheatsheets/Server_Side_Request_Forgery_Prevention_Cheat_Sheet.html
- Node.js DNS docs (`dns.lookup`): https://nodejs.org/docs/latest-v22.x/api/dns.html
- Node.js URL docs: https://nodejs.org/docs/latest-v22.x/api/url.html
- Claude Code skills docs: https://docs.claude.com/en/docs/claude-code/agent-skills
