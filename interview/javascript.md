# JavaScript Interview Questions

> 35 questions with concise answers, grouped by topic. Tags: **Junior** (must know), **Mid** (expected for most junior roles), **Stretch** (differentiator). Answer aloud before reading the answer — see the [study plan](study-plan.md) for the method.

JavaScript interviews reward precision, not trivia. For every answer, be ready to give one example from your own code and one edge case where the simple rule breaks.

---

## Fundamentals

### 1. What is the difference between `let`, `const`, and `var`?

**Junior.** `var` is function-scoped and hoisted as `undefined`; `let` and `const` are block-scoped and hoisted but uninitialized until their declaration (the temporal dead zone). `const` prevents reassignment, not mutation — a `const` object can still be changed. Default to `const`, use `let` when reassignment is real, and avoid `var` in new code.

### 2. What are primitive types, and how do they differ from objects?

**Junior.** The primitives are `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, and `bigint`. Primitives are immutable and copied by value; objects, arrays, and functions are references, so assigning one copies the reference, not the contents. `typeof null` is `"object"` and `typeof []` is `"object"`, so use `value === null` and `Array.isArray(value)` for those checks.

### 3. What is the difference between `==`, `===`, and `Object.is`?

**Junior.** `===` compares type and value without coercion; `==` coerces types (`"1" == 1` is `true`), with `null == undefined` as the one useful exception. `Object.is` behaves like `===` except `Object.is(NaN, NaN)` is `true` and `Object.is(0, -0)` is `false`. Use `===` by default; reach for `Object.is` only when those edge cases matter.

### 4. Which values are falsy, and how does `??` differ from `||`?

**Junior.** The falsy values are `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, and `NaN`. `||` falls back on any falsy value, so `count || 10` turns a valid `0` into `10`; `??` falls back only for `null` and `undefined`. Use `??` for defaults that must preserve `0`, `""`, or `false`.

### 5. What is the temporal dead zone?

**Mid.** `let`, `const`, and `class` declarations are hoisted to the top of their block but remain uninitialized until execution reaches the declaration. Reading or writing them before that point throws a `ReferenceError`. Even `typeof x` throws if `x` is a `let` binding in its TDZ, unlike `typeof` on a truly undeclared variable.

### 6. What is a closure, and what is it useful for?

**Junior.** A closure is a function plus the lexical environment it captured. The inner function can read and write outer variables after the outer function has returned. Closures power private state, memoization, event handlers, debouncing, and module patterns.

```js
function counter() {
  let n = 0;
  return { inc: () => ++n, value: () => n };
}

const c = counter();
c.inc();
c.value(); // 1
```

The variables are captured as bindings, not copied values — which is why a closure over a loop variable can surprise you.

### 7. Explain the event loop and the order of microtasks versus macrotasks.

**Mid.** JavaScript runs one call stack. When it empties, the engine drains the microtask queue (promise callbacks, `queueMicrotask`), then takes one macrotask (timer, I/O), then drains microtasks again. `await` resumes in a microtask, so it yields to already-queued synchronous work.

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
queueMicrotask(() => console.log("D"));
console.log("E");
// A, E, C, D, B
```

`C` runs before `D` because promise callbacks were queued first. In Node, `process.nextTick` callbacks run before promise microtasks, but the same priority over timers applies.

### 8. How is `this` determined?

**Mid.** The rules, in priority order: `new` binds `this` to the new instance; `call`/`apply`/`bind` bind it explicitly; a method call binds it to the object before the dot; otherwise it is `undefined` in modules/strict mode and the global object in sloppy mode. Arrow functions ignore all of this and capture `this` lexically.

```js
const user = {
  name: "Ada",
  greet() { return this.name; },
};
const greet = user.greet;
greet(); // TypeError in strict mode: this is undefined
```

### 9. How does prototypal inheritance work, and how do classes relate to it?

**Mid.** Every object has an internal prototype link; property lookup walks that chain until it finds the property or reaches `null`. `class` is syntax over the same mechanism: methods live on `Class.prototype`, `extends` wires the prototype chain, and `super` calls the parent. Prefer classes or composition over manual prototype surgery; `Object.create(null)` is useful for a dictionary with no inherited keys.

---

## Functions and scope

### 10. Compare function declarations, function expressions, and arrow functions.

**Junior.** Declarations are hoisted with their body, so they can be called before their definition. Expressions are evaluated where they appear and assigned to a variable. Arrow functions have lexical `this`, no `arguments`, cannot be used with `new`, and are best for short callbacks; use named declarations for top-level functions that deserve a stack trace.

### 11. What is hoisting, exactly?

**Junior.** Before execution, the engine processes declarations: `function` declarations are fully hoisted, `var` is hoisted as `undefined`, and `let`/`const`/`class` are hoisted but stay in the TDZ. Imports are also hoisted and evaluated before the module body. Hoisting explains why calling a function before its definition works but reading a `const` early throws.

### 12. How do default parameters treat `undefined` and `null`?

**Junior.** Defaults apply when an argument is `undefined`, including when it is omitted; they do not apply to `null`. `f(undefined)` uses the default, `f(null)` keeps `null`. Default expressions evaluate at call time, left to right, and can reference earlier parameters.

```js
function createTask(title, status = "open") { /* ... */ }
createTask("Write tests", null); // status is null, not "open"
```

### 13. What is the difference between rest and spread syntax?

**Junior.** Rest collects remaining values into an array or object: `function f(...args)`, `const { id, ...rest } = task`. Spread expands an iterable or object into a new one: `[...items]`, `{ ...task, title }`. Both use `...`; the position and context decide which one you are writing. Rest must be last in a parameter list or destructuring pattern.

### 14. What is a pure function, and why care?

**Junior.** A pure function returns the same output for the same input and has no observable side effects — no mutation, I/O, randomness, or reading mutable external state. Pure functions are easier to test, cache, and reason about. Push side effects to the edges of the system. `Array.prototype.sort` is a good reminder that a function can look pure but mutate its input.

### 15. What is a higher-order function?

**Junior.** A higher-order function takes a function as an argument or returns one. `map`, `filter`, `debounce`, and Express middleware are all examples. Composition builds a pipeline from small functions:

```js
const pipe = (...fns) => (value) => fns.reduce((v, fn) => fn(v), value);
```

Keep pipelines short. A ten-stage point-free composition is harder to debug than a named function with three steps.

### 16. Explain `call`, `apply`, and `bind`.

**Mid.** All three set `this` for a call. `fn.call(thisArg, a, b)` invokes immediately with individual arguments; `fn.apply(thisArg, [a, b])` invokes with an array; `fn.bind(thisArg, ...args)` returns a new function with `this` and optional leading arguments fixed. `bind` is useful when passing a method as a callback. None of them can override an arrow function's lexical `this`.

### 17. What is currying, and how does it differ from partial application?

**Mid.** Currying transforms `f(a, b, c)` into `f(a)(b)(c)`; partial application fixes some arguments and returns a function for the rest. Both support reuse and composition, but excessive currying makes application code harder to read. Use them for small utilities, not as a style imposed on every function.

```js
const multiply = (a) => (b) => a * b;
const withVat = multiply(1.2);
withVat(100); // 120
```

### 18. What is the difference between ES modules and CommonJS?

**Mid.** ESM uses static `import`/`export`, has live bindings, is strict by default, supports top-level `await`, and can be tree-shaken. CommonJS uses `require`/`module.exports`, is synchronous, and is still common in older Node packages. Node 26 supports both; new code should use ESM. `require()` of an ESM package now works for synchronous graphs, but mixing the two casually still causes interop confusion.

---

## Objects and arrays

### 19. What is the difference between a shallow copy and a deep copy?

**Junior.** Spread, `Object.assign`, and `slice` copy one level; nested objects are shared, so mutating `copy.nested.value` changes the original. For a true deep copy of plain data use `structuredClone`. JSON round-tripping is not a deep clone: it loses `undefined`, functions, `Date` identity, `Map`/`Set`, and throws on `BigInt` and cycles.

```js
const copy = structuredClone(original);
```

`structuredClone` also drops prototypes and cannot clone functions or DOM nodes. Know its limits before using it on class instances.

### 20. Does `Object.freeze` make an object deeply immutable?

**Mid.** No. `Object.freeze` prevents adding, removing, or reassigning own properties, but nested objects remain mutable. Assigning to a frozen property throws in strict mode and silently fails in sloppy mode. Freeze configuration objects if you like, but do not treat it as a deep-immutability strategy; use immutable update patterns instead.

### 21. Compare `map`, `forEach`, and `reduce`.

**Junior.** `map` returns a new array of the same length; `forEach` is for side effects and returns `undefined`; `reduce` folds the array into any value, including an object or another array. Use `map` for transforms, `filter` for selection, and `reduce` for grouping or totals. If a `reduce` needs a paragraph of comments, a small `for` loop is clearer.

```js
const byStatus = tasks.reduce((acc, task) => {
  (acc[task.status] ??= []).push(task);
  return acc;
}, {});
```

### 22. Why does `sort()` produce surprising results, and what does it mutate?

**Junior.** `sort` mutates the array in place and, by default, compares elements as strings. `[10, 9, 1].sort()` returns `[1, 10, 9]`. Pass a numeric comparator `(a, b) => a - b`; copy first (`[...items].sort(...)`) if the original order matters. A comparator must be consistent, or the resulting order is implementation-defined.

### 23. When would you use `find`, `some`, or `every` instead of `filter`?

**Junior.** `find` returns the first match or `undefined`; `some` and `every` return booleans and short-circuit. Use `some` instead of `filter(...).length > 0` — it stops at the first match and allocates nothing. Use `filter` only when you actually need all matching items.

### 24. When should you use a `Map` instead of a plain object?

**Mid.** Objects are for records with string or symbol keys and for JSON; `Map` accepts any key type, preserves insertion order, exposes `size`, and avoids collisions with inherited properties such as `toString`. Use `Map` for caches, counters keyed by objects, and workloads with frequent add/delete. Use `WeakMap` for private metadata or caches that should not keep keys alive.

### 25. Explain object and array destructuring, including defaults and renaming.

**Junior.** Patterns extract values with optional renaming, defaults, and nesting:

```js
const { id, title: name = "Untitled", tags = [] } = task;
const [first, ...rest] = items;
```

Defaults apply only when the value is `undefined`. Destructuring `null` or `undefined` throws, so guard at boundaries (`const { title } = task ?? {}`) or use optional chaining. Parameter destructuring is common in React props and Express handlers.

---

## Async JavaScript

### 26. What problem do promises solve, and how does `async/await` relate to them?

**Junior.** A promise represents a future value with `then`/`catch`/`finally`, replacing nested callbacks and giving errors a single propagation path. An `async` function always returns a promise; `await` pauses that function until the promise settles, without blocking the thread. `async/await` is syntax over promises, not a replacement for understanding them.

### 27. Compare `Promise.all`, `allSettled`, `race`, and `any`.

**Mid.** `Promise.all` resolves when all fulfill and rejects on the first rejection. `allSettled` waits for all and returns `{ status, value | reason }` for each. `race` settles with the first promise to settle, success or failure. `any` fulfills with the first success and rejects with an `AggregateError` only if all fail. Pick based on whether partial failure is acceptable.

```js
const results = await Promise.allSettled(urls.map((url) => fetch(url)));
```

`Promise.all` is not cancellation: the other promises keep running after the first rejection. Use `AbortController` if you need to stop them.

### 28. How do you handle errors in async code?

**Junior.** Wrap `await` in `try/catch`; it catches rejections and thrown errors. `fetch` only rejects on network failure, so check `response.ok` and throw for 4xx/5xx. Always handle or propagate a promise: an unhandled rejection can crash Node or disappear silently in the browser. Use `finally` for cleanup such as clearing a loading flag.

### 29. Why is awaiting in a loop often a performance bug?

**Mid.** Sequential `await` makes each independent operation wait for the previous one. If the calls are independent, start them together with `Promise.all`:

```js
// Slow: total latency is the sum of both calls
const user = await getUser(id);
const posts = await getPosts(id);

// Better: total latency is roughly the slower call
const [user, posts] = await Promise.all([getUser(id), getPosts(id)]);
```

Do not `Promise.all` thousands of items without a concurrency limit; batch the work or use a small worker pool. Dependent calls still require sequencing.

### 30. What does an `async` function return, and when does code after `await` run?

**Mid.** An `async` function always returns a promise; returning a value resolves it, and returning a promise adopts that promise. Code after `await` runs as a microtask, so it yields to pending synchronous work even when awaiting a non-promise. This scheduling detail explains many "why did this log last?" questions.

### 31. How do you cancel async work?

**Mid.** Use an `AbortController`: pass its `signal` to `fetch` or your own operation, and call `abort()` on timeout, unmount, or when a newer request supersedes an older one. Handle the abort separately from real failures so you do not show an error for an intentional cancellation. `AbortSignal.timeout(5000)` is a concise timeout signal.

```js
const controller = new AbortController();
const response = await fetch(url, { signal: controller.signal });
// elsewhere, when the component unmounts:
controller.abort();
```

---

## Browser

### 32. Explain event capture, bubbling, and delegation.

**Junior.** An event travels from `window` down to the target (capture), then back up (bubble). Add one listener on a container and use `event.target.closest(selector)` to handle many children; this uses less memory and keeps working for dynamically added elements. Some events, such as `focus` and `blur`, do not bubble; use `focusin`/`focusout` or a capture listener.

### 33. Compare `localStorage`, `sessionStorage`, cookies, and IndexedDB.

**Junior.** `localStorage` is synchronous, roughly 5–10 MB per origin, and persists until cleared; `sessionStorage` is scoped to one tab. Cookies are small, sent with matching requests, and can be `HttpOnly`, `Secure`, and `SameSite`; IndexedDB is asynchronous and suited to large structured data. Never store access tokens in `localStorage` — any XSS can read them — and prefer an `HttpOnly` session cookie.

### 34. What are the common `fetch` and CORS mistakes?

**Junior.** `fetch` resolves for HTTP 404/500, so check `response.ok` before parsing. CORS is enforced by the browser: the server must return a matching `Access-Control-Allow-Origin`, and non-simple requests trigger an `OPTIONS` preflight. `credentials: "include"` requires an exact origin, not `*`. CORS is not authentication — curl and servers ignore it.

### 35. Implement debounce and explain how it differs from throttle.

**Mid.** Debounce runs a function after calls have stopped for a given wait (search input). Throttle runs it at most once per interval (scroll, resize). Return a `cancel` function so callers can clean up on unmount.

```js
function debounce(fn, wait = 300) {
  let timer;
  const debounced = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}
```

A leading-edge option fires on the first call; trailing-edge fires after silence. Say which behavior you need before writing the utility.

---

## Common mistakes in interviews

- Explaining `var` versus `let` only as "scope" and missing hoisting and the TDZ.
- Claiming `==` is always wrong instead of explaining coercion and the `null == undefined` exception.
- Saying closures copy variables. They capture bindings.
- Event loop answers that ignore microtasks or claim `setTimeout(fn, 0)` runs immediately.
- Losing `this` when passing a method as a callback, then blaming the language.
- Forgetting that `sort()` mutates and sorts lexicographically by default.
- Confusing `Promise.all` with `allSettled`, or forgetting `response.ok`.
- Recommending `localStorage` for JWTs without mentioning XSS.
- Using a JSON round-trip as a deep clone and losing `Date`, `Map`, and `undefined`.
- Giving a three-minute answer to a one-minute question. Lead with the rule, then the nuance.
- Quoting a blog definition without a single example from your own code.

---

**Back to:** [Interview prep](README.md) · [Cheatsheets](../cheatsheets/README.md) · [Curriculum](../CURRICULUM.md)
