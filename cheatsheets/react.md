# React Cheatsheet

Components, state, effects, and the React 19 APIs you use to build interactive UI.

## Components and props

```tsx
type Task = { id: string; title: string; done: boolean };

function TaskItem({ task, onToggle }: { task: Task; onToggle: (id: string) => void }) {
  return (
    <li>
      <label>
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} />
        {task.title}
      </label>
    </li>
  );
}
```

Props are read-only. Components must be pure: same props and state → same output, no side effects during render. Derive values during render instead of storing them.

## State

```tsx
const [count, setCount] = useState(0);
const [tasks, setTasks] = useState<Task[]>([]);

setCount((c) => c + 1);                                   // functional update
setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
```

| Rule | Why |
|---|---|
| Treat state as immutable | React compares references to decide what re-rendered |
| Functional updates when the next value depends on the previous | Avoids stale reads in batched updates |
| Keep state minimal | Derive what you can; duplicated state drifts |
| Lift to the closest common parent | Siblings need one source of truth |

## Rendering

```tsx
{isLoading && <Spinner />}
{error ? <ErrorMessage error={error} /> : <TaskList tasks={tasks} />}

<ul>{tasks.map((task) => <TaskItem key={task.id} task={task} onToggle={toggle} />)}</ul>
```

Keys must be stable and unique among siblings. Index keys break when items are inserted, removed, or sorted, because React reuses state by key.

## Hooks

| Hook | Purpose |
|---|---|
| `useState` | local state |
| `useReducer` | complex state transitions in one function |
| `useEffect` | synchronise with systems **outside** React |
| `useRef` | mutable value that does not render; DOM refs |
| `useMemo` / `useCallback` | memoise values / functions — deliberate escape hatches |
| `use(Context)` | read context |
| `useOptimistic` | show the expected result while an action runs |
| `useActionState` | form action state + pending flag |

**Rules of Hooks:** call hooks at the top level of a component or custom hook — never inside conditions, loops, or nested functions. Enable `eslint-plugin-react-hooks`.

## Effects

```tsx
useEffect(() => {
  const controller = new AbortController();

  fetch(`/api/tasks/${id}`, { signal: controller.signal })
    .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
    .then(setTask)
    .catch((err) => { if (err.name !== "AbortError") setError(err); });

  return () => controller.abort();     // cleanup before the next effect and on unmount
}, [id]);
```

Use an effect only to synchronise with something external. Do **not** use one to compute derived state, react to a click (do it in the handler), or reset state when a prop changes (use a `key`). Strict Mode runs effects twice in development to expose missing cleanup.

## Actions and forms (React 19)

```tsx
type State = { error: string | null };

async function createTask(_prev: State, formData: FormData): Promise<State> {
  const title = String(formData.get("title") ?? "");
  if (!title.trim()) return { error: "Title is required" };
  await api.createTask({ title });
  return { error: null };
}

function NewTask() {
  const [state, formAction, isPending] = useActionState(createTask, { error: null });

  return (
    <form action={formAction}>
      <input name="title" required aria-describedby="title-error" />
      <button type="submit" disabled={isPending}>{isPending ? "Saving…" : "Create task"}</button>
      {state.error && <p id="title-error" role="alert">{state.error}</p>}
    </form>
  );
}
```

`<form action={fn}>` works in client components and with Server Actions in Next.js. `useFormStatus()` (from `react-dom`) reads pending state in a child of the form. `useOptimistic(state, reducer)` shows the expected UI before the server confirms.

## Context and refs

```tsx
const ThemeContext = createContext<"light" | "dark">("light");

function App() {
  return <ThemeContext value="dark"><Toolbar /></ThemeContext>;  // React 19 provider
}
function Toolbar() {
  const theme = use(ThemeContext);
  return <nav data-theme={theme} />;
}

function SearchInput({ ref }: { ref?: React.Ref<HTMLInputElement> }) {
  return <input ref={ref} type="search" />;   // React 19: ref is a normal prop
}
```

Context is for low-frequency, app-wide values (theme, session, locale). Every consumer re-renders when the value changes, so split contexts by concern. Use refs for timers, DOM nodes, and previous values — never read or write `ref.current` during render.

## Performance

- **React Compiler** (if enabled) memoises automatically. Write ordinary code and follow the Rules of React; keep `useMemo`/`useCallback` only where identity matters.
- Measure first in React DevTools Profiler, then fix the cause: move state down, pass `children`, split context, virtualise long lists.

## Common mistakes

- **Derived state in `useEffect`.** It causes an extra render and can loop. Compute during render.
- **Mutating state.** `tasks.push(...)` or `task.done = true` changes the object React compares; always create a new one.
- **Index as key.** Reordering or deleting rows reuses the wrong state. Use a stable `id`.
- **Missing or lying effect dependencies.** The lint rule is right; hiding a dependency with a ref usually creates a stale-closure bug.
- **Fetching in `useEffect` when a Server Component could fetch.** In Next.js, fetch on the server and pass data down.
- **Context for everything.** High-frequency values re-render the whole tree. Use props or a store.
- **Conditional hooks.** Early returns before a hook change hook order and crash.

## Interview one-liners

- **Props vs state?** → Props come from the parent and are read-only; state is owned by the component and changing it schedules a re-render.
- **Why are keys required?** → They let the reconciler match elements across renders, preserving state and DOM nodes correctly.
- **When do you need `useEffect`?** → Only to synchronise with external systems: subscriptions, timers, DOM APIs, network.
- **Controlled vs uncontrolled input?** → Controlled reads value from state on every change; uncontrolled lets the DOM hold it and reads via ref or `FormData`.
- **What is reconciliation?** → React's diffing of the new element tree against the previous one to compute minimal DOM updates.
- **What does `useActionState` return?** → `[state, formAction, isPending]` for a form action receiving previous state and `FormData`.

## Docs

- [react.dev](https://react.dev/) · [React 19 blog](https://react.dev/blog)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
