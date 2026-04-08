# Fable

Personal productivity platform in a Turborepo monorepo.

## Stack
- `apps/api` - NestJS + Prisma + SQLite
- `apps/web` - React + Vite + shadcn/ui
- `apps/desktop` - Electron

## Required versions
- **Node.js:** recommended **v24**
- **npm:** tested with **npm 10.9.3+** and **npm 11.6.1**

> I validated the project locally with **Node v24.11.0**.

## First setup
After a clean clone, install dependencies and generate the Prisma client before building the project:

```bash
npm install
npx prisma generate --schema apps/api/src/infra/database/prisma/schema.prisma
```

## Run in development
### Monorepo dev mode
```bash
npm run dev
```

### Run apps separately
#### API
```bash
npm run dev --workspace @fable/api
```

#### Web
```bash
npm run dev --workspace @fable/web
```

#### Desktop
```bash
npm run dev --workspace @fable/desktop
```

## Build
```bash
npm run build
```

## Tests
```bash
npm run test
```

## Clean install from scratch
If you want to fully reset the local environment:

```bash
rm -rf node_modules .turbo apps/web/dist apps/api/dist apps/desktop/dist
npm cache clean --force
npm install
npx prisma generate --schema apps/api/src/infra/database/prisma/schema.prisma
npm run build
npm run test
```

## Important note
If the API fails after a fresh install with errors related to missing exports from `@prisma/client`, run:

```bash
npx prisma generate --schema apps/api/src/infra/database/prisma/schema.prisma
```

This is required to regenerate the Prisma client used by the NestJS API.
