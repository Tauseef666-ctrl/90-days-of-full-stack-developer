# React Interview Questions

> 30 questions with concise answers, targeting React 19.3, the React Compiler, and Next.js 16.5 App Router. Tags: **Junior**, **Mid**, **Stretch**. If an interviewer asks about an older React version, answer the concept first and note the version difference.

React interviews are mostly about reasoning: state placement, data flow, effects, rendering, and the server/client boundary. Memorized hook names will not carry you through a follow-up question.

---

## Rendering and JSX

### 1. What happens when you call `setState`?

**Junior.** React schedules an update, renders the component to produce a new element tree, reconciles it with the previous tree, and commits the necessary DOM changes. State updates inside the same event are batched into one render. A render is not the same thing as a DOM mutation: React may render and find nothing to change.

### 2. What is JSX, really?

**Junior.** JSX is syntax sugar for function calls that produce plain objects describing the UI, using the automatic JSX runtime in modern React. It is not HTML: use `className`, `htmlFor`, camelCase event props, and curly braces for JavaScript expressions. A component must return one root element or a fragment.

### 3. Why are keys required in lists, and why are index keys risky?

**Junior.** Keys tell React which item is which across renders, so it can preserve component state and reuse DOM nodes correctly. Use a stable, unique ID from the data. Array indexes break when items reorder, insert, or delete: React may attach the wrong state or input value to the wrong row. Keys are not passed to the component as props.

### 4. Compare controlled and uncontrolled inputs.

**Junior.** A controlled input takes its value from React state and updates through `onChange`, which makes validation and conditional UI straightforward. An uncontrolled input keeps its own DOM state and is read with a ref or `FormData` on submit, which is simpler for large forms and works before hydration. React 19 form Actions handle `FormData` well, so uncontrolled inputs are a legitimate choice.

### 5. What are common conditional rendering traps?

**Junior.** `{count && <Badge />}` renders `0` when `count` is zero, because `0` is a valid React child. Use `count > 0 && ...` or a ternary. `null`, `undefined`, and booleans render nothing, while empty strings and `NaN` do render. Pass an event handler reference (`onClick={handle}`), not a call (`onClick={handle()}`), unless you intend to invoke it during render.

### 6. What does component purity mean, and why does StrictMode double-invoke?

**Mid.** A component must return the same JSX for the same props and state: no mutating props or state, no side effects during render, no reading mutable values that change between calls. StrictMode double-invokes render and mounts/unmounts effects once in development to expose impure code. It does not do this in production. If double-invocation breaks the component, fix the impurity rather than removing StrictMode.

### 7. What do error boundaries catch?

**Mid.** An error boundary is a class component implementing `getDerivedStateFromError` or `componentDidCatch` that renders a fallback instead of unmounting the whole tree. It catches errors during render, lifecycle methods, and constructors of its children. It does not catch errors in event handlers, async callbacks, server-side rendering, or the boundary itself; React 19's root options (`onUncaughtError`, `onCaughtError`) help report those.

---

## State and effects

### 8. How does state batching work, and when do you need an updater function?

**Junior.** React batches updates within the same event handler, and since React 18 also in promises, timers, and native event handlers. Multiple `setCount` calls therefore produce one render. When the next state depends on the previous state, use the updater form: `setCount((c) => c + 1)`. Reading `count` three times and calling `setCount(count + 1)` only adds one.

### 9. Why do I see a stale value inside an event handler or effect?

**Mid.** Each render captures a snapshot of state and props. Handlers and effects close over the values from the render that created them; an update schedules a new render but does not mutate the variables the old closure sees. Use an updater function for state transitions, move the logic into the event, or use a ref when you genuinely need the latest value. This is a closure issue, not a React bug.

### 10. When should state be lifted, and when is context the right tool?

**Mid.** Lift state to the closest common ancestor when two siblings must agree, then pass props down. Context avoids prop drilling for genuinely app-wide concerns such as theme, session, or locale. It is not a state manager: every consumer re-renders when the context value changes by reference. Keep context values stable and split contexts by concern.

### 11. What is `useEffect` for, and how do dependencies and cleanup work?

**Junior.** `useEffect` synchronizes a component with an external system after the commit, usually after the browser paints: subscriptions, timers, DOM APIs, analytics. The dependency array controls when the effect re-runs; return a cleanup function that undoes the effect. An empty array runs the effect after mount and cleans up on unmount. In StrictMode development, mount effects run twice to verify cleanup.

### 12. When is `useEffect` the wrong tool?

**Mid.** It is the wrong tool for derived state, transforming props for render, handling a user event, or syncing two pieces of state. Those belong in render or the event handler; putting them in effects causes extra renders and can create loops. It is also a poor default for data fetching in Next.js: fetch in Server Components or use a cache such as TanStack Query. It is the right tool for external systems, subscriptions, and imperative DOM work that must happen after commit — "avoid effects" does not mean "never use effects."

### 13. How do you handle object or function dependencies without lying to the linter?

**Mid.** Objects and functions recreated on every render make an effect re-run every render. Move the value inside the effect, depend on primitives, or stabilize the identity with `useMemo`/`useCallback` when the identity is semantically required. Do not omit a dependency to silence the lint rule; that produces stale values. React 19.2+ provides `useEffectEvent` for non-reactive logic that needs the latest props or state without being a dependency.

### 14. What is the difference between `useLayoutEffect` and `useEffect`?

**Mid.** `useLayoutEffect` runs synchronously after DOM mutations and before the browser paints; use it to measure layout or prevent a visible flicker. `useEffect` runs after paint and is right for most side effects. `useLayoutEffect` warns during server rendering because there is no DOM, so prefer `useEffect` unless measurement requires otherwise.

---

## Hooks

### 15. What are the Rules of Hooks, and why does order matter?

**Junior.** Call hooks at the top level of a component or custom hook, never inside conditions, loops, or nested functions. React associates hook state with call order, so a conditional hook corrupts the mapping between calls and state. Custom hooks must start with `use` so the linter can enforce the rules. The rule is about call order, not about where the function is defined.

### 16. Compare `useRef` and `useState`, and explain refs in React 19.

**Junior.** A ref holds a mutable value across renders without causing a re-render; state changes trigger rendering. Use refs for DOM nodes, timer IDs, and previous values. Do not read or write refs during render except for lazy initialization. In React 19, `ref` is a regular prop on function components, so `forwardRef` is no longer required for new code.

### 17. When would you choose `useReducer` over `useState`?

**Mid.** `useReducer` fits state with several related fields and transitions best expressed as actions, such as `dispatch({ type: "task/added", task })`. It centralizes update logic and is easier to test in isolation. `useState` is simpler for one independent value. The reducer must be pure: return new state, do not mutate the previous state.

### 18. Are `useMemo` and `useCallback` still needed with React Compiler?

**Mid.** The compiler inserts memoization automatically when it can prove the code is pure, so manual memoization is usually an optimization escape hatch rather than a default. Keep `useMemo` for a measured expensive computation, or when a stable identity is semantically required by an external library or effect. `useCallback` is rarely needed for props passed to compiler-optimized components. Do not wrap everything "just in case"; that adds noise and can hide dependencies.

### 19. What is a custom hook, and what does it not do?

**Junior.** A custom hook is a function starting with `use` that composes built-in hooks to reuse stateful logic. It shares logic, not state: each call gets its own state. Return a small, named API such as `{ data, error, isLoading }`, and keep the effect inside the hook rather than leaking it into every component.

### 20. How does context affect re-renders, and how does `use()` change context reads?

**Mid.** Every component that reads a context with `useContext` re-renders when the provider value changes by `Object.is`. Mutating a field inside the value object does not notify consumers; creating a new object every render notifies all of them. Split contexts, memoize the value, or use an external store with selectors for high-frequency updates. React 19's `use(Context)` reads context and, unlike hooks, may be called conditionally.

### 21. Compare `useTransition` and `useDeferredValue`.

**Mid.** `useTransition` marks a state update as non-urgent and gives you `isPending`; use it when you control the update, such as switching tabs or filtering a large list. `useDeferredValue` defers a value you already have, which helps when an expensive child receives a prop from a parent you do not control. Both keep urgent input responsive; neither makes the work free.

---

## Performance

### 22. Explain React's re-render model.

**Junior.** When a component renders, its children render too unless they are memoized or the reconciler can skip them. A state update re-renders the component that owns the state and its subtree, not the entire app. Moving state down and passing `children` as a prop limits the blast radius. Re-renders are cheap until measurement says otherwise.

### 23. When does `React.memo` help, and when does it not?

**Mid.** `React.memo` skips a re-render when props are shallow-equal, but it fails if every render passes new objects or functions, and the comparison itself costs time. With React Compiler, most of this is automatic. Keep `memo` for expensive pure components with stable props or at library boundaries. Do not memo every component by reflex.

### 24. How do you code-split a React application?

**Mid.** `React.lazy` plus `Suspense` loads a component in a separate chunk on demand. In Next.js, `next/dynamic` does the same with control over server rendering. Split routes and heavy widgets such as charts, editors, or modals; do not split every small component. Route-level splitting is usually the largest win, and a meaningful loading fallback matters.

### 25. When do you need list virtualization?

**Stretch.** Virtualization renders only the visible window of a long list, reducing DOM nodes, memory, and layout cost. Libraries such as TanStack Virtual or react-window require stable keys and either fixed or measured item sizes. It complicates accessibility, find-in-page, and variable heights. Use it for hundreds or thousands of rows, not a 20-item list.

### 26. How do you find out why a React app is slow?

**Mid.** Use the React DevTools Profiler to record an interaction, find components that render often or take long, and inspect why they rendered. Check network and bundle size as well; a fast render can hide a slow API or a huge client bundle. Optimize the measured bottleneck — state placement, expensive render, large list, or bundle — rather than guessing.

---

## React 19 and Server Components

### 27. What is a Server Component, and how is it different from SSR?

**Mid.** A Server Component renders only on the server, can be `async`, can read the database or filesystem directly, and sends a serialized RSC payload instead of shipping its code to the browser. It has no state, effects, or browser APIs. SSR is the initial HTML render of any tree, including Client Components, which then hydrate. Server Components can render Client Components; a Client Component cannot import a Server Component, though a Server parent can pass one as `children`.

### 28. What is a Server Action, and how does `useActionState` fit in?

**Mid.** A Server Action is an async function marked `"use server"` that a Client Component can invoke through a form or transition; Next.js handles the request and revalidation. `useActionState(action, initialState)` returns `[state, formAction, isPending]`, where `action(prevState, formData)` returns the next state. Validate and authorize inside the action — it is a public endpoint — and return field errors for expected validation failures instead of throwing. Forms can also work before hydration, which is progressive enhancement.

### 29. What does `use()` do?

**Mid.** `use(promise)` suspends the component until the promise resolves, so it must be read inside a `Suspense` boundary; `use(Context)` reads context and can be called conditionally. The promise should be stable — created by a Server Component or a cache — not recreated on every render. Use it for streaming server data and conditional context reads, not as a general replacement for a data-fetching library.

### 30. What does React Compiler do, and what does it require?

**Mid.** React Compiler is a build-time optimizer that analyzes components and hooks and inserts memoization for values and functions, reducing manual `useMemo`, `useCallback`, and `memo`. It relies on the Rules of React: pure render, no mutation of props or state, hooks at the top level. It bails out on code it cannot prove safe. It improves performance, not correctness; fix impure code instead of expecting the compiler to hide it.

---

## Common mistakes in interviews

- Saying "`useEffect` runs after render" without distinguishing render, commit, and paint.
- Using effects for derived state or event-specific logic, then defending it as "React style."
- Omitting dependencies or disabling the lint rule to make an effect stop looping.
- Using array indexes as keys for reorderable or editable lists.
- Mutating state arrays or objects in place and wondering why the UI did not update.
- Claiming `useMemo` is always necessary, or always unnecessary because of the compiler.
- Confusing Server Components with SSR, or putting `"use client"` at the application root.
- Passing functions or class instances from Server Components to Client Components.
- Treating context as a state manager or claiming it prevents all re-renders.
- Forgetting that Server Actions are public endpoints that need validation and authorization.
- Ignoring loading, error, and empty states in the UI.
- Hydration mismatches caused by `Date.now()`, `Math.random()`, or locale formatting during the first render.

---

**Back to:** [Interview prep](README.md) · [Cheatsheets](../cheatsheets/README.md) · [Curriculum](../CURRICULUM.md)
