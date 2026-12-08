# HTTP Cheatsheet

Requests, status codes, headers, caching, and CORS — the protocol decisions behind every API and browser bug.

## Methods

| Method | Safe | Idempotent | Body | Use for |
|---|---|---|---|---|
| `GET` | yes | yes | no | read a resource |
| `HEAD` | yes | yes | no | headers only |
| `POST` | no | no | yes | create, non-idempotent actions |
| `PUT` | no | yes | yes | full replace |
| `PATCH` | no | no | yes | partial update |
| `DELETE` | no | yes | optional | remove |
| `OPTIONS` | yes | yes | no | capabilities, CORS preflight |

**Safe** = no intended state change. **Idempotent** = repeating has the same effect as calling once. `POST` is neither, so retries need an `Idempotency-Key`.

```http
POST /api/tasks HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer <token>

{"title":"Ship the release"}
```

## Status codes

| Code | Meaning | Notes |
|---|---|---|
| `200` / `201` | OK / Created | 201 includes `Location` |
| `202` / `204` | Accepted / No Content | 204 for successful `DELETE` |
| `301` / `308` | permanent redirect | 308 preserves the method |
| `302` / `307` | temporary redirect | 307 preserves the method |
| `303` | See Other | redirect after POST, switch to GET |
| `304` | Not Modified | cache still valid, no body |
| `400` | Bad Request | malformed syntax |
| `401` | Unauthorized | not authenticated; send `WWW-Authenticate` |
| `403` | Forbidden | authenticated, not allowed |
| `404` | Not Found | also for hidden resources |
| `409` | Conflict | duplicate email, stale version |
| `422` | Unprocessable Content | validation errors |
| `429` | Too Many Requests | include `Retry-After` |
| `500` / `502` | server / gateway error | log details, return nothing sensitive |
| `503` / `504` | unavailable / timeout | 503 may include `Retry-After` |

`401` means "who are you?"; `403` means "I know who you are, and no". Never return `200` with `{ "error": "…" }` — clients, caches, and monitoring read the status line.

## Headers

| Header | Purpose |
|---|---|
| `Content-Type` | body media type (`application/json; charset=utf-8`) |
| `Accept` | media types the client understands |
| `Authorization` | credentials (`Bearer <token>`) |
| `Cookie` / `Set-Cookie` | state |
| `Cache-Control` | caching rules |
| `ETag` / `If-None-Match` | validator for conditional requests |
| `Location` | redirect target or created resource |
| `Vary` | which request headers change the response |
| `Access-Control-*` | CORS permissions |

## Caching

```http
Cache-Control: public, max-age=0, s-maxage=60, stale-while-revalidate=30
Cache-Control: private, no-store
ETag: "v1-abc"
If-None-Match: "v1-abc"     → 304 Not Modified
```

| Directive | Meaning |
|---|---|
| `max-age=60` | fresh for 60 seconds in any cache |
| `s-maxage=60` | shared/CDN freshness |
| `no-store` | never write to disk or cache |
| `no-cache` | store, but revalidate before every use |
| `private` | browser only, not shared caches |
| `immutable` | never revalidate while fresh (hashed assets) |

Hashed assets: `public, max-age=31536000, immutable`. Authenticated responses: `private, no-store`. `Vary: Accept-Encoding` for compression, `Vary: Accept` for negotiation; avoid `Vary: Cookie` on a CDN.

## CORS

The browser blocks cross-origin reads unless the server opts in. Same-origin = scheme + host + port. A JSON `POST` with `Authorization` triggers a preflight `OPTIONS` request first.

```http
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET, POST, PATCH, DELETE
Access-Control-Allow-Headers: content-type, authorization
Access-Control-Allow-Credentials: true
Access-Control-Max-Age: 600
```

- `Allow-Origin: *` cannot combine with `Allow-Credentials: true`. Echo the exact origin.
- Preflight is skipped only for simple requests; most JSON APIs trigger it.
- CORS is enforced by the browser, not the server. It is **not** authorization.

## Cookies and auth

```http
Set-Cookie: session=opaque-id; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800
```

| Attribute | Effect |
|---|---|
| `HttpOnly` | JavaScript cannot read it — blunts XSS session theft |
| `Secure` | HTTPS only |
| `SameSite=Lax` | not sent on cross-site POST; sent on top-level GET |
| `SameSite=None` | cross-site; requires `Secure` |
| `__Host-` prefix | requires `Secure`, `Path=/`, no `Domain` |

Prefer `HttpOnly` cookies over `localStorage` for sessions. Add an origin check or CSRF token for state-changing requests. Bearer JWTs are stateless but hard to revoke; session cookies are revocable but need a store lookup.

## curl recipes

```bash
curl -i https://api.example.com/tasks                     # headers + body
curl -sS https://api.example.com/tasks | jq
curl -sS -X POST https://api.example.com/tasks \
  -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Ship the release"}'
curl -sS -o /dev/null -w "%{http_code} %{time_total}s\n" https://example.com
curl -v https://api.example.com/tasks 2>&1 | less          # TLS + headers
```

## Debugging checklist

1. Status code **and** response body.
2. Response headers: `Content-Type`, `Cache-Control`, `Location`, CORS.
3. The exact request in DevTools → Network, including preflight.
4. Cookies: Domain, Path, Secure, SameSite, expiry.
5. Redirect chain (`curl -L`) and server logs with the same `X-Request-Id`.

## Common mistakes

- **`200 OK` with an error body.** Breaks retries, caching, monitoring, and every HTTP client.
- **Confusing 401 and 403.** Missing credentials vs insufficient permission; clients react differently.
- **`Allow-Origin: *` with credentials.** The browser rejects it. Echo the origin and set `Vary: Origin`.
- **Caching authenticated responses publicly.** A CDN can serve one user's data to another.
- **Thinking `no-cache` means "don't cache".** It means revalidate; `no-store` forbids storage.
- **`GET` with side effects.** Crawlers, prefetchers, and retries will execute it.
- **`302` after a POST.** `303 See Other` is the correct, explicit choice.

## Interview one-liners

- **401 vs 403?** → 401 = unauthenticated (who are you?); 403 = authenticated but not permitted.
- **PUT vs PATCH?** → PUT replaces the whole resource; PATCH applies a partial update.
- **What does idempotent mean?** → Repeating the request produces the same server state; safe to retry.
- **What is CORS?** → A browser policy plus response headers deciding whether cross-origin JavaScript may read a response.
- **How does ETag caching work?** → The server sends a validator; the client returns `If-None-Match`; unchanged content yields `304` with no body.
- **Cookies vs `localStorage` for auth?** → `HttpOnly` cookies resist XSS reads but need CSRF protection; `localStorage` is readable by any script.

## Docs

- [MDN HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) · [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
