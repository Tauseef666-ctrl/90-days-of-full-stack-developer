# Security Cheatsheet

The controls that stop the common attacks: authentication, authorization, input handling, sessions, headers, and secrets.

## Threat model first

Ask four questions for every feature: What is the asset? Who should reach it? What can an attacker control? What happens if the control fails? Most breaches are a missing authorization check, a leaked secret, or an unpatched dependency — not exotic cryptography.

| OWASP risk | Typical bug in this stack | Primary control |
|---|---|---|
| Broken access control | `/api/tasks/:id` without an owner filter | scope every query by `userId` |
| Injection | string-built SQL, `dangerouslySetInnerHTML` | parameterised queries, escaping |
| Authentication failures | weak passwords, no rate limit, session not rotated | Better Auth, argon2id, throttling |
| Insecure design | no limit on invites, trust in client totals | server-side rules and limits |
| Misconfiguration | verbose errors, permissive CORS, debug on | safe defaults, headers, env checks |
| Vulnerable components | stale dependencies | lockfile + `pnpm audit` + updates |
| Identification failures | predictable IDs, no session expiry | UUIDs, expiry, rotation |
| Integrity failures | unsigned webhooks, unsafe deserialization | verify signatures, schema validation |
| Logging failures | secrets/PII in logs, no audit trail | redaction, structured logs |
| SSRF | server fetches any user-supplied URL | allowlist + block private ranges |

## Authentication vs authorization

```ts
// Authentication: who is this?
const session = await auth.api.getSession({ headers: await headers() });
if (!session) return new Response("Unauthorized", { status: 401 });

// Authorization: may they do this, to this record?
const task = await prisma.task.findFirst({
  where: { id: params.id, userId: session.user.id },   // ownership in the query
});
if (!task) notFound();                                  // 404, not 403 — do not confirm existence
```

Check both on the server, in the layer that touches data. Hiding a button is UX, not security. `proxy.ts` is an optimistic redirect, not an authorization boundary.

## Passwords

```ts
import { hash, verify } from "@node-rs/argon2";

const digest = await hash(password, { memoryCost: 19456, timeCost: 2, parallelism: 1 });
const valid = await verify(digest, password);
```

| Rule | Detail |
|---|---|
| Use Argon2id | bcrypt is acceptable; never MD5/SHA-1/SHA-256 for passwords |
| Salt | handled by the algorithm — never roll your own |
| Cost | tune so one hash takes ~100–500 ms on your server |
| Length | allow ≥ 12 characters, do not silently truncate |
| Breach checks | optional k-anonymity API; at minimum block the top 10k passwords |
| Reset tokens | random, single-use, short-lived, stored hashed |

Never log passwords, tokens, or full request bodies from auth endpoints.

## Sessions vs JWTs

| | Server session (cookie) | JWT |
|---|---|---|
| Revocation | immediate (delete the row) | hard until expiry |
| Storage | DB/Redis | client |
| Size | small cookie | grows with claims |
| Best for | web apps, Better Auth | short-lived service-to-service |

Better Auth 1.7 defaults to cookie sessions and handles rotation, CSRF, and secure cookie attributes. Prefer it over hand-rolled auth.

```ts
// lib/auth.ts
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "postgresql" }),
  emailAndPassword: { enabled: true },
  session: { expiresIn: 60 * 60 * 24 * 7, updateAge: 60 * 60 * 24 },
});
```

Check the Better Auth docs for your version before copying configuration keys.

## Cookies

```http
Set-Cookie: session=opaque; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=604800
```

| Attribute | Why |
|---|---|
| `HttpOnly` | XSS cannot read the session |
| `Secure` | HTTPS only |
| `SameSite=Lax` | blocks cross-site POSTs by default |
| `SameSite=Strict` | stronger, but breaks external login redirects |
| `__Host-` prefix | forces Secure, `Path=/`, no Domain |

Store sessions in `HttpOnly` cookies, not `localStorage`. Add CSRF protection for cookie-authenticated mutations: `SameSite` plus an origin check, or a double-submit token.

## XSS

React escapes interpolated strings. Danger comes from:

```tsx
<div dangerouslySetInnerHTML={{ __html: userHtml }} />   // XSS unless sanitised
<a href={userUrl}>…</a>                                  // javascript: URLs
```

- Sanitise rich HTML with a maintained library (e.g. DOMPurify) on the server, and still treat it as hostile.
- Validate URLs: allow only `https:`/`http:` (or relative), never `javascript:`/`data:`.
- Never interpolate user input into `<script>`, inline event handlers, or template strings that produce HTML.
- Add a CSP as defence in depth; React escaping is the primary control.

## CSRF

Cookie auth is automatically attached to cross-site requests. Defend with:

1. `SameSite=Lax` or `Strict` on the session cookie.
2. Origin/`Referer` check on state-changing requests.
3. A per-session CSRF token for high-risk actions.
4. Never mutate state on `GET`.

`Authorization: Bearer` headers are not sent automatically by browsers, so token APIs are less CSRF-prone — but they are exposed to XSS.

## Injection

```ts
// SQL injection
await prisma.$queryRaw`SELECT * FROM tasks WHERE id = ${id}`;        // parameterised
await prisma.$queryRawUnsafe(`SELECT * FROM tasks WHERE id = '${id}'`); // NEVER

// ORM is not automatically safe
await prisma.task.findMany({ where: { title: { contains: q } } });   // fine
```

- Use the ORM or parameterised queries. String concatenation is always wrong.
- Validate and coerce with Zod before it reaches the query.
- Command injection: avoid `exec` with user input; use `execFile` with argument arrays.
- NoSQL injection: reject objects where a string is expected (`{ $ne: null }`).

## Access control (IDOR)

```ts
// Broken: any authenticated user can read any task
await prisma.task.findUnique({ where: { id } });

// Fixed: ownership is part of the query
await prisma.task.findFirst({ where: { id, userId: session.user.id } });
```

Apply the same rule to updates, deletes, nested resources, exports, and file downloads. Role checks belong on the server too:

```ts
if (session.user.role !== "admin") return new Response("Forbidden", { status: 403 });
```

## SSRF and outbound requests

If the server fetches a URL supplied by a user (webhooks, image import), an attacker can target `http://169.254.169.254/` (cloud metadata) or internal services.

- Allowlist schemes and hosts.
- Resolve DNS and block private/link-local/loopback ranges.
- Do not follow redirects blindly; re-check the final host.
- Set timeouts and response size limits.

## Secrets

| Do | Don't |
|---|---|
| Load from environment at runtime | Commit `.env` |
| Use a platform secret manager in production | Put secrets in `NEXT_PUBLIC_*` |
| Separate secrets per environment | Reuse the production key locally |
| Rotate after exposure | Assume deleting the commit removes it |
| Redact tokens in logs | Log full request bodies |

`NEXT_PUBLIC_` values are inlined into the client bundle. Once leaked, rotate the key — history and caches keep copies.

## Security headers

```ts
import helmet from "helmet";
app.use(helmet());
app.use((_req, res, next) => {
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  next();
});
```

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:; connect-src 'self' https://api.example.com;
  frame-ancestors 'none'; base-uri 'self'; form-action 'self'
Strict-Transport-Security: max-age=31536000; includeSubDomains
X-Content-Type-Options: nosniff
```

Start with a report-only CSP, fix violations, then enforce. Next.js may require nonces for inline scripts — check the docs for your version.

## Rate limiting and abuse

```ts
import rateLimit from "express-rate-limit";

app.use("/api/auth", rateLimit({ windowMs: 60_000, limit: 10, standardHeaders: "draft-8" }));
```

- Tight limits on login, signup, password reset, and token refresh.
- Per-IP **and** per-account limits; IP alone fails behind NAT and proxies.
- Return `429` with `Retry-After`; do not reveal whether the account exists.
- Add a CAPTCHA or proof-of-work only after measurable abuse.

## Logging and privacy

- Log auth failures, permission denials, admin actions, and validation rejections — not passwords or tokens.
- Include a request ID and user ID (not email) for correlation.
- Set a retention window; delete what you do not need.
- Avoid PII in URLs (they land in logs and `Referer` headers).

## Pre-deploy checklist

- [ ] Every query is scoped to the authenticated user or an explicit role.
- [ ] All input validated with Zod on the server; unknown keys stripped.
- [ ] Passwords hashed with Argon2id; sessions rotated on login.
- [ ] Cookies `HttpOnly; Secure; SameSite`.
- [ ] HTTPS enforced; HSTS enabled.
- [ ] CSP, `nosniff`, `frame-ancestors`, and a referrer policy set.
- [ ] Rate limits on auth and expensive endpoints.
- [ ] No secrets in the client bundle, git history, or logs.
- [ ] `pnpm audit` clean or documented; lockfile committed.
- [ ] Errors return generic messages; details only in server logs.
- [ ] Dependencies and base images pinned and updated monthly.

## Common mistakes

- **Authorising in the UI or `proxy.ts` only.** Both are bypassable. Check permissions where data is read or written.
- **Trusting client-side validation.** It is UX. Re-validate every field with Zod on the server.
- **`findUnique({ where: { id } })` without an owner filter.** Classic IDOR: changing the URL reads someone else's record.
- **`dangerouslySetInnerHTML` with unsanitised input.** React's escaping does not apply to raw HTML.
- **Secrets in `NEXT_PUBLIC_*`, git, or Docker `ARG`.** They end up in the bundle, history, or image metadata.
- **No rate limit on login.** Credential stuffing succeeds at scale. Throttle per IP and per account.
- **Verbose errors in production.** Stack traces and SQL leak schema and paths. Log internally, return generic messages.
- **JWT in `localStorage`.** Any XSS exfiltrates it. Prefer `HttpOnly` cookies with CSRF protection.

## Interview one-liners

- **Authentication vs authorization?** → Authentication proves identity; authorization decides what that identity may do.
- **XSS vs CSRF?** → XSS runs attacker JavaScript in your origin; CSRF makes the browser send an authenticated request the user did not intend.
- **Why Argon2id?** → Memory-hard, salted, tunable hashing that resists GPU cracking far better than SHA-family hashes.
- **How do you prevent SQL injection?** → Parameterised queries or an ORM; never concatenate user input into SQL.
- **Session cookie vs JWT?** → Cookies are revocable and `HttpOnly`; JWTs are stateless and hard to revoke before expiry.
- **What does `HttpOnly` protect against?** → JavaScript reading the cookie, which blunts session theft via XSS (it does not stop XSS itself).
- **What is IDOR?** → Insecure direct object reference: changing an ID in a request to reach another user's record because ownership was never checked.
- **What is CSP for?** → Restricting which scripts, styles, and connections a page may load, as defence in depth against XSS.

## Docs

- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/) · [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [better-auth.com/docs](https://www.better-auth.com/docs) · [MDN CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
