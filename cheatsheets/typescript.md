# TypeScript Cheatsheet

Types that catch real bugs: annotations, narrowing, generics, utility types, and the compiler settings this course uses.

## Basics

```ts
const title: string = "Ship it";
const ids: number[] = [1, 2, 3];
const pair: [string, number] = ["age", 30];       // tuple
const roles: readonly string[] = ["admin"];       // no mutation

function greet(name: string, greeting = "Hi"): string {
  return `${greeting}, ${name}`;
}

type Task = {
  id: string;
  title: string;
  done?: boolean;                    // optional
  readonly createdAt: Date;          // cannot reassign
};
```

## `type` vs `interface`

| `type` | `interface` |
|---|---|
| unions, intersections, tuples, primitives | object shapes and classes |
| cannot be merged | declaration merging |
| closes over every shape | extendable with `extends` |
| preferred for app data | preferred for public APIs |

```ts
type Status = "todo" | "doing" | "done";        // only `type` can do this
interface Repo { find(id: string): Promise<Task>; }
```

## Narrowing

```ts
type Result = { ok: true; data: Task } | { ok: false; error: string };

function unwrap(result: Result): Task {
  if (result.ok) return result.data;   // narrowed by the discriminant
  throw new Error(result.error);
}

function isTask(value: unknown): value is Task {
  return typeof value === "object" && value !== null && "id" in value;
}
const tasks = items.filter(isTask);    // Task[]
```

Also narrow with `typeof`, `instanceof`, `in`, and truthiness. Prefer a discriminated union (`ok`, `kind`, `type`) over optional fields that can contradict each other.

## Generics

```ts
function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}

type ApiResponse<T> = { data: T; error: null } | { data: null; error: string };
```

If a generic appears only once in the signature, you probably do not need it.

## Utility types

| Utility | Result |
|---|---|
| `Partial<T>` / `Required<T>` | every property optional / required |
| `Readonly<T>` | every property readonly |
| `Pick<T, "a" \| "b">` / `Omit<T, "password">` | keep / remove keys |
| `Record<K, V>` | object with keys `K`, values `V` |
| `Exclude<T, U>` / `Extract<T, U>` | filter a union out / keep matches |
| `NonNullable<T>` / `Awaited<T>` | remove null/undefined / unwrap a promise |

```ts
type TaskPreview = Pick<Task, "id" | "title">;
type TaskPatch = Partial<Omit<Task, "id" | "createdAt">>;
type TaskMap = Record<string, Task>;
```

## `satisfies` vs `as`

```ts
const routes = { home: "/", tasks: "/tasks" } satisfies Record<string, `/${string}`>;  // checked, literals kept

const body = await res.json() as unknown;   // assertion: you promise the type
```

`as` overrides the compiler and can be wrong at runtime. `satisfies` checks a value without widening it — ideal for config and route maps.

## `any`, `unknown`, `never`

| Type | Accepts | Use for |
|---|---|---|
| `any` | everything, no checks | escape hatch; avoid in app code |
| `unknown` | everything, must narrow first | external input, `catch` variables |
| `never` | nothing | impossible branches, exhaustiveness |

`catch (error)` is `unknown` under `strict`; narrow before reading `.message`. Use a `never` parameter to make an unhandled union case fail compilation.

## Validation at the boundary (Zod 4)

```ts
import { z } from "zod";

const TaskInput = z.object({
  title: z.string().min(1).max(120),
  email: z.email(),                       // Zod 4: top-level format
  priority: z.enum(["low", "medium", "high"]).default("medium"),
});
type TaskInput = z.infer<typeof TaskInput>;   // single source of truth

const parsed = TaskInput.safeParse(await req.json());
if (!parsed.success) {
  return Response.json({ errors: z.flattenError(parsed.error).fieldErrors }, { status: 400 });
}
const data = parsed.data;
```

Derive types from schemas so runtime validation and compile-time types cannot drift. Zod 4 moved formats top-level: `z.email()`, `z.url()`, `z.uuid()`. Chained `.email()` is deprecated in some versions — check the docs for yours.

## tsconfig worth knowing

| Option | Effect |
|---|---|
| `strict` | enables `strictNullChecks`, `noImplicitAny`, and friends |
| `noUncheckedIndexedAccess` | `arr[0]` is `T \| undefined` |
| `verbatimModuleSyntax` | requires `import type` for type-only imports |
| `module: "preserve"` + `moduleResolution: "bundler"` | resolves like Vite/Next.js |
| `jsx: "react-jsx"` | modern JSX transform, no `React` import needed |
| `noEmit` + `skipLibCheck` | type-check only; skip `.d.ts` checks |

**TypeScript 7** is the native compiler. The type system is the same, but some legacy options and plugin behaviours differ — check the release notes before migrating. Run `tsc --noEmit` in CI regardless of the bundler.

## Common mistakes

- **`any` to silence an error.** It disables checking downstream. Use `unknown` plus narrowing, or fix the type.
- **`as` on API responses.** A cast is a promise, not a check. Validate with Zod at the boundary.
- **Typing after the fact.** `const data: any` defeats the point; type the function signature first.
- **`Object.keys()` assumed keyed.** It returns `string[]`, not `(keyof T)[]`.
- **Optional vs `undefined` mismatch.** With `exactOptionalPropertyTypes`, `{ done: undefined }` is not assignable to `{ done?: boolean }`.

## Interview one-liners

- **`type` vs `interface`?** → `type` handles unions and computed types; `interface` is for extendable object shapes and declaration merging.
- **`any` vs `unknown`?** → `any` opts out of checking; `unknown` accepts anything but requires narrowing before use.
- **What is structural typing?** → Compatibility is based on shape, not name.
- **What does `satisfies` do?** → Validates an expression against a type while preserving its narrower inferred type.
- **When is `never` useful?** → Exhaustiveness checks and functions that never return.

## Docs

- [typescriptlang.org/docs](https://www.typescriptlang.org/docs/) · [zod.dev](https://zod.dev/)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
