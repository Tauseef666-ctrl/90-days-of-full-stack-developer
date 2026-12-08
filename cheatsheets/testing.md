# Testing Cheatsheet

Unit, integration, and browser tests with Vitest 5, Testing Library, MSW, and Playwright 1.65.

## What to test where

| Level | Tool | Test this |
|---|---|---|
| Unit | Vitest | pure functions, schemas, reducers, formatters |
| Component | Vitest + Testing Library | user-visible behaviour of one component |
| Integration / API | Vitest + Supertest + test DB | routes, auth, constraints, error mapping |
| E2E | Playwright | signup → create → edit → delete, payments |

Many unit tests, a solid integration layer, a few critical journeys. Do not E2E-test everything.

## Vitest 5 setup

```ts
// vitest.config.ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",              // "node" for API tests
    setupFiles: ["./vitest.setup.ts"],
    coverage: { provider: "v8", reporter: ["text", "html"] },
  },
});
```

```ts
// vitest.setup.ts
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
afterEach(cleanup);
```

```ts
describe("calculateTotal", () => {
  it("sums line items", () => {
    expect(calculateTotal([{ price: 10, qty: 2 }])).toBe(20);
  });
});
```

## Mocking

```ts
const sendEmail = vi.fn().mockResolvedValue({ id: "1" });
vi.spyOn(crypto, "randomUUID").mockReturnValue("00000000-0000-4000-8000-000000000000");
vi.mock("@/lib/prisma", () => ({ prisma: { task: { findMany: vi.fn() } } }));

vi.useFakeTimers();
vi.advanceTimersByTime(1000);
vi.useRealTimers();
```

`vi.clearAllMocks()` resets calls; `vi.resetAllMocks()` resets calls and implementations. Hoisted `vi.mock` factories cannot reference outer variables — define them inside the factory.

## Testing Library queries

`getByRole` → `getByLabelText` → `getByText` → `getByTestId` (last resort). `getBy*` throws if missing; `queryBy*` returns `null` for absence; `findBy*` waits asynchronously. Prefer `findBy` over `waitFor` + `getBy`.

```tsx
it("creates a task", async () => {
  const onCreate = vi.fn();
  const user = userEvent.setup();

  render(<TaskForm onCreate={onCreate} />);
  await user.type(screen.getByLabelText(/title/i), "Ship the release");
  await user.click(screen.getByRole("button", { name: /create/i }));

  expect(onCreate).toHaveBeenCalledWith({ title: "Ship the release" });
});
```

Test behaviour, not implementation: no assertions on state variables, internal method calls, class names, or component names.

## Network mocking with MSW 3

```ts
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";

export const server = setupServer(
  http.get("/api/tasks", () => HttpResponse.json([{ id: "1", title: "Ship" }])),
  http.post("/api/tasks", async ({ request }) =>
    HttpResponse.json({ id: "2", ...(await request.json() as object) }, { status: 201 })),
);

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

Override per test with `server.use(http.get("/api/tasks", () => HttpResponse.json([], { status: 500 })))`. MSW intercepts `fetch` at the network layer, so component code stays unchanged.

## API and E2E tests

```ts
import request from "supertest";
import { app } from "../src/app.js";

it("returns 422 for an empty title", async () => {
  const res = await request(app).post("/api/tasks").send({ title: "" });
  expect(res.status).toBe(422);
});
```

Use a real test database; wrap each test in a transaction and roll back, or truncate in `beforeEach`. Seed only what the test needs.

```ts
// e2e/tasks.spec.ts — config: testDir, baseURL, webServer, trace: "on-first-retry"
import { test, expect } from "@playwright/test";

test("a user can create a task", async ({ page }) => {
  await page.goto("/tasks");
  await page.getByLabel("Title").fill("Ship the release");
  await page.getByRole("button", { name: "Create task" }).click();

  const row = page.getByRole("listitem").filter({ hasText: "Ship the release" });
  await expect(row).toBeVisible();
});
```

Locators are lazy and auto-wait: no `waitForTimeout`. `expect(locator)` retries; `expect(await locator.textContent())` does not. Authenticate once in a setup project and reuse `storageState`. Debug with `--ui` or `show-trace`.

## CI

```yaml
- run: pnpm typecheck
- run: pnpm lint
- run: pnpm vitest run --coverage
- run: pnpm exec playwright test
```

Coverage finds untested code; it does not prove correctness. Cover the paths that lose money or data, not every line.

## Common mistakes

- **Testing implementation.** Asserting on state or internal calls makes refactors break tests without catching bugs.
- **`getByTestId` first.** It hides accessibility problems; role queries double as a11y checks.
- **Forgetting `await`.** `findBy*` and `userEvent` are async; missing awaits produce false passes and act warnings.
- **Snapshot overuse.** Large snapshots get approved without review and fail on whitespace.
- **Shared mutable state.** Tests that pass alone but fail together share a row, a module cache, or an unreset mock.
- **Hand-mocking `fetch`.** It drifts from the contract. Use MSW and test the real request/response shape.

## Interview one-liners

- **Unit vs integration vs E2E?** → Unit tests one piece in isolation; integration tests several real pieces; E2E drives the system through the UI.
- **Mock vs stub vs spy?** → A stub returns canned data, a spy records calls, a mock is pre-programmed with expectations.
- **Why query by role?** → It mirrors how users and assistive tech find elements, so tests survive refactors and catch a11y regressions.
- **What makes a test flaky?** → Time, randomness, shared state, real network, animations, fixed sleeps. Remove the source, not add retries.
- **Does high coverage mean good tests?** → No. Coverage measures executed lines, not assertions or edge cases.

## Docs

- [vitest.dev](https://vitest.dev/) · [testing-library.com](https://testing-library.com/) · [playwright.dev](https://playwright.dev/) · [mswjs.io](https://mswjs.io/)

**Back to:** [Cheatsheets](README.md) · [Curriculum](../CURRICULUM.md) · [Day 1](../days/day-01.md)
