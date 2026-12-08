# Node & Express Cheatsheet

Runtime essentials and the Express 5 patterns — routing, validation, errors, shutdown — used to build the course API.

## Node 26 basics

```json
{ "type": "module", "engines": { "node": ">=26" } }
```

`"type": "module"` means ESM: `import`/`export`, top-level `await`, no `__dirname` (use `import.meta.dirname`). Node can strip types from `.ts` files in recent versions; production usually compiles with `tsc` — check the docs for your version.

## Express 5 skeleton

```ts
import express from "express";
import helmet from "helmet";

const app = express();
app.use(helmet());
app.use(express.json({ limit: "100kb" }));
app.use("/api/tasks", tasksRouter);

app.get("/health", (_req, res) => res.json({ ok: true }));

app.use((_req, res) => res.status(404).json({ error: "Not found" }));
app.use(errorHandler);        // last, and must take 4 arguments

app.listen(env.PORT, "0.0.0.0");
```

Middleware runs in registration order: body parsers, auth, and logging before routes; the error handler after everything.

## Routing and wildcards

```ts
const router = Router();

router.get("/:id", async (req, res) => {
  const task = await taskService.findById(req.params.id);
  if (!task) throw new HttpError(404, "Task not found");  // Express 5 forwards this
  res.json({ data: task });
});

router.post("/", validate(TaskInput), async (req, res) => {
  const task = await taskService.create(req.user!.id, req.body);
  res.status(201).location(`/api/tasks/${task.id}`).json({ data: task });
});
```

| Express 4 | Express 5 |
|---|---|
| `app.get("*", …)` | `app.get("/*splat", …)` |
| `app.get("/files/*", …)` | `app.get("/files/*path", …)` |
| `app.get("/users/:id?", …)` | `app.get("/users{/:id}", …)` |

Express 5 uses path-to-regexp v8: wildcards must be named, `*` alone throws, and optional segments use braces. Check the migration guide before copying v4 snippets.

## Errors

```ts
export class HttpError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "HttpError";
  }
}

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err instanceof HttpError ? err.status : 500;
  req.log.error({ err }, "request failed");
  res.status(status).json({ error: status >= 500 ? "Internal server error" : err.message });
};
```

Express 5 forwards rejected promises automatically — no wrapper package. Still map known failures (unique violation → 409) instead of letting everything become a 500. The four-parameter signature is what marks the function as an error handler.

## Validation (Zod 4)

```ts
const TaskInput = z.object({
  title: z.string().min(1).max(120),
});

export function validate(schema: z.ZodType) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) return res.status(422).json({ errors: z.flattenError(result.error).fieldErrors });
    req.body = result.data;      // parsed, coerced, unknown keys stripped
    next();
  };
}
```

Validate params and query with their own schemas. `req.body`, `req.query`, and headers are attacker-controlled strings.

## Auth and request typing

```ts
export const requireAuth: RequestHandler = (req, res, next) => {
  const session = readSession(req);        // Better Auth, JWT, or session store
  if (!session) return res.status(401).json({ error: "Unauthorized" });
  req.user = session.user;
  next();
};
```

Augment `Express.Request` with a `user` field in a `.d.ts` file to type `req.user`.

Authorise on the record, not just the route: `where: { id, userId: req.user.id }` prevents one user deleting another's task (IDOR).

## Config and shutdown

```ts
const Env = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  DATABASE_URL: z.url(),
  SESSION_SECRET: z.string().min(32),
});
export const env = Env.parse(process.env);   // crash at boot, not at 3am

const server = app.listen(env.PORT, "0.0.0.0");
process.on("SIGTERM", () => {
  server.close(async () => { await prisma.$disconnect(); process.exit(0); });
  setTimeout(() => process.exit(1), 10_000).unref();
});
```

Docker sends `SIGTERM` before killing the container: stop accepting connections, finish in-flight requests, close the pool, exit.

## Layering

Routes parse HTTP and set status codes; services hold business rules, transactions, and authorisation; repositories contain only Prisma/SQL. A transaction spanning repositories belongs in the service layer.

## Common mistakes

- **Forgetting `express.json()`.** `req.body` is `undefined` and validation fails confusingly.
- **No `return` after `res.json()`.** Execution continues and you get "Cannot set headers after they are sent".
- **Registering the error handler before routes.** It never sees the errors. It must be last.
- **Copying Express 4 wildcards.** `app.get("*")` throws in Express 5; use `/*splat`.
- **Leaking stack traces.** Return a generic 500 and log the details server-side.
- **Blocking the event loop.** `readFileSync` and sync `bcrypt` stall every request.

## Interview one-liners

- **What is middleware?** → A function `(req, res, next)` that runs in order and can end the request, modify it, or pass control on.
- **How does Express 5 handle async errors?** → Rejected promises from handlers are forwarded to the error middleware automatically; v4 needed a wrapper.
- **Why four arguments on the error handler?** → Express uses the arity to distinguish error middleware from regular middleware.
- **ESM vs CommonJS?** → ESM uses static `import`/`export` and top-level await; CJS uses `require`/`module.exports` and is synchronous.
- **What blocks the event loop?** → Synchronous CPU or I/O on the main thread; it delays every pending callback and request.
- **404 handler vs error handler?** → 404 runs when no route matches; the error handler runs on `next(err)` or a throw.

## Docs

- [nodejs.org/docs](https://nodejs.org/docs/latest/api/) · [Express 5 migration](https://expressjs.com/en/guide/migrating-5.html)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
