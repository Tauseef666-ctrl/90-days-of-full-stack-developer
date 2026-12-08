# SQL Cheatsheet

PostgreSQL 18 queries, schema rules, indexes, and transactions — the SQL you need before Prisma hides it.

## psql

| Command | Action |
|---|---|
| `\l` / `\c app` | list databases / connect |
| `\dt` / `\d+ tasks` | list tables / describe a table |
| `\x` / `\timing` | expanded output / query time |

```bash
psql "postgresql://user:pass@localhost:5432/app"
```

## Schema

```sql
CREATE TABLE users (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email      text NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE tasks (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id    uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title      text NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  done       boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX tasks_user_created_idx ON tasks (user_id, created_at DESC);
```

Use `text` for strings, `numeric(12,2)` for money (never `float`), `uuid` for distributed IDs, `timestamptz` for timestamps, and `jsonb` for flexible attributes. Constraints (`NOT NULL`, `UNIQUE`, `CHECK`, `FOREIGN KEY`) are rules the database enforces, not comments.

## Query evaluation order

```text
FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT/OFFSET
```

That is why `WHERE` cannot use a `SELECT` alias and `HAVING` filters after aggregation.

## Joins and aggregates

```sql
SELECT t.id, t.title, u.email
FROM tasks t
JOIN users u ON u.id = t.user_id
WHERE t.done = false AND t.created_at >= now() - interval '7 days'
ORDER BY t.created_at DESC
LIMIT 20;
```

| Join | Returns |
|---|---|
| `INNER JOIN` | only matching rows on both sides |
| `LEFT JOIN` | all left rows, `NULL` where the right has no match |
| `FULL JOIN` | all rows from both sides |
| `CROSS JOIN` | cartesian product |
| `LATERAL` | subquery that can reference earlier tables |

`count(*)` counts rows; `count(column)` skips `NULL`s. Every non-aggregated `SELECT` column must appear in `GROUP BY` or depend on the primary key.

## Windows and CTEs

```sql
SELECT *, row_number() OVER (PARTITION BY user_id ORDER BY created_at DESC) AS rn
FROM tasks;
-- filter in a subquery/CTE: WHERE rn <= 3
```

Use `EXISTS` for yes/no checks and `NOT EXISTS` for anti-joins. `x NOT IN (SELECT nullable_col …)` returns **no rows** when the subquery yields a `NULL`.

## Indexes

```sql
CREATE INDEX tasks_open_idx ON tasks (user_id) WHERE done = false;        -- partial
CREATE INDEX tasks_cover_idx ON tasks (user_id) INCLUDE (title);          -- covering
CREATE INDEX events_data_gin ON events USING gin (data jsonb_path_ops);    -- JSONB
CREATE UNIQUE INDEX users_email_lower_idx ON users (lower(email));         -- expression
```

- B-tree (default) serves equality, ranges, `ORDER BY`, and prefix `LIKE 'abc%'`.
- Composite order matters: `(user_id, created_at)` does not serve `created_at` alone.
- Index foreign keys yourself — PostgreSQL does not do it automatically.
- `WHERE lower(email) = $1` needs an expression index; wrapping a column disables a plain one.
- Every index slows writes. Add them for real queries, not "just in case".

```sql
EXPLAIN (ANALYZE, BUFFERS) SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC LIMIT 20;
```

`Seq Scan` on a large table is a red flag. A big gap between estimated and actual rows means stale statistics — run `ANALYZE`.

## Transactions and upserts

```sql
BEGIN;
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;
COMMIT;   -- or ROLLBACK;
```

Default isolation is `READ COMMITTED`; `REPEATABLE READ` prevents non-repeatable reads, and `SERIALIZABLE` prevents phantoms at the cost of retries. Keep transactions short — never wait on user input or an HTTP call inside one.

```sql
INSERT INTO tasks (user_id, title) VALUES ($1, $2)
ON CONFLICT (user_id, title) DO UPDATE SET title = EXCLUDED.title
RETURNING id, title;

UPDATE tasks SET done = true WHERE id = $1 AND user_id = $2 RETURNING *;
```

Always scope mutations by `user_id` — that `WHERE` clause is your authorisation check.

## JSONB, dates, pagination

```sql
SELECT data->>'type' FROM events WHERE data @> '{"type":"signup"}';
SELECT * FROM tasks WHERE (created_at, id) < ($1, $2)
ORDER BY created_at DESC, id DESC LIMIT 20;   -- keyset pagination
```

Keyset stays fast at any depth; `OFFSET 100000` still scans and discards 100,000 rows.

## Prisma 7 (pinned)

```bash
pnpm add -D prisma@7 && pnpm add @prisma/client@7
npx prisma@7 migrate dev --name add_tasks
```

Index `[userId, createdAt]` in the Prisma schema and model relations with `@relation` so cascades match your SQL constraints. `prisma@latest` may point at a newer major than `@prisma/client`; pin both to 7 until 8 is GA.

## Common mistakes

- **`= NULL`.** It is never true. Use `IS NULL` / `IS NOT NULL`.
- **`NOT IN` with `NULL`s.** The predicate becomes unknown and returns nothing. Use `NOT EXISTS`.
- **Missing index on a foreign key.** Joins and cascading deletes scan the child table.
- **`SELECT *` in application queries.** You ship unused columns and break on schema changes.
- **Floats for money.** `0.1 + 0.2` is not `0.3`. Use `numeric`.
- **Deep `OFFSET` pagination.** It degrades linearly. Use keyset pagination.

## Interview one-liners

- **Primary key vs unique constraint?** → A PK is unique and `NOT NULL`; a unique constraint allows `NULL`s and can exist many times per table.
- **Inner vs left join?** → Inner keeps only matches; left keeps every left row and fills `NULL`s for missing right rows.
- **`WHERE` vs `HAVING`?** → `WHERE` filters rows before `GROUP BY`; `HAVING` filters aggregated groups.
- **What does an index cost?** → Storage and slower writes; it speeds the query shapes it matches.
- **What is ACID?** → Atomicity, consistency, isolation, durability — the guarantees of a transaction.
- **Normalisation vs denormalisation?** → Normalise to remove duplication; denormalise deliberately for read performance.

## Docs

- [postgresql.org/docs](https://www.postgresql.org/docs/) · [prisma.io/docs](https://www.prisma.io/docs) · [use-the-index-luke.com](https://use-the-index-luke.com/)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
