# Task Management Dashboard

A task dashboard with a browser-hosted mock API. It supports listing, searching, filtering, sorting, paginating, creating, editing, viewing and deleting tasks. No backend is required.

**Live demo:** <https://task-mgmnt-dashboard.netlify.app/tasks>

## Demo

[![Task Management Dashboard demo](docs/demo.gif)](https://task-mgmnt-dashboard.netlify.app/tasks)

## Stack

| Area            | Choice                                                      |
| --------------- | ----------------------------------------------------------- |
| Build           | Vite, React 19, TypeScript (`strict`)                       |
| Routing         | TanStack Router, file-based routes with typed search params |
| Server state    | TanStack Query v5                                           |
| HTTP            | axios with response error normalization                     |
| Mock API        | MSW v2, localStorage-backed data                            |
| Forms           | React Hook Form with `zodResolver`                          |
| Validation      | Zod, shared by forms, URL search params and mock handlers   |
| UI              | Tailwind CSS v4, shadcn/ui, lucide-react, sonner            |
| Package manager | pnpm                                                        |

## Features

- Task list with a table on `md+` and stacked cards on small screens.
- URL-driven search, status, priority, sorting and pagination. Views are shareable and survive back/forward navigation.
- 300 ms debounced title search. Typing does not write to the URL or fire a request on every keystroke.
- Create and edit routes with the same validated form. Server-side field errors are mapped back onto the form.
- Optimistic delete with snapshot rollback and a previous-page fallback when the last row on a page is removed.
- Loading, empty, filtered-empty and error states for asynchronous regions. Errors can be retried without reloading the page.
- Prefetching for task details and adjacent pages on hover or focus.
- Responsive layout, labelled controls, keyboard-operable dialogs and reduced-motion support.

## Getting started

### Prerequisites

- Node 24, matching `.nvmrc`.
- pnpm.
- A browser with service worker support.

### Local setup

```bash
pnpm install
cp .env.example .env
pnpm dev
```

Open `http://localhost:5173`. The app starts MSW before the first render and talks only to the mock API.

`.env` is ignored by git. `.env.example` is committed.

| Variable            | Default | Purpose                                                                  |
| ------------------- | ------- | ------------------------------------------------------------------------ |
| `VITE_ENABLE_MOCKS` | unset   | When `"true"`, starts the MSW worker before rendering. Required locally. |

### Scripts

| Command             | Description                                     |
| ------------------- | ----------------------------------------------- |
| `pnpm dev`          | Start the Vite development server               |
| `pnpm build`        | Type-check the project and build for production |
| `pnpm preview`      | Preview the production build locally            |
| `pnpm typecheck`    | Run the TypeScript compiler                     |
| `pnpm lint`         | Run ESLint with zero warnings allowed           |
| `pnpm format`       | Format files with Prettier                      |
| `pnpm format:check` | Check formatting without writing files          |

There is no automated test runner. Verification is `pnpm typecheck && pnpm lint && pnpm build`, plus manual checks against the mock API.

Vite captures `VITE_ENABLE_MOCKS` at build time. Run `VITE_ENABLE_MOCKS=true pnpm build` before `pnpm preview` if the preview should use the mock API.

## Mock API

MSW handles every request under `/api`. The worker script is committed at `public/mockServiceWorker.js`; requests outside `/api` pass through to the network.

Data lives in `localStorage` under `task-management:tasks`. On first load the store is seeded with 40 tasks across all statuses and priorities. Changes survive a refresh. To reseed, remove that key and reload:

```js
localStorage.removeItem('task-management:tasks')
location.reload()
```

The seed data is per browser. It is not shared between users or devices.

### Simulating latency and failures

The mock handlers read two optional `localStorage` flags on every request:

| Key             | Values            | Behavior                                                     |
| --------------- | ----------------- | ------------------------------------------------------------ |
| `mock:latency`  | `0` to `10000` ms | Fixed delay per request. Defaults to a random 300-600 ms.    |
| `mock:failRate` | `0` to `1`        | Probability of a deliberate `500` response. Defaults to `0`. |

```js
localStorage.setItem('mock:failRate', '1') // every request fails
localStorage.setItem('mock:latency', '2000') // two seconds per request
localStorage.removeItem('mock:failRate') // restore the defaults
```

The flags are read on each handled request, so later requests pick up changes without a rebuild. Reload the page if the new values must apply from the first request.

Creating or updating a task with a title that already exists returns `422` with a `title` field error. This exercises the server-error path in the form.

### API contract

| Method | Path                                                   | Response                                                         |
| ------ | ------------------------------------------------------ | ---------------------------------------------------------------- |
| GET    | `/api/tasks?q&status&priority&sortBy&order&page&limit` | `200 { data: Task[], meta: { total, page, limit, totalPages } }` |
| GET    | `/api/tasks/:id`                                       | `200 Task` or `404 { message }`                                  |
| POST   | `/api/tasks`                                           | `201 Task` or `422 { message, errors: { field: message } }`      |
| PATCH  | `/api/tasks/:id`                                       | `200 Task`, `404 { message }` or `422`                           |
| DELETE | `/api/tasks/:id`                                       | `204` or `404 { message }`                                       |

`status` accepts `todo`, `in_progress`, `done` or `all`. `priority` accepts `low`, `medium`, `high` or `all`. `sortBy` accepts `dueDate` or `createdAt`. `order` accepts `asc` or `desc`. The client sends a fixed `limit` of 10.

## Architecture

```text
src/
  main.tsx                  starts MSW conditionally, then renders the router
  router.tsx                QueryClient, router context and route defaults
  routes/
    __root.tsx              shell, sidebar, toaster and shared layout
    index.tsx               redirects to /tasks
    tasks/index.tsx         list route
    tasks/new.tsx           create route
    tasks/$taskId/edit.tsx  edit route with a data loader
  features/tasks/
    api/                    axios calls, query keys/options, mutations
    components/             list, table, cards, filters, form and dialogs
    hooks/                  filter URL sync and search input sync
    schemas/task.schema.ts  form, task and search schemas
    types.ts                types derived from Zod
  components/
    ui/                     generated shadcn components
    common/                 error, empty, not-found and layout primitives
    layout/                 desktop and mobile navigation
  hooks/                    debounce and throttle primitives
  lib/                      axios, ApiError, date and pagination helpers
  mocks/                    worker, database, seed data and handlers
```

`routeTree.gen.ts` is generated by the TanStack Router Vite plugin and is not edited by hand. Imports use the `@/` alias for `src/`.

### State ownership

- Server data is owned by TanStack Query.
- Search, filter, sort and page state lives in URL search params.
- The search input keeps local state only for immediate typing feedback, then writes the debounced value to the URL.
- Form state lives in React Hook Form.
- There is no global client store.

The URL schema in `taskSearchSchema` applies defaults and `.catch()` fallbacks, so invalid values such as `?status=banana` resolve to a valid view instead of throwing. The mock handler clamps an out-of-range `page` to the last available page. Default values are stripped from the URL to keep it compact.

`useTaskFilters` is the only writer for list filters. It resets `page` to `1` whenever a filter changes, except when the change is the page itself.

### Query flow

`taskKeys` follows a single hierarchy:

```ts
taskKeys.all
taskKeys.lists()
taskKeys.list(filters)
taskKeys.detail(id)
```

The list uses `useQuery` with `keepPreviousData`. When filters or the page change, the previous rows stay visible and the container dims until the new response arrives. A skeleton is shown only on the initial load. `throwOnError` is limited to requests without existing data, so a failed background refetch does not replace a usable list with an error page.

The edit route uses a different path: its loader calls `ensureQueryData`, and the page reads the task with `useSuspenseQuery` inside a `<Suspense>` boundary with a form skeleton. A `404` from the loader is converted to the router's not-found state. This guarantees the form never renders with undefined defaults.

### Mutations and cache

All cache updates live in the mutation hooks, not in components.

- Create and update seed the detail cache with the response and invalidate task lists.
- Delete cancels active list queries, snapshots every list, removes the task and decrements `meta.total`, then rolls back on error. After settling it invalidates lists.
- Deleting the last row on a page above `1` navigates to the previous page after the request succeeds.

### Errors

The axios instance uses `baseURL: "/api"` and a response interceptor that converts every failure into an `ApiError` with `status`, `message` and optional `fieldErrors`. UI code branches on this shape instead of inspecting axios internals.

`QueryErrorBoundary` combines `QueryErrorResetBoundary` with `react-error-boundary`. Retry clears the failed query state and renders the region again. Boundaries wrap the list and form regions independently, so one failed area does not blank the app. Route loaders that fail unexpectedly are handled by the router's `errorComponent`, and unknown routes by its `notFoundComponent`.

### Forms

`TaskForm` uses React Hook Form with `zodResolver(taskFormSchema)`. The same schema validates the payload in the MSW handlers, which keeps client and server rules aligned and makes `422` responses realistic.

Server field errors are mapped to the matching fields with `setError`; any remaining API error is shown in an alert above the form. Submit is disabled while pending. A dirty form triggers the router's navigation blocker, with a discard-changes dialog.

### Dates

`dueDate` is a plain `YYYY-MM-DD` string. Formatting appends `T00:00:00Z` and uses a UTC formatter so the displayed date does not shift with the browser timezone. Overdue checks compare date strings against the local calendar date, which is sufficient because due dates have no time component.

## Technical decisions

**URL is the source of truth for discovery state.** Filters, sorting and pagination are encoded in search params rather than component state. This makes views shareable, restores them through browser history and avoids synchronizing a global store with the URL. The cost is a noisier URL, reduced by stripping default values.

**Zod is the shared contract.** One `taskFormSchema` feeds the form resolver and the mock API validation. Types are inferred with `z.infer`, so a field change breaks compilation instead of drifting between layers. The trade-off is coupling the mock layer to a feature schema. In a real service, the wire schema would live in a shared API package and the form schema could extend or pick from it.

**`keepPreviousData` for the list, Suspense for the edit page.** The list should not flash a skeleton on every page or filter change, so previous results remain visible while the next request is in flight. The edit form has a harder requirement: it cannot render until the task is available, so the loader prefetches it and `useSuspenseQuery` suspends on a skeleton. Using Suspense for the list would remove the transitions that make pagination feel immediate; using `keepPreviousData` for the edit form would briefly render stale or empty values.

**Optimistic delete.** Delete is low-risk and easy to reverse, so the row disappears immediately. Snapshots make rollback exact, and invalidation after settle reconciles with the server. The page fallback prevents leaving the user on an empty final page.

**Debounce for input, throttle for intent.** Search is debounced at 300 ms because only the final pause matters. Hover and focus prefetching is throttled at 250 ms because the first intent is useful and rapid pointer movement should not trigger a request per row. The scroll listener is throttled at 150 ms and registered as passive.

**MSW is the API, including in production.** Running MSW outside development keeps a static deployment fully functional without a separate server. Persistence uses `localStorage`, so data is scoped to one browser. The `VITE_ENABLE_MOCKS` flag makes the dependency explicit, and the worker is started before render so no request escapes during hydration.

**Error normalization at the boundary.** Components and query functions consume `ApiError`, not raw axios errors. This keeps field-error mapping and user-facing messages in one place and makes error branching predictable.

**CSS-only motion.** Transitions, skeletons and dialog animations come from Tailwind and shadcn, with `motion-safe:` variants and reduced-motion checks. This avoids another runtime dependency and keeps the bundle small. More complex choreography would be the point to add an animation library.

**Memoized rows, selective callbacks.** Table rows and cards are memoized. Callbacks and derived values are stabilized only where they affect those memoized children, rather than applying `useMemo` and `useCallback` everywhere.

## Trade-offs and next steps

- Replace MSW with a real API. Remove `VITE_ENABLE_MOCKS` and the worker once a backend owns persistence and validation.
- Add a proper users module if assignees need identity, search or permissions. `assignedTo` is intentionally free text in this scope.
- Add automated coverage for URL parsing, mutation rollback and form error mapping. The current scope verifies these manually.
- Virtualize the list if workspaces grow beyond a few hundred tasks.
- The UI uses light theme tokens; the dark theme variables exist but no theme switch is wired up.

## Domain model

```ts
type TaskStatus = 'todo' | 'in_progress' | 'done'
type TaskPriority = 'low' | 'medium' | 'high'

interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  dueDate: string // YYYY-MM-DD
  assignedTo: string // empty string means unassigned
  createdAt: string // ISO
  updatedAt: string // ISO
}
```

`title` is 3-100 characters after trimming. `description` is optional and capped at 500 characters. `assignedTo` is optional and capped at 50 characters.
