---
name: JODAMID Port Decisions
description: Key decisions and quirks from porting the JODAMID Nigerian fashion e-commerce app into the Replit pnpm monorepo
---

# JODAMID Port Decisions

**Why:** Full porting from TanStack Start SSR → TanStack Router CSR (Vite SPA). App lives at artifact `artifacts/jodamid` (previewPath `/`). Backend routes added to `artifacts/api-server`.

## Key Technical Decisions

### TanStack Start → TanStack Router CSR
- Removed `createStart`, `shellComponent`, `HeadContent`, `Scripts` from `__root.tsx`
- Removed `head:` option from all route definitions (SSR-only feature)
- Removed module augmentation `declare module '@tanstack/react-start'` from `routeTree.gen.ts`
- Used `createRootRouteWithContext<{ queryClient: QueryClient }>()` (CSR supports context too)
- `main.tsx` creates the router with `context: { queryClient }` and passes it to `RouterProvider`

### API Connectivity in Dev
- Vite proxy added in `vite.config.ts`: `/api` → `http://localhost:${API_SERVER_PORT ?? 8080}`
- API server consistently runs on port 8080 in this workspace
- Frontend `services/api.ts` uses `BASE = "/api"` (relative, works via proxy in dev and Replit routing in production)
- All API calls use `safeFetch` — returns null on failure, app works in mock-data mode without backend

### Database
- JODAMID uses raw pg queries via `pool` from `@workspace/db` (not Drizzle ORM)
- Tables use `jodamid_` prefix to avoid conflicts: `jodamid_users`, `jodamid_orders`, `jodamid_order_items`, `jodamid_products`, `jodamid_addresses`
- Schema created by running SQL directly (not a Drizzle migration)

### Backend Routes Added to api-server
- `POST /api/auth/register` — bcryptjs hash, JWT sign
- `POST /api/auth/login` — bcrypt compare, JWT sign
- `POST /api/auth/reset-password` — stub (acknowledges, no email sent)
- `POST /api/orders` — creates order + items rows
- `POST /api/admin/products` — **requires JWT + admin role** via `requireAdmin` middleware
- `PATCH /api/admin/orders/:id/status` — **requires JWT + admin role**
- `JWT_SECRET` env secret is set; auth.ts throws on startup if missing (no insecure fallback)

### Auth Flow
- Login: uses real JWT token from API response; falls back to "demo" token if backend unreachable
- Signup: same pattern
- Auth check in account pages: reads `localStorage.getItem("jodamid_token")` — redirects to login if missing

### Packages Added
- `artifacts/jodamid`: `@tanstack/react-router` (CSR router)
- `artifacts/api-server`: `bcryptjs`, `jsonwebtoken`, `@types/bcryptjs`, `@types/jsonwebtoken`
