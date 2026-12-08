# System Design for Junior Interviews

> A repeatable framework, the building blocks worth knowing, five compact walkthroughs, and an honest answer to "how much do juniors actually need to know?"

Most junior interviews do not ask you to design Google. They ask you to structure a small system, trace a request, model data, and discuss one or two tradeoffs without freezing. The goal is clear thinking, not a vocabulary contest.

---

## What interviewers actually assess

- Can you turn an ambiguous prompt into scoped requirements?
- Can you draw a simple architecture and trace a request end to end?
- Can you model data with tables, keys, and indexes?
- Do you know when to add a cache, a queue, a CDN, or a load balancer?
- Can you name what breaks first and how you would detect it?
- Do you communicate tradeoffs, or defend a stack you memorized?

They are not expecting multi-region active-active replication from a junior. They are checking whether you can be trusted to make a small system's decisions with guidance.

---

## The framework

Use this for a 35–45 minute interview. Write the headings down; it keeps you from rambling.

### 1. Clarify the problem (5 minutes)

Ask about users, core flows, read/write ratio, scale, latency, consistency, authentication, and what is explicitly out of scope. Repeat the scope back in one sentence. For a task manager: "So the core is creating projects and tasks, assigning them, filtering by status, and getting a notification when someone comments. Reporting and real-time collaboration are out of scope for v1?"

### 2. Estimate roughly (3–5 minutes)

Round aggressively and state assumptions. You need order-of-magnitude sanity, not precision.

| Fact | Useful approximation |
|---|---|
| 1M requests/day | ~12 QPS average; peak 3–5× |
| 100M DAU × 10 requests/day | ~11.6k QPS average |
| 1M rows × 1 KB | ~1 GB before indexes |
| 100M short links × 500 B | ~50 GB |
| Base62, 6 characters | ~56.8 billion codes |
| Base62, 7 characters | ~3.5 trillion codes |
| Memory read | ~100 ns |
| SSD read | ~100 µs |
| Same-datacenter round trip | ~0.5 ms |
| Cross-continent round trip | ~150 ms |

If the numbers do not change your design, say so and move on. "At 10k users this fits on one Postgres instance; the interesting part is the read path" is a strong sentence.

### 3. Define the API (5 minutes)

Four to six endpoints, with auth, pagination, and error behavior. Keep the shapes concrete:

```http
POST   /api/links          { targetUrl, customAlias? } -> 201 { code, shortUrl }
GET    /:code              -> 302 Location: targetUrl
GET    /api/tasks?cursor=  -> 200 { items, nextCursor }
PATCH  /api/tasks/:id      { title?, status? } -> 200 Task
```

### 4. Model the data (5–7 minutes)

Name the entities, relationships, primary keys, and the indexes that support the main query. State the access pattern before the index: "The hot query is tasks by project ordered by `created_at`, so I index `(project_id, created_at DESC)`."

### 5. Draw the high-level architecture (5–7 minutes)

Client → CDN / load balancer → application → database, with cache and queue where they earn their place. Label the arrows with protocols where useful (HTTPS, SQL, WebSocket). A simple diagram you can explain beats a complex one you cannot.

```text
Browser ──HTTPS──> CDN ──> Load balancer ──> Next.js / Express
                                              │        │
                                          Postgres    Redis
                                              │
                                          Queue ──> Worker ──> Email / webhooks
```

### 6. Deep dive on the hard part (10 minutes)

Pick the part the interviewer cares about: URL code generation, feed fan-out, chat ordering, rate-limiter atomicity, or authorization in a multi-tenant app. Go one level deeper than the boxes: schema, algorithm, consistency, failure handling.

### 7. Bottlenecks and failure modes (5 minutes)

What breaks first at 10× traffic? What happens if Redis is down, the queue backs up, or a replica lags? Name the mitigation and the monitoring signal. "I would alert on p95 latency and queue age, not just error rate."

### 8. Wrap up (2 minutes)

Summarize the design in three sentences, restate the main tradeoff, and say what you would do with more time. Do not add a new component in the last minute.

---

## Key building blocks

### Load balancer

Distributes traffic across application instances, terminates TLS, and performs health checks. L4 balances connections; L7 understands HTTP and can route by path or header. Avoid sticky sessions by keeping the app stateless; if you need them, explain why. A single load balancer is a failure domain, so production uses redundant instances or DNS-level failover.

### Cache

Stores expensive results closer to the reader. Layers: browser, CDN, application memory, Redis, database buffer cache. **Cache-aside** is the default: read the cache, miss, read the database, populate with a TTL. Writes invalidate or update the key. The hard parts are invalidation, stampedes when a hot key expires, hot keys that exceed one node, and consistency after writes. Cache data that is expensive, read-heavy, and tolerant of brief staleness — not authorization decisions or bank balances.

### CDN

Caches static assets and media at edge locations: JS/CSS bundles, images, video, fonts. Hashed filenames can be cached forever; HTML needs a short TTL or explicit purge. Signed URLs protect private media. A CDN also absorbs traffic spikes and reduces latency, but it does not replace application-level authorization.

### Queue

Decouples a request from slow or failure-prone work: email, image processing, webhooks, exports, feed fan-out. Producers enqueue; consumers process with retries and a dead-letter queue. Delivery is usually at-least-once, so consumers must be idempotent. Watch queue depth and age, not just consumer CPU. For "commit the database write and publish the event" atomicity, use a transactional outbox.

### Database scaling

In order: fix the schema and indexes, add a connection pooler, add read replicas for read-heavy workloads, cache hot reads, partition large tables, and only then consider sharding. Replicas introduce lag; a user who just wrote may not see their own write on a replica. Sharding by tenant or user ID makes cross-shard joins and transactions hard, so it is a late resort. PostgreSQL handles far more traffic than most junior designs assume.

### Object storage and search

Put images, video, and exports in object storage (S3-compatible) with presigned uploads and a CDN in front; do not stream large files through your API. For search, PostgreSQL full-text search is enough for small datasets; OpenSearch or a dedicated engine earns its complexity when relevance, faceting, and scale demand it.

---

## Walkthrough 1: URL shortener

**Requirements.** Create a short link, redirect it, optional custom alias, optional expiration, click analytics. Assume 100M links, 10k redirects/second at peak, and a 100:1 read/write ratio.

**API.**

```http
POST /api/links   { targetUrl, customAlias?, expiresAt? } -> 201 { code, shortUrl }
GET  /:code       -> 302 Location: targetUrl
GET  /api/links/:code/stats -> 200 { clicks, referrers }
```

**Data model.**

```sql
CREATE TABLE links (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code text NOT NULL UNIQUE,
  target_url text NOT NULL,
  owner_id bigint REFERENCES users(id),
  expires_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX links_owner_created_idx ON links (owner_id, created_at DESC);
```

**Code generation.** Base62-encode a database sequence or a distributed counter; seven characters give about 3.5 trillion combinations. Random codes need a uniqueness check and a retry on collision. Custom aliases are protected by the unique constraint. Do not use a reversible encoding of the row ID if enumeration is a concern; if it is, add a random component.

**Architecture.** Client → CDN/load balancer → API → Postgres. Redis caches `code → target_url` for hot links. A redirect returns `302` (or `307`) so clicks reach the server for analytics; `301` lets browsers cache the redirect and reduces load but loses visibility. Click events go to a queue and then an analytics store, never synchronously in the redirect path.

**Scaling and failure.** Cache the top links, add read replicas, and partition by a hash of `code` only if the table outgrows one primary. If Redis is down, fall back to Postgres with a rate limit to avoid a stampede. Expired links return `410 Gone` (or `404` if you do not want to reveal existence). Rate-limit creation and scan targets for phishing/malware.

**Tradeoff to state:** browser caching versus analytics, and a global unique code space versus per-tenant codes.

---

## Walkthrough 2: Task manager (TaskFlow)

**Requirements.** Multi-tenant workspaces, projects, tasks, assignees, labels, comments, filters, notifications, and audit history. Assume 10k organizations, 1M tasks, read-heavy list views, and a small number of concurrent editors per task.

**API.**

```http
GET   /api/projects?cursor=
POST  /api/projects
GET   /api/projects/:id/tasks?status=&assignee=&cursor=
POST  /api/tasks
PATCH /api/tasks/:id
POST  /api/tasks/:id/comments
```

**Data model.** `orgs`, `users`, `memberships(org_id, user_id, role)`, `projects`, `tasks`, `comments`, `labels`, `task_labels`, and `activity`. Every tenant-owned table carries `org_id`, even when it is reachable through a project, so authorization filters stay simple.

```sql
CREATE TABLE tasks (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  org_id bigint NOT NULL REFERENCES orgs(id),
  project_id bigint NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title text NOT NULL CHECK (length(btrim(title)) > 0),
  status text NOT NULL DEFAULT 'open',
  assignee_id bigint REFERENCES users(id),
  version integer NOT NULL DEFAULT 1,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX tasks_board_idx
  ON tasks (project_id, status, created_at DESC);

CREATE INDEX tasks_assignee_idx
  ON tasks (org_id, assignee_id, status);
```

**Architecture.** Next.js/Express → Postgres primary; Redis for sessions and hot project metadata; a queue for email and webhook notifications; object storage for attachments; CDN for static assets. The API checks membership and role in the same query that reads the task (`WHERE id = $1 AND org_id = $2`), not only in the UI.

**Scaling and consistency.** Keyset pagination on `(created_at, id)`. A read replica can serve reporting, but task reads that follow a write should hit the primary or tolerate lag. Update the task, activity row, and outbox event in one transaction. Use the `version` column for optimistic concurrency: `UPDATE ... WHERE id = $1 AND version = $2`, returning `409` if no row changed. Archive completed tasks and partition activity by month when it grows.

**Tradeoff to state:** normalized custom fields versus JSONB; full-text search in Postgres versus a separate engine; polling versus WebSocket/SSE for "someone else changed this task."

---

## Walkthrough 3: Chat

**Requirements.** One-to-one and group conversations, ordered history, delivery and read receipts, presence, offline push, and media attachments. Assume 1M daily users, 50 messages per user per day (~580 messages/second average, 2–3k peak), and up to 1M concurrent connections.

**Protocol and API.**

```text
WebSocket /ws  (authenticated at connect)
POST /api/conversations
GET  /api/conversations/:id/messages?before=cursor
POST /api/messages { clientId, conversationId, body }
```

**Data model.** `conversations`, `participants`, `messages`, `receipts`. Store a per-conversation sequence so ordering is unambiguous:

```sql
CREATE TABLE messages (
  conversation_id bigint NOT NULL REFERENCES conversations(id),
  seq bigint NOT NULL,
  sender_id bigint NOT NULL REFERENCES users(id),
  client_id uuid NOT NULL,
  body text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (conversation_id, seq),
  UNIQUE (sender_id, client_id)
);

CREATE INDEX messages_history_idx
  ON messages (conversation_id, seq DESC);
```

The server assigns `seq` with an atomic per-conversation counter (or a time-ordered global ID); the unique `(sender_id, client_id)` makes retries idempotent.

**Architecture.** WebSocket gateways terminate connections; Redis pub/sub or a message bus fans a message out to the gateway holding each recipient. The message service writes to Postgres, then publishes. Presence lives in Redis with a TTL refreshed by heartbeats. Offline recipients get a push notification through a queue. Media goes to object storage with a CDN and signed URLs.

**Ordering and delivery.** Per-conversation order is required; global order is not. Clients send a `clientId`, optimistically render, and reconcile the server-assigned `seq`. Delivery is at-least-once, so clients dedupe by `client_id`. On reconnect, the client resumes from its last `seq`; a gap triggers a history fetch.

**Scaling.** A single Postgres instance handles a surprising amount of chat; partition messages by conversation or time when it does not. Group fan-out is cheap for small groups and expensive for channels with thousands of members; large channels switch to fan-out-on-read. Each gateway has connection limits, heartbeats, and backpressure.

**Tradeoff to state:** strict per-conversation ordering requires coordination; read receipts and presence are eventually consistent by nature; retention policy affects storage and privacy.

---

## Walkthrough 4: News feed

**Requirements.** Follow users, create posts, view a ranked home timeline, paginate, like and comment. Assume 10M daily users, 100 follows each, and a 100:1 read/write ratio.

**API.**

```http
POST /api/posts
POST /api/follows/:userId
GET  /api/feed?cursor=
```

**Data model.** `users`, `follows(follower_id, followee_id)`, `posts`, `feed_entries(user_id, post_id, score, created_at)`, `likes`, `comments`. Index `follows` in both directions and `posts` by author and time.

**Fan-out strategies.**

- **Write fan-out:** when a user posts, insert the post into every follower's materialized feed. Reads are fast; a celebrity with millions of followers makes writes expensive.
- **Read fan-out:** at read time, query recent posts from everyone the user follows. Writes are cheap; reads do more work and are harder to rank.
- **Hybrid:** write fan-out for normal accounts, skip celebrities, and merge their recent posts at read time. Cache the first page per active user.

**Architecture.** API → Postgres plus Redis timeline cache; a queue handles fan-out and notifications; object storage and CDN serve media; a separate search index handles discovery. A ranking service generates candidates, scores them with recency, affinity, and engagement features, then paginates by `(score, post_id)`.

**Scaling and failure.** Precompute feeds for active users, cache the first page, and read older pages from the database. Shard `feed_entries` by `user_id` when needed. If fan-out lags, merge recent posts at read time so the feed is not stale. Degrade to chronological order if ranking is unavailable.

**Tradeoff to state:** write amplification versus read cost, ranking freshness versus cacheability, and storage cost of materialized feeds versus recomputing on read.

---

## Walkthrough 5: Rate limiter

**Requirements.** Limit requests per user, IP, or API key — for example, 100 requests per minute with a small burst allowance. It must work across many application instances, add little latency, and return useful headers.

**Algorithms.**

| Algorithm | Behavior | Tradeoff |
|---|---|---|
| Fixed window | Counter per minute | Burst at the boundary (2× limit) |
| Sliding window log | Timestamps of each request | Precise, memory-heavy |
| Sliding window counter | Weighted previous + current window | Approximate, cheap |
| Token bucket | Tokens refill at a steady rate; each request costs tokens | Allows bursts, simple to reason about |
| Leaky bucket | Queue drains at a fixed rate | Smooths traffic, adds queueing delay |

Token bucket is a good default. Keep the bucket in Redis and make the check-and-decrement atomic with a Lua script:

```lua
-- KEYS[1] = bucket key
-- ARGV[1] = capacity, ARGV[2] = refill per second, ARGV[3] = cost
local capacity = tonumber(ARGV[1])
local rate = tonumber(ARGV[2])
local cost = tonumber(ARGV[3])

local t = redis.call('TIME')
local now = tonumber(t[1]) * 1000 + math.floor(tonumber(t[2]) / 1000)

local data = redis.call('HMGET', KEYS[1], 'tokens', 'ts')
local tokens = tonumber(data[1]) or capacity
local ts = tonumber(data[2]) or now
local elapsed = math.max(0, now - ts) / 1000

tokens = math.min(capacity, tokens + elapsed * rate)
local allowed = tokens >= cost
if allowed then tokens = tokens - cost end

redis.call('HSET', KEYS[1], 'tokens', tokens, 'ts', now)
redis.call('PEXPIRE', KEYS[1], math.ceil((capacity / rate) * 1000) + 1000)
return { allowed and 1 or 0, math.floor(tokens) }
```

Using Redis `TIME` inside the script avoids relying on each application server's clock. The key should include the scope and route: `rl:user:123:POST:/api/links`. Return `429` with `Retry-After`, plus `RateLimit-Limit`, `RateLimit-Remaining`, and `RateLimit-Reset`.

**Failure behavior.** If Redis is unavailable, decide explicitly: fail-open for low-risk reads, fail-closed for login and payment endpoints, or fall back to a coarse in-process limiter. Validate `capacity` and `rate` at configuration time; a zero refill rate breaks the TTL calculation. Shard Redis by key and watch hot keys. Weight expensive operations (exports, GraphQL queries) more than cheap reads. Rate limiting is not authorization; it limits damage, it does not grant access.

**Tradeoff to state:** burst tolerance versus smoothness, precision versus memory, and availability versus strict enforcement during a Redis outage.

---

## What juniors are actually expected to know

You should be able to:

- Ask three to five clarifying questions and repeat the scope back.
- Draw a client → load balancer → app → database diagram and trace one request.
- Design three or four tables with keys, relationships, and the indexes for the main query.
- Explain why a cache or queue is there, and what happens when it is stale or down.
- Name one bottleneck and one tradeoff, with a monitoring signal.
- Mention authentication, authorization, pagination, idempotency, and input validation without being prompted.
- Say "I do not know, but I would measure X or read Y" instead of inventing a component.

You are **not** expected to know Kafka internals, multi-region consensus, or sharding arithmetic for a system with 10k users. It is fine to mention a read replica or a queue as a next step, as long as you can explain the cost.

A compact closing template:

> "Assuming 100k users and a read-heavy workload, I would start with a load-balanced stateless API, Postgres, and Redis for the hot read path. A queue handles notifications. The first bottleneck is the task list query, so I would add a composite index and keyset pagination, then measure. If reads dominate, I would add a replica and accept lag for reporting only. With more time, I would revisit search and archival."

---

## Common mistakes in interviews

- Designing for 100M users when the prompt says 10k, then running out of time.
- Jumping to Kafka, microservices, or sharding before naming a bottleneck.
- Drawing boxes with no data model or API.
- Forgetting authentication, authorization, pagination, and idempotency.
- Saying "just cache it" without invalidation, TTL, or consistency behavior.
- Ignoring failure modes, monitoring, and retries.
- Calculating to five decimal places while never stating an assumption.
- Treating the diagram as the answer instead of explaining the request flow.
- Refusing to make an assumption and freezing on ambiguity.
- Overclaiming: "I would use ML ranking" without candidate generation or data.
- Adding a new component in the final minute instead of wrapping up.
- Arguing with the interviewer's constraint instead of exploring it.

---

**Back to:** [Interview prep](README.md) · [Cheatsheets](../cheatsheets/README.md) · [Curriculum](../CURRICULUM.md)
