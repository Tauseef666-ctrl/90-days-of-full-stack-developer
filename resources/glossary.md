# 📖 Glossary

> **80+ terms every full-stack developer should be able to explain in one sentence.** If you cannot, that is your study list for the week.

## How to use this page

- After each week, find the terms from that week and explain them out loud without looking.
- If you can define a term but cannot give an example from your own code, you do not know it yet.
- Terms are grouped alphabetically. Each definition is deliberately short.

---

## A

| Term | Meaning |
|---|---|
| **Abstraction** | Hiding implementation details behind a simpler interface so callers can use it without knowing how it works. |
| **Accessibility (a11y)** | Designing and building so people with disabilities can use the product: semantics, keyboard, contrast, screen readers. |
| **ACID** | The four guarantees of a reliable transaction: Atomicity, Consistency, Isolation, Durability. |
| **API** | A contract that lets one piece of software ask another for data or behavior. |
| **Array** | An ordered, index-based collection; in JavaScript it is a mutable object with methods like `map`, `filter`, and `reduce`. |
| **Async/await** | Syntax for writing asynchronous code that reads like synchronous code, built on promises. |
| **Authentication** | Proving **who** a user is (login). |
| **Authorization** | Deciding **what** an authenticated user may do (permissions, roles). |

## B

| Term | Meaning |
|---|---|
| **Barrel file** | An `index.ts` that re-exports many modules to shorten imports; convenient, but can hurt tree-shaking and create cycles. |
| **Bundler** | A tool that resolves and combines source files into browser-ready assets (Vite, Turbopack, webpack). |
| **Bcrypt / Argon2** | Password hashing algorithms designed to be slow; never store plain-text passwords. |

## C

| Term | Meaning |
|---|---|
| **Cache** | A copy of data stored closer to the consumer to avoid recomputing or refetching it. |
| **CDN** | A geographically distributed network of servers that serves static assets and sometimes dynamic responses close to users. |
| **CI/CD** | Continuous Integration (automated checks on every change) and Continuous Delivery/Deployment (automated release). |
| **Closure** | A function that remembers the variables from the scope in which it was created, even after that scope has returned. |
| **CORS** | A browser security mechanism that controls which origins may read responses from a cross-origin server. |
| **CSRF** | Cross-Site Request Forgery: tricking a logged-in user's browser into sending an unwanted authenticated request. |
| **CSR / SSR / SSG / ISR** | Client-Side Rendering, Server-Side Rendering, Static Site Generation, Incremental Static Regeneration. |
| **CSS cascade** | The algorithm that decides which declaration wins: origin, importance, specificity, and source order. |
| **CSS specificity** | The weight of a selector (inline > id > class/attribute/pseudo-class > element); it decides ties in the cascade. |

## D

| Term | Meaning |
|---|---|
| **Database index** | A data structure (usually a B-tree) that speeds up reads at the cost of extra storage and slower writes. |
| **Debounce / throttle** | Debounce waits until input stops; throttle limits how often a function runs. Both reduce work from rapid events. |
| **Dependency injection** | Passing dependencies into a function or component instead of creating them inside, which makes testing and swapping easier. |
| **Destructuring** | Extracting values from arrays or objects into variables in one expression. |
| **Docker** | A tool for packaging an application and its dependencies into a portable container image. |
| **DOM** | The browser's tree representation of an HTML document, which JavaScript can read and modify. |
| **DTO** | Data Transfer Object: an explicit shape for data crossing a boundary, such as an API request or response. |

## E

| Term | Meaning |
|---|---|
| **E2E test** | An end-to-end test that drives the real application through a browser, usually with Playwright. |
| **Edge runtime** | A constrained JavaScript runtime close to users, with limited Node APIs and fast cold starts. |
| **Environment variable** | Configuration supplied by the runtime (`.env`, CI secrets) rather than hard-coded in source. |
| **Event loop** | The mechanism that lets JavaScript run non-blocking async work on a single thread by scheduling callbacks. |
| **Eventual consistency** | A distributed-system guarantee that replicas will converge, but not necessarily immediately. |
| **Express** | A minimal Node.js HTTP framework built around middleware and routing. |

## F

| Term | Meaning |
|---|---|
| **Fetch** | The browser/Node API for making HTTP requests; returns a promise for a `Response`. |
| **Foreign key** | A database column that references a primary key in another table, enforcing referential integrity. |
| **Full stack** | The ability to build and reason about both the client and the server, including the data layer. |

## G–H

| Term | Meaning |
|---|---|
| **Git** | A distributed version control system that records snapshots of your project history. |
| **GraphQL** | A query language and runtime where the client asks for exactly the fields it needs from a single endpoint. |
| **Hoisting** | JavaScript's behavior of moving declarations to the top of their scope; `var` is initialized as `undefined`, `let`/`const` are in the temporal dead zone. |
| **HTTP** | The request/response protocol of the web: methods, status codes, headers, and bodies. |
| **Hydration** | The client-side process of attaching React event handlers and state to server-rendered HTML. |

## I–J

| Term | Meaning |
|---|---|
| **Idempotency** | An operation that produces the same result whether it is performed once or many times (e.g. `PUT`, a payment idempotency key). |
| **Immutability** | Updating by creating a new value instead of mutating the old one; essential for predictable React state. |
| **JWT** | JSON Web Token: a signed, self-contained token carrying claims; stateless, but hard to revoke. |

## L–M

| Term | Meaning |
|---|---|
| **Latency / throughput** | How long one request takes vs. how many requests the system can handle per unit of time. |
| **LCP** | Largest Contentful Paint: a Core Web Vital measuring when the main content is visibly rendered. |
| **Lint** | Static analysis that flags suspicious patterns and style violations (ESLint, Biome). |
| **Middleware** | A function that runs between the request and the handler, used for logging, auth, parsing, and errors. |
| **Migration** | A versioned, repeatable change to a database schema. |
| **Monorepo** | One repository containing multiple packages or apps, often managed with pnpm workspaces or Turborepo. |
| **MVC** | Model–View–Controller: a separation of data, presentation, and request handling. |

## N–O

| Term | Meaning |
|---|---|
| **N+1 query** | Loading a list and then issuing one query per item; the classic performance bug ORMs make easy. |
| **Normalization** | Organizing relational data to reduce duplication and update anomalies. |
| **ORM** | Object-Relational Mapper: maps database rows to objects and generates SQL (Prisma, Drizzle). |
| **Optimistic UI** | Updating the interface immediately, assuming success, and rolling back if the server fails. |

## P

| Term | Meaning |
|---|---|
| **Pagination** | Returning data in pages (`limit`/`offset` or cursors) instead of all at once. |
| **Polyfill** | Code that implements a newer platform feature in older environments. |
| **Prisma** | A TypeScript ORM with a schema file, generated client, migrations, and Studio. |
| **Promise** | An object representing the eventual result of an asynchronous operation: pending, fulfilled, or rejected. |
| **Props / state** | Props are inputs passed into a component; state is data a component owns and can change over time. |

## Q–R

| Term | Meaning |
|---|---|
| **Query string** | The `?key=value` part of a URL, used for filtering, search, and pagination. |
| **Race condition** | A bug where the result depends on unpredictable timing, such as two requests finishing out of order. |
| **Rate limiting** | Restricting how many requests a client may make in a time window, to prevent abuse and overload. |
| **React Server Components (RSC)** | React components that render only on the server and send a serialized UI payload, with no client bundle. |
| **REST** | An architectural style for APIs based on resources, HTTP methods, and stateless requests. |
| **Runtime** | The environment that executes code, such as the browser, Node.js, Bun, or an edge worker. |

## S

| Term | Meaning |
|---|---|
| **Schema** | The defined structure of data: tables, columns, types, constraints, and relationships. |
| **Scope** | The region of code where a variable is accessible. |
| **Serialization** | Converting data to a format that can be stored or transmitted (JSON, binary), and back. |
| **Session** | Server-side state that identifies a logged-in user across requests, usually referenced by a cookie. |
| **SQL** | Structured Query Language: the declarative language for querying and modifying relational data. |
| **State machine** | A model with a finite set of states and explicit transitions; great for complex UI flows. |
| **Status code** | A three-digit HTTP result: `200` OK, `201` Created, `400` Bad Request, `401` Unauthorized, `403` Forbidden, `404` Not Found, `409` Conflict, `422` Unprocessable, `500` Server Error. |
| **Stream** | Data processed incrementally rather than all at once; used for large files, video, and LLM responses. |

## T

| Term | Meaning |
|---|---|
| **TDD** | Test-Driven Development: write a failing test, make it pass, then refactor. |
| **Transaction** | A group of database operations that either all succeed or all roll back. |
| **Tree shaking** | Dead-code elimination during bundling, so unused exports are not shipped. |
| **Type inference** | A compiler deducing types from values and usage instead of requiring annotations. |
| **TypeScript** | A typed superset of JavaScript that compiles to JavaScript and catches errors before runtime. |

## U–V

| Term | Meaning |
|---|---|
| **Unit test** | A fast test of one small unit of behavior, usually a function or component, with dependencies controlled. |
| **UUID** | A 128-bit identifier, often used as a primary key when IDs must be globally unique. |
| **Validation** | Checking that input meets expected shape and rules before using it; always do it at the server boundary. |
| **Virtual DOM** | React's in-memory representation of the UI, used to compute the minimal set of DOM updates. |
| **Vite** | A fast frontend dev server and bundler built on native ES modules and Rollup. |

## W–Z

| Term | Meaning |
|---|---|
| **Webhook** | A server-to-server HTTP callback triggered by an event, such as a Stripe payment succeeding. |
| **WebSocket** | A persistent, bidirectional connection between browser and server, used for chat and live updates. |
| **XSS** | Cross-Site Scripting: injecting executable script into a page, usually through unsanitized user input. |
| **Zod** | A TypeScript-first schema validation library that infers static types from runtime schemas. |

---

## Terms by week

| Week | You should be able to explain |
|---|---|
| 1 | HTTP, DNS, DOM, Git, semantic HTML, accessibility |
| 2 | Cascade, specificity, box model, Flexbox, Grid, responsive design |
| 3 | Custom properties, container queries, design tokens, Core Web Vitals, tree shaking |
| 4 | Scope, closure, hoisting, event loop, DOM events, immutability |
| 5 | Promise, async/await, fetch, REST, CORS, module, bundler, unit test |
| 6 | Type inference, generics, narrowing, props, state, reconciliation |
| 7 | Client state, server state, cache invalidation, hydration, optimistic UI |
| 8 | Middleware, REST, status codes, authentication, authorization, hashing |
| 9 | Schema, normalization, foreign key, index, transaction, N+1, migration |
| 10 | RSC, Server Action, route handler, session, webhook, environment variable |
| 11 | Testing pyramid, E2E, XSS, CSRF, CSP, idempotency |
| 12 | Container, image, CI/CD, observability, latency, throughput, CDN |
| 13 | System design, trade-off, capstone, STAR, scope |

---

**Back to:** [Resources](README.md) · [LEARN](../LEARN.md) · [Curriculum](../CURRICULUM.md)
