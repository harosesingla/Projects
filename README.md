# Financial OS

A production-grade Personal Financial Operating System.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- [Supabase](https://supabase.com) (Postgres, Auth)
- [Prisma](https://www.prisma.io) (ORM)
- [Vitest](https://vitest.dev) (testing)

## Architecture

The codebase follows Clean Architecture, with dependencies pointing inward:

```
src/
├── domain/          # Entities, value objects, repository interfaces — no framework deps
├── application/     # Use cases orchestrating domain logic, DTOs
├── infrastructure/  # Prisma, Supabase, repository implementations, config
├── shared/          # Cross-cutting types and utilities
└── app/             # Next.js routes (presentation layer)
```

`domain` and `application` never import from `infrastructure` or `app` — dependencies
only point inward, so business logic stays testable without a database or framework.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your Supabase project credentials.
3. Run the dev server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run lint` — lint the codebase
- `npm test` — run the test suite once
- `npm run test:watch` — run tests in watch mode
