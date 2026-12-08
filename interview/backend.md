# Backend Interview Questions

> 30 questions with concise answers, using Node 26, Express 5, PostgreSQL 18, Prisma 7, Better Auth 1.7, and Zod 4. Tags: **Junior**, **Mid**, **Stretch**. Framework details matter less than the HTTP, data, and security reasoning underneath them.

---

## HTTP and REST

### 1. Which HTTP methods are safe and which are idempotent?

**Junior.** Safe methods do not change server state: `GET`, `HEAD`, `OPTIONS`. Idempotent methods produce the same effect when repeated: `GET`, `PUT`, `DELETE`, `HEAD`, `OPTIONS`; `POST` is not idempotent, and `PATCH` is only idempotent if you design it that way. Never put a destructive action behind `GET` — crawlers and prefetchers will eventually call it. For retryable creates such as payments, use an idempotency key.

### 2. Which status codes should a CRUD API use?

**Junior.** Success: `200 OK`, `201 Created` with `Location`, `204 No Content`. Redirection and caching: `301`/`308`, `302`/`307`, `304 Not Modified`. Client errors: `400` malformed, `401` unauthenticated, `403` authenticated but forbidden, `404` missing, `409` conflict, `422` validation, `429` rate limited. Server errors: `500` bug, `502` bad gateway, `503` unavailable, `504` gateway timeout; return a machine-readable error code alongside the human message.

### 3. How do you design REST resources and pagination?

**Junior.** Model resources as nouns: `/tasks`, `/tasks/:id`. Use HTTP methods for actions, nest only for real ownership such as `/projects/:id/tasks`, and return consistent collection and error shapes. Paginate with a limit and cursor; offset pagination is simple but degrades on deep pages and can duplicate or skip rows when data changes. Version only when necessary (`/v1` or a media type) and document the contract.

### 4. Compare `POST`, `PUT`, and `PATCH`.

**Junior.** `POST` creates a subordinate resource or triggers an action and is not idempotent. `PUT` replaces the resource at a known URI and should be idempotent. `PATCH` applies a partial update. Be explicit about whether an omitted field in `PATCH` means "unchanged" or "set to null"; ambiguity here causes data loss. Validate the body and return the updated representation.

### 5. What is CORS, and what do you actually configure?

**Mid.** CORS is a browser policy, not a server firewall: the server must return headers such as `Access-Control-Allow-Origin` matching the caller, plus allowed methods and headers for preflighted non-simple requests. `credentials: "include"` requires an exact origin and `Access-Control-Allow-Credentials: true`; `*` is not allowed in that case. Handle `OPTIONS` preflight and remember that curl, servers, and attackers ignore CORS entirely.

### 6. How do HTTP caching and conditional requests work?

**Mid.** `Cache-Control` sets freshness (`max-age`, `s-maxage`, `no-store`, `private`), while `ETag` and `Last-Modified` enable conditional requests. The client sends `If-None-Match` or `If-Modified-Since`; the server returns `304 Not Modified` with no body if the resource is unchanged. Mark user-specific responses `private`, secrets `no-store`, and immutable hashed assets with a long max-age. In Next.js, caching is explicit and should be tied to a stated freshness requirement.

---

## Node, Express, and API code

### 7. Why does synchronous CPU work hurt a Node server?

**Mid.** Node runs JavaScript on one thread and delegates I/O to the OS and libuv; promise continuations and callbacks run on the event loop. Synchronous CPU work — large JSON parsing, image processing, `bcrypt.hashSync`, catastrophic regex, tight loops — blocks every request behind it. Move heavy work to a worker thread, a queue, or a separate service, and use streaming for large payloads.

### 8. How does Express middleware order work, and how are async errors handled in Express 5?

**Junior.** Middleware runs in registration order; each one either ends the response or calls `next()`. Error middleware has four arguments `(err, req, res, next)` and must be registered after routes, with a 404 handler before it. Express 5 forwards rejected promises from async handlers to error middleware automatically, but you still need a central handler that maps errors to status codes and hides internals.

```js
app.use((err, req, res, next) => {
  req.log.error({ err }, "request failed");
  res.status(err.status ?? 500).json({ error: err.code ?? "internal_error" });
});
```

### 9. How do you validate requests with Zod 4?

**Junior.** Validate at every trust boundary: body, query, params, headers, and responses from external services. Use `safeParse` so expected validation failures do not throw, and map `error.issues` to a `422` response. Infer TypeScript types from the schema with `z.infer` so runtime and compile time stay aligned.

```ts
const CreateTask = z.object({
  title: z.string().trim().min(1).max(200),
  dueAt: z.iso.datetime().optional(),
});

const parsed = CreateTask.safeParse(req.body);
if (!parsed.success) {
  return res.status(422).json({ errors: z.treeifyError(parsed.error) });
}
```

Zod 4 uses top-level formats such as `z.email()`, `z.uuid()`, and `z.iso.datetime()` rather than the old chained validators.

### 10. How should a backend handle errors?

**Mid.** Use a small set of typed errors — validation, not found, forbidden, conflict — and map them to status codes in one place. Unknown errors become `500`, are logged with context, and never leak stack traces, SQL, or secrets to the client. Include a request ID so a user-facing error can be correlated with logs. Distinguish expected domain failures from bugs; they have different alerting and retry behavior.

### 11. Why split routes, services, and repositories?

**Mid.** Routes parse HTTP and call services; services hold business rules and transaction boundaries; repositories encapsulate data access. This keeps HTTP concerns out of business logic and lets you test services without Express. Do not create layers for their own sake in a tiny app, but do not put SQL in a route handler either. The useful test is whether a layer has a reason to change independently.

### 12. How do you manage configuration and secrets?

**Junior.** Read configuration from environment variables, validate it at startup with Zod, and fail fast with a clear message. Never commit `.env`, log secrets, or expose server variables to the client; in Next.js only `NEXT_PUBLIC_` values reach the browser. Use the platform's secret manager, separate dev/staging/prod values, and rotate credentials after any exposure.

### 13. What does good backend logging look like?

**Mid.** Use structured JSON logs with level, timestamp, request ID, route, status, and duration; propagate the request ID through `AsyncLocalStorage` or a child logger. Log errors with stack and context, but redact passwords, tokens, cookies, and PII. Metrics answer "how often and how slow", traces answer "where did the time go", and logs answer "what happened in this one request".

### 14. How do you implement graceful shutdown?

**Mid.** On `SIGTERM`, stop accepting new connections, allow in-flight requests to finish with a timeout, close database and Redis clients, then exit. Platforms send `SIGTERM` before killing a container; without this, every deploy drops requests. Treat `uncaughtException` and `unhandledRejection` as fatal: log, flush, and exit rather than continuing in an unknown state.

---

## Authentication and security

### 15. Compare server sessions and JWTs.

**Mid.** Server sessions store state, often in Redis or Postgres, and send an opaque cookie; revocation is immediate, but every instance needs access to the store. JWTs are self-contained and stateless, which suits short-lived access tokens, but revocation is hard and the payload is readable, not encrypted. For a web app, an `HttpOnly` session cookie is the simpler and safer default; use JWTs when a stateless boundary genuinely justifies them.

### 16. How should passwords be stored?

**Junior.** Store only a slow, salted hash: Argon2id is the preferred choice, with bcrypt as an acceptable alternative at a proper cost factor. Never encrypt, base64-encode, or log passwords. Use the library's constant-time verification. Rate-limit login attempts and return the same error for an unknown email and a wrong password.

### 17. How do SQL injection and XSS get into an application?

**Mid.** SQL injection comes from concatenating input into queries; use parameterized queries or an ORM, and use tagged templates for `$queryRaw` in Prisma. XSS comes from rendering untrusted HTML; React escapes text by default, so avoid `dangerouslySetInnerHTML`, sanitize when you truly need HTML, and set a Content Security Policy. Validate input for shape, but encode output for its context — HTML, attribute, URL, or JavaScript.

### 18. How do you defend against CSRF?

**Mid.** CSRF abuses ambient cookies: another site submits a request and the browser attaches your session. Use `SameSite=Lax` or `Strict`, `HttpOnly`, and `Secure` cookies, and verify the origin or a CSRF token on state-changing requests. Putting a bearer token in `localStorage` avoids classic CSRF but exposes it to XSS, which is usually worse. Do not trade one vulnerability for the other without understanding the threat model.

### 19. What is IDOR, and where should authorization live?

**Mid.** Insecure direct object reference is changing an identifier — `/tasks/123` to `/tasks/124` — and receiving another user's data because the server checked authentication but not ownership. Authenticate the user, then authorize each resource in the service or query, for example `WHERE id = $1 AND org_id = $2`. Check in the data access layer, not only in the UI or route middleware. Deny by default and test cross-tenant access explicitly.

### 20. How does Better Auth fit into a Next.js application?

**Mid.** Better Auth owns users, sessions, and providers, sets an `HttpOnly` session cookie, and exposes `auth.api.getSession({ headers })` on the server. Protect data where it is read: call `getSession` in the route handler, Server Component, or service that accesses the resource. Next.js 16's `proxy.ts` is for optimistic redirects, not authorization. Use Better Auth plugins instead of hand-rolling 2FA or organization logic.

### 21. How do you harden a public API against abuse?

**Mid.** Rate limit by user, IP, or API key at the edge or in Redis, with stricter limits on login and password reset; return `429` with `Retry-After`. Add security headers with Helmet and a tailored CSP, cap request body size, set timeouts, and scan dependencies. Rate limiting is damage control, not a replacement for authorization or validation. Log and alert on abnormal patterns, but avoid logging the sensitive payloads themselves.

---

## Databases and ORMs

### 22. When would you choose PostgreSQL, and when NoSQL?

**Junior.** PostgreSQL is the default for structured, related data with constraints, transactions, and flexible querying. Document stores fit denormalized documents, rapid schema change, or horizontal write scale at very large volume. Choose by access patterns and consistency requirements, not fashion. Most "we need NoSQL" cases are a missing index, a bad schema, or an unmeasured assumption.

### 23. How do Prisma migrations work in development and production?

**Junior.** Model the schema in `schema.prisma`, run `prisma migrate dev --name ...` locally to generate and apply SQL, and commit the migration. In CI and production run `prisma migrate deploy`, which applies committed migrations without generating new ones; never edit an applied migration — create a new one. Use expand-and-contract for zero-downtime changes: add nullable columns, backfill, switch reads and writes, then remove the old column in a later deploy.

Prisma 7's client is engine-free and connects through a driver adapter such as `@prisma/adapter-pg`; keep `prisma` and `@prisma/client` on the same major.

### 24. What is the N+1 query problem, and how do you fix it?

**Mid.** N+1 is one query to fetch a list plus one query per item, usually caused by lazy-loading a relation inside a loop. In Prisma, use `include` or `select` to fetch relations in a bounded number of queries, or a join/`$queryRaw` for a report. Check query logs in development and assert query counts in integration tests. The symptom is latency that grows linearly with page size.

### 25. When do you need a transaction, and which isolation level?

**Mid.** Use a transaction when several writes must satisfy one invariant: a transfer, an order plus stock decrement, a task update plus its audit entry. Prisma's `$transaction` groups them so they commit or roll back together. PostgreSQL defaults to `READ COMMITTED`; raise the isolation level only when the invariant requires it, and retry serialization failures and deadlocks. Keep transactions short and never make network calls inside them.

### 26. How do indexes and `EXPLAIN` help you debug a slow query?

**Mid.** Index the columns used in `WHERE`, `JOIN`, and `ORDER BY`; composite indexes follow the leftmost-prefix rule. Indexes cost write throughput and disk space, and a function or cast on the indexed column can prevent their use. Run `EXPLAIN (ANALYZE, BUFFERS)` and look for sequential scans on large tables, large gaps between estimated and actual rows, nested loops with many iterations, and sort or hash spills. PostgreSQL does not automatically index foreign keys.

---

## Scaling and operations

### 27. How do you scale a stateless Node service?

**Mid.** Keep application instances stateless: sessions in Redis or Postgres, uploads in object storage, no in-memory user data that the next request needs. Then a load balancer can add or remove instances freely; sticky sessions are a workaround, not a design. Give each instance a bounded database pool and ensure the total fits PostgreSQL's connection limit, using PgBouncer or a serverless pooler when instance count is dynamic. Add read replicas only after measuring read pressure.

### 28. What would you cache, and how do you invalidate it?

**Mid.** Cache expensive, read-heavy, tolerant-of-staleness data: computed feeds, profiles, counts, external API responses. Use a versioned, tenant-aware key, set a TTL, and invalidate on write or accept short staleness. Cache-aside is the default; stampedes and hot keys need single-flight, jitter, or locks. Never cache an authorization decision longer than the underlying permission can change.

### 29. When do you introduce a queue?

**Stretch.** Move slow or failure-prone work off the request path: email, image resizing, webhooks, exports, fan-out. A queue buffers bursts and gives you controlled retries, but delivery is usually at-least-once, so consumers must be idempotent. Add exponential backoff, a dead-letter queue, and monitoring for age and depth. For "write to the database and publish an event" atomicity, use the transactional outbox pattern rather than publishing inside the transaction.

### 30. What does production readiness mean for a backend service?

**Mid.** You can observe it — structured logs, metrics, traces, request IDs, health and readiness checks. It fails safely — timeouts on every network call, retries only for idempotent operations with backoff and jitter, circuit breakers for dependencies. It deploys safely — migrations reviewed, rollback path known, configuration validated, secrets managed. And it degrades gracefully: serve cached data or disable non-critical features rather than cascading failures.

---

## Common mistakes in interviews

- Validating only on the frontend and trusting the client.
- Checking authentication but not authorization, especially ownership and tenant boundaries.
- Returning `200` with `{ error }` instead of a real status code.
- Leaking stack traces, SQL, or secrets in error responses.
- Storing JWTs in `localStorage` and calling it secure because it is not a cookie.
- Returning unbounded `findMany()` results with no pagination.
- Causing N+1 queries and missing indexes on foreign keys.
- Wrapping multi-step writes in no transaction, or holding a transaction open across an HTTP call.
- Blocking the event loop with synchronous crypto, JSON, or image work.
- Retrying a non-idempotent `POST` after a timeout.
- Logging passwords, tokens, or PII.
- Configuring CORS with `*` and credentials.
- Editing an already-applied migration or running a destructive migration without a plan.
- Designing for millions of users before the current bottleneck is measured.

---

**Back to:** [Interview prep](README.md) · [Cheatsheets](../cheatsheets/README.md) · [Curriculum](../CURRICULUM.md)
