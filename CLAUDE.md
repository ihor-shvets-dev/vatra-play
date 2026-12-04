# Vatra Play

Party games for family and friends. "Vatra" is a Carpathian bonfire where people gather — the app should feel warm, social and simple.

This repo is also the owner's portfolio: code quality, structure and tests matter as much as features.

## Product

### Play modes

1. **Pass-and-play (one device) — main mode, first release.** One phone or tablet is passed around the table. Works offline, no account, no server needed for the game itself.
2. **Online rooms (each player on their own device) — later.** A host creates a room, others join with a short code or link.

Both modes use the same game rules from `packages/shared`.

### Games

- **First release:** Crocodile, Who's Closer, Spy
- **Next:** Alias, Who's First, Guess the Word

### Scope

- First release is a web app (mobile-first). The mobile app comes after the web version is live.
- Optional accounts (later): save nickname, game history and stats.
- Languages: Ukrainian first, English second. All user-facing text goes through i18n, never hard-coded.

## Tech stack

- Monorepo: Turborepo + pnpm workspaces
- Web: Next.js (App Router), React, TypeScript
- State and data: Zustand (game state), TanStack Query (server data)
- Forms: React Hook Form + Zod
- Charts: Recharts (stats pages)
- Backend: Node.js, Express (REST API), Socket.IO (online rooms)
- Database: PostgreSQL + Prisma
- Auth: sessions with httpOnly cookies (when accounts are added)
- Mobile (later): React Native, Expo, Expo Router, EAS Build, push notifications
- Testing: Jest, React Testing Library
- Delivery: Docker, Docker Compose, GitHub Actions

Do not add new libraries without asking first.

## Structure

```
apps/
  web/        Next.js app
  server/     Express + Socket.IO + Prisma
  mobile/     Expo app (later)
packages/
  shared/     game rules, word packs, types, Zod schemas, socket event types
  ui/         shared UI pieces (only when really shared)
  config/     shared tsconfig, eslint, prettier
```

- Game rules live in `packages/shared` as pure functions (no sockets, no DB, no React). Every game exposes the same shape: create state, apply an action, get the view for a player. This lets pass-and-play run them on the device and online rooms run them on the server.
- Pass-and-play: the game runs fully on the client. Screens that hide secret info (Spy roles, Crocodile words) must show a "pass the phone to <name>" screen first.
- Online rooms: the server is the source of truth. Clients send intentions; the server validates, updates state and sends each player only their own view.
- Every socket event and API response has a type in `packages/shared`. Validate all input with Zod on the server.

## Code rules

- TypeScript strict mode. No `any`, no `@ts-ignore` without a comment explaining why.
- Small files and functions. One component per file. Name files after what they export.
- Naming: `PascalCase` components, `camelCase` functions and variables, `kebab-case` folders, `SCREAMING_SNAKE_CASE` constants.
- No copy-paste: if logic repeats, move it to `packages/shared`.
- Errors: throw typed errors with user-friendly messages; never swallow errors silently.
- Comments explain _why_, not _what_.
- UI theme: dark gray-black base with a warm bonfire accent (amber/orange). Never use a dark navy-blue theme. Mobile-first, large touch targets, accessible (labels, contrast, keyboard).

## Commands

Requires Node 26 (see `.nvmrc`) and pnpm (version pinned in `package.json` → `packageManager`).

```bash
pnpm install          # install everything
pnpm dev              # run all apps in watch mode
pnpm build            # build all packages
pnpm test             # run all tests
pnpm lint             # lint everything
pnpm typecheck        # strict type check
pnpm format           # format with Prettier (format:check to only check)
docker compose up -d db                    # start PostgreSQL
pnpm --filter server prisma migrate dev    # apply DB migrations
```

Keep this section up to date when scripts change.

## Workflow

- Work in small steps. For anything bigger than one file, propose a short plan first and wait for approval.
- Every new piece of game logic gets unit tests. Run `pnpm typecheck`, `pnpm lint` and `pnpm test` before saying a task is done.
- Commits follow Conventional Commits with a scope where it fits: `feat(spy): add voting`, `fix(crocodile): stop timer on pause`, `chore(repo): set up turborepo`. Types: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `ci`. Suggest the message after each finished step.
- At the end of a task, summarize in plain words what changed and why, so the owner can explain it in a job interview.
- Never commit secrets. Use `.env` files (git-ignored) and keep `.env.example` up to date.
- If a requirement is unclear, ask instead of guessing.
