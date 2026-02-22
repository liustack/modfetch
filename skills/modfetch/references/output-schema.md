# ModFetch Output Schema (v1)

```json
{
  "requestUrl": "string",
  "finalUrl": "string",
  "status": 200,
  "statusText": "string",
  "contentType": "string",
  "title": "string|null",
  "text": "string",
  "meta": {
    "fetchedAt": "string",
    "bytes": 0,
    "truncated": false,
    "redirectChain": ["string"],
    "timeoutMs": 20000,
    "maxBytes": 2000000,
    "maxChars": 50000,
    "privateNetworkAllowed": false
  }
}
```

Notes:
- `text` is normalized visible text extracted from HTML or text-like payloads.
- `truncated=true` means output was cut by `maxChars`.
- `redirectChain` records intermediate URLs before `finalUrl`.
