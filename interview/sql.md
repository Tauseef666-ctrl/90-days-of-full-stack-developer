# SQL Interview Questions

> 20 questions with concise answers and PostgreSQL 18 examples. Tags: **Junior**, **Mid**, **Stretch**. Tables referenced: `users`, `orders`, `tasks`, `projects`, `product_tags`, `tags`, and `employees`.

SQL interviews test whether you can express a result precisely and whether you understand why it might be slow. Say the shape of the result first, then write the query.

---

## Joins

### 1. What is the difference between `INNER JOIN` and `LEFT JOIN`?

**Junior.** `INNER JOIN` returns only rows with a match on both sides. `LEFT JOIN` returns every row from the left table, filling right-side columns with `NULL` when there is no match. A filter on the right table belongs in `ON` for a left join; putting it in `WHERE` removes the unmatched rows and effectively turns the query into an inner join.

```sql
-- Users with no paid orders (the filter stays in ON, then NULL is checked)
SELECT u.id, u.email
FROM users u
LEFT JOIN orders o
  ON o.user_id = u.id AND o.status = 'paid'
WHERE o.id IS NULL;
```

### 2. When would you write a self join?

**Mid.** A self join is useful for hierarchical data or for comparing rows in the same table. Use two aliases and a `LEFT JOIN` so top-level rows with no parent survive.

```sql
SELECT e.name AS employee, m.name AS manager
FROM employees e
LEFT JOIN employees m ON m.id = e.manager_id
ORDER BY e.name;
```

The same pattern answers "find pairs of users in the same city" by joining `users a` to `users b` on city and adding `a.id < b.id` to avoid duplicate pairs and self-pairs.

### 3. Why can `NOT IN` return no rows, and what should you use instead?

**Mid.** If the subquery returns a single `NULL`, `x NOT IN (...)` evaluates to unknown for every row, so the result is empty. Use `NOT EXISTS`, which is null-safe, or a `LEFT JOIN` with an `IS NULL` check.

```sql
SELECT u.id, u.email
FROM users u
WHERE NOT EXISTS (
  SELECT 1 FROM orders o WHERE o.user_id = u.id
);
```

`NOT EXISTS` also handles the "no matching row" semantics more directly and usually plans well with an index on `orders(user_id)`.

### 4. How do you model and query a many-to-many relationship?

**Junior.** Use a junction table with two foreign keys and a composite primary key. The composite key prevents duplicate links, and each foreign key enforces referential integrity.

```sql
CREATE TABLE product_tags (
  product_id bigint NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  tag_id     bigint NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (product_id, tag_id)
);

SELECT p.name, t.name AS tag
FROM products p
JOIN product_tags pt ON pt.product_id = p.id
JOIN tags t ON t.id = pt.tag_id
WHERE t.slug = 'sale';
```

Index the reverse direction (`tag_id, product_id`) if you frequently query tags to products; the primary key already serves product to tags.

---

## Aggregation

### 5. What is the difference between `WHERE` and `HAVING`?

**Junior.** `WHERE` filters individual rows before grouping; `HAVING` filters groups after aggregation. Every non-aggregated column in the `SELECT` must appear in `GROUP BY` (PostgreSQL enforces this). Use `HAVING` for conditions on `SUM`, `COUNT`, or `AVG`.

```sql
SELECT customer_id, COUNT(*) AS orders, SUM(total_cents) AS revenue
FROM orders
WHERE status = 'paid'
GROUP BY customer_id
HAVING SUM(total_cents) > 100000
ORDER BY revenue DESC;
```

### 6. Compare `COUNT(*)`, `COUNT(column)`, and `COUNT(DISTINCT column)`.

**Junior.** `COUNT(*)` counts rows. `COUNT(column)` counts non-`NULL` values in that column. `COUNT(DISTINCT column)` counts distinct non-`NULL` values. They diverge after a `LEFT JOIN` or on nullable columns, so choose deliberately. `COUNT(*)` is usually cheapest because it does not inspect values.

```sql
SELECT
  COUNT(*) AS all_rows,
  COUNT(email) AS rows_with_email,
  COUNT(DISTINCT customer_id) AS distinct_customers
FROM users;
```

### 7. How do you compute several aggregates in one pass?

**Mid.** Use `FILTER (WHERE ...)` or `CASE` inside an aggregate. This avoids multiple scans and keeps the result in one row per group.

```sql
SELECT
  date_trunc('month', created_at) AS month,
  COUNT(*) FILTER (WHERE status = 'paid') AS paid_orders,
  COUNT(*) FILTER (WHERE status = 'refunded') AS refunded_orders,
  SUM(total_cents) FILTER (WHERE status = 'paid') AS revenue_cents
FROM orders
GROUP BY 1
ORDER BY 1;
```

`FILTER` is PostgreSQL-specific; the portable form is `SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)`.

### 8. When do you use a window function instead of `GROUP BY`?

**Stretch.** Window functions compute across related rows without collapsing them, so you keep row-level detail alongside the aggregate. `PARTITION BY` defines the group and `ORDER BY` defines the sequence. `ROW_NUMBER` is unique per row; `RANK` leaves gaps after ties; `DENSE_RANK` does not. To filter on a window result, wrap it in a subquery or CTE.

```sql
WITH ranked AS (
  SELECT id, customer_id, total_cents,
         ROW_NUMBER() OVER (
           PARTITION BY customer_id ORDER BY created_at DESC, id DESC
         ) AS rn
  FROM orders
)
SELECT * FROM ranked WHERE rn <= 3;
```

Add a running total with `SUM(total_cents) OVER (PARTITION BY customer_id ORDER BY created_at)`. If you only need one aggregated row per group, `GROUP BY` is simpler.

---

## Indexes

### 9. How does a composite B-tree index work?

**Mid.** A composite index is ordered by its columns left to right. `(org_id, created_at)` serves `WHERE org_id = $1 ORDER BY created_at`, and also `WHERE org_id = $1 AND created_at > $2`, but not `WHERE created_at > $2` alone. Put equality columns first, then the range or sort column. An index on `(a, b)` also serves queries on `a` alone, but not on `b` alone.

```sql
CREATE INDEX idx_tasks_org_created
  ON tasks (org_id, created_at DESC);
```

### 10. When can an index make performance worse?

**Mid.** Every index must be maintained on insert, update, and delete, so write-heavy tables pay a cost in throughput and disk. Low-selectivity indexes, such as a boolean on a large table, may never be chosen by the planner. An index is also unusable when the query applies a function or cast to the column, such as `WHERE lower(email) = $1` with a plain `email` index. Create an expression index to match the query, or rewrite the predicate.

```sql
CREATE UNIQUE INDEX users_email_lower_idx ON users (lower(email));
```

### 11. How do you read `EXPLAIN ANALYZE`?

**Mid.** `EXPLAIN` shows the plan; adding `ANALYZE` actually runs the statement and reports timing and row counts. Look for sequential scans on large tables, large gaps between estimated and actual rows (stale statistics), nested loops with many iterations, and external sort or hash spills. `BUFFERS` shows cache hits versus disk reads.

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title
FROM tasks
WHERE org_id = $1 AND status = 'open'
ORDER BY created_at DESC
LIMIT 20;
```

Do not optimize based on a single run on an empty table; use realistic data and compare plans before and after a change.

### 12. Why is keyset pagination better than `OFFSET` at scale?

**Mid.** `OFFSET` makes PostgreSQL scan and discard the skipped rows, so page 10,000 is much slower than page 1. It also duplicates or skips rows when data changes between requests. Keyset pagination uses the last seen key and an index, giving stable, constant-time pages.

```sql
SELECT id, title, created_at
FROM tasks
WHERE (created_at, id) < ($1, $2)
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

The matching index is `(created_at DESC, id DESC)`. Add `INCLUDE (title)` for an index-only scan when the row is small and the query is hot.

---

## Transactions

### 13. What does ACID mean, and when do you need a transaction?

**Junior.** Atomicity means all statements commit or none do; consistency means constraints and invariants hold; isolation means concurrent transactions do not see each other's uncommitted work; durability means committed data survives a crash. Wrap multi-statement invariants in a transaction, such as a transfer or an order plus stock decrement. Keep it short.

```sql
BEGIN;

UPDATE accounts
SET balance_cents = balance_cents - 10000
WHERE id = 1;

UPDATE accounts
SET balance_cents = balance_cents + 10000
WHERE id = 2;

COMMIT;
```

A `CHECK (balance_cents >= 0)` constraint is what actually prevents an overdraft; the transaction only makes the two updates atomic.

### 14. What are PostgreSQL's isolation levels, and what anomalies remain?

**Stretch.** PostgreSQL supports `READ COMMITTED` (the default), `REPEATABLE READ`, and `SERIALIZABLE`. `READ COMMITTED` takes a fresh snapshot per statement, so a repeated read can change. `REPEATABLE READ` uses one snapshot per transaction and prevents non-repeatable reads and phantoms, but serialization anomalies such as write skew are still possible. `SERIALIZABLE` uses serializable snapshot isolation and may abort a transaction with `40001`; retry the whole transaction. Higher isolation buys correctness with more retries, not just slower queries.

```sql
BEGIN ISOLATION LEVEL SERIALIZABLE;
-- read, decide, write
COMMIT;
```

A lost update from read-modify-write can also be fixed with an atomic update (`SET balance = balance - 100 WHERE balance >= 100`) or `SELECT ... FOR UPDATE`.

### 15. What causes a deadlock, and how do you prevent it?

**Stretch.** A deadlock occurs when two transactions each hold a lock the other needs. PostgreSQL detects it and aborts one with SQLSTATE `40P01`. Prevent it by locking rows in a consistent order, keeping transactions short, and locking only the rows you need. Retry the aborted transaction with backoff; a deadlock is expected under concurrency, not necessarily a bug.

```sql
SELECT id, balance_cents
FROM accounts
WHERE id = ANY($1)
ORDER BY id
FOR UPDATE;
```

The `ORDER BY id` gives every transaction the same lock order, which removes the circular wait.

---

## Schema design

### 16. How do you choose a primary key?

**Mid.** Prefer a surrogate key over a mutable natural key such as email. `bigint GENERATED ALWAYS AS IDENTITY` is compact and index-friendly. UUIDs are useful when IDs must be generated client-side or exposed publicly; UUIDv4 is random and hurts B-tree locality, while UUIDv7 is time-ordered. PostgreSQL 18 includes `uuidv7()`.

```sql
CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT uuidv7(),
  email text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);
```

A natural key is acceptable only when it is genuinely immutable and unique; an email address is neither in practice.

### 17. Explain normalization and when you would denormalize.

**Mid.** First normal form requires atomic values; second removes partial dependencies on part of a composite key; third removes transitive dependencies between non-key columns. Normalize first for integrity and to avoid update anomalies. Denormalize deliberately for read performance — materialized views, cached counts, duplicated display fields — and document the write path that keeps the copy correct. Denormalization without an owner and a refresh strategy becomes stale data.

### 18. How do foreign keys and `ON DELETE` actions work?

**Mid.** A foreign key enforces referential integrity. `ON DELETE RESTRICT` (the default) blocks deleting a parent with children; `CASCADE` deletes owned children; `SET NULL` clears an optional link. PostgreSQL does not automatically index the referencing column, so add an index if you delete parents or join on it. Soft deletes (`deleted_at`) preserve history but complicate every query and unique constraint; use partial indexes and a hard-delete path for privacy requests.

```sql
ALTER TABLE tasks
  ADD CONSTRAINT tasks_project_fk
  FOREIGN KEY (project_id) REFERENCES projects(id)
  ON DELETE CASCADE;

CREATE INDEX tasks_project_idx ON tasks (project_id);
```

### 19. How should you store timestamps and money?

**Mid.** Use `timestamptz` for instants such as `created_at` and `expires_at`; it stores UTC and converts for display. Use `date` for calendar-only values. Avoid `timestamp without time zone` for events, because it has no offset and silently depends on the session timezone. Store money as integer cents (`bigint`) or `numeric(12,2)`, never `float`, do arithmetic in the same unit, and keep the database and application timezone at UTC, formatting only in the UI.

### 20. When should you use `jsonb`, and how do you enforce invariants?

**Stretch.** Use `jsonb` for sparse or externally defined attributes, feature flags, and audit payloads — not for fields you filter, join, or constrain heavily. It supports indexing with GIN, but a normalized column is easier to validate and query. Enforce core invariants in the database with `NOT NULL`, `CHECK`, `UNIQUE`, and foreign keys, and add `created_at`/`updated_at` plus an append-only audit table for sensitive changes; application validation is not enough. For an atomic upsert, use `INSERT ... ON CONFLICT`, for example `ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name RETURNING *`, which is one statement and safe under concurrency.

```sql
ALTER TABLE tasks
  ADD CONSTRAINT tasks_title_not_blank
  CHECK (length(btrim(title)) > 0);

CREATE INDEX tasks_metadata_gin ON tasks USING gin (metadata);
```

---

## Common mistakes in interviews

- Putting a right-table filter in `WHERE` and accidentally turning a `LEFT JOIN` into an inner join.
- Using `NOT IN` with a nullable subquery and getting zero rows.
- Counting rows after a one-to-many join without `DISTINCT` or pre-aggregation.
- Writing `SELECT *` and returning unbounded result sets.
- Using deep `OFFSET` pagination on a large table.
- Forgetting that PostgreSQL does not auto-index foreign key columns.
- Applying a function to an indexed column and then wondering why the index is ignored.
- Storing money as `float` or events as `timestamp without time zone`.
- Holding transactions open while calling an external API.
- Not retrying serialization failures or deadlocks.
- Assuming an index is used without checking `EXPLAIN`.
- Relying only on application validation and skipping database constraints.
- Editing a migration that has already been applied.
- Causing N+1 queries from the ORM and then blaming the database.

---

**Back to:** [Interview prep](README.md) · [Cheatsheets](../cheatsheets/README.md) · [Curriculum](../CURRICULUM.md)
