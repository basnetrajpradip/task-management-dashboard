# Task Management Dashboard

A responsive task management dashboard built with React and TypeScript. It supports listing, searching, filtering, sorting and paginating tasks, along with creating, editing and deleting them through a mock API.

## Stack

- Vite, React 19 and TypeScript
- TanStack Router and TanStack Query
- axios
- MSW
- Tailwind CSS and shadcn/ui
- React Hook Form and Zod

## Setup

```bash
pnpm install
cp .env.example .env
pnpm dev
```

## Scripts

| Command          | Description                         |
| ---------------- | ----------------------------------- |
| `pnpm dev`       | Start the development server        |
| `pnpm build`     | Type-check and build for production |
| `pnpm typecheck` | Run the TypeScript compiler         |
| `pnpm lint`      | Lint the project                    |
| `pnpm format`    | Format files with Prettier          |
| `pnpm preview`   | Preview the production build        |

## Project structure

```text
src/
  components/   shared and shadcn/ui components
  features/     feature modules
  hooks/        reusable hooks
  lib/          axios client and helpers
  mocks/        MSW handlers and seed data
  routes/       file-based routes
```
