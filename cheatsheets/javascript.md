# JavaScript Cheatsheet

The language semantics and standard-library methods you reach for every day — with the coercion traps marked.

## Values and types

| Type | Example | Watch out |
|---|---|---|
| `undefined` | `let x;` | default for uninitialised variables |
| `null` | `null` | `typeof null === "object"` (historic bug) |
| `number` | `42`, `NaN` | one numeric type; `0.1 + 0.2 !== 0.3` |
| `bigint` | `9007199254740993n` | cannot mix with `number` |
| `string` | `"hi"` | immutable, UTF-16 |
| `object` | `{}`, `[]`, `new Map()` | reference semantics |

**Falsy:** `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Everything else is truthy — including `"0"`, `[]`, and `{}`. Use `===`; the one useful loose check is `value == null`.

## Arrays

```js
const tasks = [
  { id: 1, title: "Ship", done: false, priority: 2 },
  { id: 2, title: "Review", done: true, priority: 1 },
];

tasks.map((t) => t.title);                       // ["Ship", "Review"]
tasks.filter((t) => !t.done);                    // new array
tasks.find((t) => t.id === 2);                   // object | undefined
tasks.some((t) => t.done);                       // true
tasks.reduce((sum, t) => sum + t.priority, 0);   // 3
tasks.toSorted((a, b) => a.priority - b.priority); // copy, ES2023
```

`map`/`filter` return new arrays; `sort`, `reverse`, `splice`, `push`, and `pop` mutate in place. `sort()` without a comparator converts items to strings: `[10, 9, 1].sort()` → `[1, 10, 9]`. Always pass `(a, b) => a - b` for numbers.

## Objects

```js
const user = { id: 1, name: "Ada", role: "admin" };

const { name, role = "member" } = user;        // destructure + default
const updated = { ...user, role: "owner" };    // shallow copy + override
const { password, ...safe } = user;            // omit a key

Object.keys(user);                              // string[]
Object.entries(user);                           // [key, value][]
```

Spread is **shallow**; nested objects are shared references. `structuredClone(value)` deep-copies plain data (not functions or DOM nodes).

## Functions, `this`, closures

```js
const add = (a, b) => a + b;            // lexical this, no arguments object

const obj = {
  name: "Ada",
  greet() { return this.name; },
};
const fn = obj.greet;
fn();                    // undefined — `this` is lost
obj.greet();             // "Ada"

function createCounter(start = 0) {
  let count = start;
  return { increment: () => ++count, value: () => count };
}
```

A closure is a function plus the variables it captured. It is how modules keep private state and why effect callbacks see values from the render that created them.

## Null handling

```js
user?.profile?.avatar ?? "/default.png"   // ?? only for null/undefined
user?.profile?.avatar || "/default.png"   // || also replaces "", 0, false
settings.theme ??= "dark";                // assign if null/undefined
```

`?.` short-circuits the whole chain: `a?.b.c` throws only if `a` exists and `b` is nullish.

## Async and promises

```js
async function getTask(id, signal) {
  const res = await fetch(`/api/tasks/${id}`, { signal });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

const controller = new AbortController();
const task = await getTask(1, controller.signal);   // controller.abort() to cancel

await Promise.all([a(), b()]);          // rejects on first failure
await Promise.allSettled([a(), b()]);   // always resolves with statuses
await Promise.race([a(), timeout(3000)]); // first to settle
```

| Pattern | Use when |
|---|---|
| `Promise.all` | all must succeed; fail fast |
| `Promise.allSettled` | you need every result, including failures |
| `Promise.race` | timeout or first response wins |
| `Promise.any` | first success wins, rejections ignored |

**Event loop:** synchronous code → all microtasks (promise callbacks) → one macrotask (timer, I/O) → repeat. A resolved promise runs before `setTimeout(fn, 0)`.

## Errors and collections

```js
try {
  await saveTask(input);
} catch (error) {
  if (error instanceof ValidationError) return { ok: false, errors: error.fields };
  throw error;                      // never swallow unknown errors
}

class AppError extends Error {
  constructor(message, { cause, status = 500 } = {}) {
    super(message, { cause });
    this.name = "AppError";
    this.status = status;
  }
}

const seen = new Set([1, 2, 2]);        // {1, 2}, insertion order
const cache = new Map();                // keys of any type
Object.groupBy(tasks, (t) => (t.done ? "done" : "open"));  // ES2024
```

Always `throw new Error(...)`; throwing strings loses the stack. Use `cause` to preserve the original error.

## Common mistakes

- **`==` and implicit coercion.** `"" == 0`, `"0" == false`, `null == undefined`. Use `===`.
- **Mutating arrays in place.** `push`, `sort`, `splice`, and `reverse` change the original; React state and memoised values silently break.
- **`forEach` with an async callback.** It does not await. Use `for...of` or `Promise.all(items.map(...))`.
- **Forgetting `await`.** Unhandled rejections are easy to miss; enable lint rules for floating promises.
- **Losing `this`.** Passing `obj.method` as a callback drops the receiver; bind it or use an arrow wrapper.

## Interview one-liners

- **What is a closure?** → A function bundled with the lexical environment it captured, readable after the outer call returns.
- **Microtask vs macrotask?** → Promise callbacks are microtasks and drain before the next macrotask (timers, I/O).
- **`map` vs `forEach`?** → `map` returns a new array; `forEach` returns `undefined` and exists for side effects.
- **Shallow vs deep copy?** → Spread copies the top level only; `structuredClone` deep-copies plain data.

## Docs

- [MDN JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) · [javascript.info](https://javascript.info/)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
