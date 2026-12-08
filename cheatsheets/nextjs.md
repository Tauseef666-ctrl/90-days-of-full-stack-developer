# Next.js Cheatsheet

App Router conventions, Server Components, async route props, Server Actions, and the Next.js 16.5 specifics this course relies on.

## File conventions

| File | Purpose |
|---|---|
| `app/layout.tsx` | shared shell; renders `{children}`; holds `<html>`/`<body>` |
| `app/page.tsx` | route UI |
| `app/loading.tsx` | Suspense fallback for the segment |
| `app/error.tsx` | error boundary (client component) |
| `app/route.ts` | route handler (REST endpoint) |
| `proxy.ts` | root request interception (replaces `middleware.ts` in Next 16) |

`[id]` is dynamic, `[...slug]` is a catch-all, and `(group)` organises files without adding a URL segment.

## Server vs Client Components

| Server Component (default) | Client Component (`"use client"`) |
|---|---|
| Runs on the server, can be `async` | Runs on server for SSR, then hydrates |
| Direct DB/ORM/filesystem access | `useState`, `useEffect`, event handlers |
| Keeps secrets and heavy deps off the client | Browser APIs (`window`, `localStorage`) |
| Sends rendered payload, no component JS | Ships its JS to the browser |

An async Server Component can call the ORM directly and pass plain data down. A Server Component may render a Client Component. A Client Component cannot import a Server Component, but can receive one as `children`. Props crossing the boundary must be serialisable — no functions or class instances.

## Async `params` and `searchParams`

Next.js 15+ (including 16.5) passes both as promises. `await` them.

```tsx
// app/tasks/[id]/page.tsx
export default async function TaskPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) notFound();
  return <TaskDetail task={task} />;
}

// app/tasks/page.tsx
export default async function TasksPage({
  searchParams,
}: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  return <TaskList q={q} />;
}
```

The same applies in `generateMetadata`, layouts, and route handlers.

## Route handlers

```ts
// app/api/tasks/[id]/route.ts
export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const task = await prisma.task.findUnique({ where: { id } });
  if (!task) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(task);
}
```

Authenticate and scope every query by the session user inside the handler. Route handlers serve webhooks, third-party clients, and public APIs; use Server Actions for your own forms.

## Server Actions

```ts
// app/tasks/actions.ts
"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const CreateTask = z.object({ title: z.string().min(1).max(120) });

export async function createTask(_prev: unknown, formData: FormData) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return { error: "Unauthorized" };

  const parsed = CreateTask.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Invalid input" };

  await prisma.task.create({ data: { ...parsed.data, userId: session.user.id } });
  revalidatePath("/tasks");
  return { ok: true };
}
```

In a client component: `const [state, action, pending] = useActionState(createTask, null)` and pass `action` to `<form action={action}>`.

Every action is a public HTTP endpoint. **Authenticate and authorise inside the action**, then validate with Zod. `revalidatePath` / `revalidateTag` refresh cached data after a mutation.

## `proxy.ts` (Next.js 16)

```ts
// proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (!request.cookies.has("session") && request.nextUrl.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*"] };
```

The proxy is for **optimistic redirects and lightweight rewrites** — a fast UX check, not an authorization boundary. Cookies can be forged or stale. Verify the session where data is read.

## Caching and images

```ts
const tasks = await fetch(`${API}/tasks`, {
  cache: "force-cache",
  next: { revalidate: 60, tags: ["tasks"] },
});
revalidateTag("tasks");     // after a mutation
```

Next.js 15+ no longer caches `fetch` by default; opt in explicitly. Next 16 is moving toward `use cache` / `cacheLife` / `cacheTag` — **check the docs for your version** before adopting a caching API you have not verified.

Use `next/image` with `preload` for the single LCP image per route (Next.js 16 deprecates `priority`). `generateMetadata` receives the same async `params`.

## Environment variables

| Prefix | Visible to |
|---|---|
| `NEXT_PUBLIC_*` | browser and server — inlined at build time |
| no prefix | server only |

Never put a secret behind `NEXT_PUBLIC_`. Changing a `NEXT_PUBLIC_` value requires a rebuild.

## Common mistakes

- **Marking the whole app `"use client"`.** You lose Server Components, direct data access, and most of the bundle benefit.
- **Reading `params.id` directly.** `params` is a promise; without `await`, you get `undefined` or a type error.
- **Authorising only in `proxy.ts`.** It is an optimistic redirect. Check the session again in pages, actions, and handlers.
- **Passing functions to Client Components.** Props across the boundary must be serialisable; wrap logic in a Server Action.
- **Assuming `fetch` caches.** Next.js 15+ defaults to no caching. Add `cache`/`revalidate` deliberately.

## Interview one-liners

- **Server vs Client Component?** → Server Components render on the server, can be async and touch the database, and ship no JS; Client Components handle interactivity after hydration.
- **What is hydration?** → React attaches event handlers and state to the server-rendered HTML.
- **Server Action vs route handler?** → Actions are typed functions invoked from your own UI; route handlers are HTTP endpoints for external clients and webhooks.
- **What replaced `middleware.ts`?** → `proxy.ts`. Same interception idea, but explicitly not an authorization layer.
- **Where should auth checks live?** → In the data access layer — every page, action, and route handler that reads or writes user data.
- **How does streaming help?** → The shell renders immediately; slow parts stream in behind `<Suspense>`.

## Docs

- [nextjs.org/docs](https://nextjs.org/docs) · [Next.js 16 upgrade guide](https://nextjs.org/docs/app/guides/upgrading/version-16)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
