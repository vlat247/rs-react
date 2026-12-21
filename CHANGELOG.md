# Decision log — Character Catalog (Task 2)

## 2026-12-21 — Router choice (React Router vs. TanStack Router)

- **Did:** Selected React Router as the client-side router for the Character Catalog app.
- **Options considered:** React Router (`react-router`) vs. TanStack Router (`@tanstack/react-router`) (criteria: API for nested layouts/params/search params, data-loading model, setup/learning curve, ecosystem pairing; reading: `docs/router.md` → _Getting Started_ / _API Reference_ and TanStack Router docs).
- **Decision & justification:** Chose React Router ("because i need to use outlet, params").
- **Concepts explained:** SPA client-side routing, URL as source of truth (path params vs. search params), nested routes and `<Outlet />`, unit vs. E2E testing overview.
- **TODO:** Choose React Router mode (data vs. declarative), design the URL schema, and install `react-router`.

## 2026-12-21 — Router choice revised to TanStack Router

- **Did:** Reconsidered the router choice before installing packages and switched from React Router to TanStack Router (`@tanstack/react-router`).
- **Options considered:** React Router (`react-router`) vs. TanStack Router (`@tanstack/react-router`) (criteria: API for nested layouts/params/search params, data-loading model, setup/learning curve, ecosystem pairing; reading: `docs/router.md` and TanStack Router official docs).
- **Decision & justification:** Chose TanStack Router ("it looks simplier to me to work with and have better save checking" — type-safe checking). Note: React Router's data-vs-declarative decision is skipped because TanStack Router was chosen.
- **Concepts explained:** Clarified that both React Router and TanStack Router support `<Outlet />` and params, and that Declarative vs. Data mode are two modes within React Router rather than separate libraries.
- **TODO:** Decide on the URL schema (pagination, search, and detail item), confirm the data API, and choose code-based vs. file-based route setup for TanStack Router.

## 2026-12-21 — URL schema (URL as the source of truth)

- **Did:** Selected the URL schema using search params for pagination and search, plus a nested path param for the selected detail view.
- **Options considered:** Option A — search params for page & search + nested path param for detail (`?page=2&search=rick`, `/characters/$id?page=2&search=rick`) vs. Option B — path params for page & detail + search param for search (`/page/$page`, `/page/$page/character/$id?search=rick`) (criteria: shareable/bookmarkable links, Back/Forward behavior, keeping URL & UI in sync, separating valid routes from 404; reading: TanStack Router Path Params & Search Params guides, `docs/router.md` → _Basic Routing_).
- **Decision & justification:** Chose Option A ("because it keeps url semantic and shareable").
- **Concepts explained:** How path params identify resources while search params carry pagination and filter state across nested routes.
- **TODO:** Confirm data API, decide on TanStack Router route setup (code-based vs. file-based), sketch the component & route tree plan, and install `@tanstack/react-router`.

## 2026-12-22 — Route setup style, data API, and concrete paths

- **Did:** Selected file-based routing for TanStack Router, confirmed the Rick & Morty API, and mapped out concrete URL paths (`/characters`, `/characters/$id`, `/about`, and 404).
- **Options considered:** Code-based routing (`createRootRoute`/`createRoute`) vs. File-based routing (`src/routes/` + `@tanstack/router-plugin`) (criteria: app size, Vite plugin/codegen setup, readability & testability; reading: TanStack Router Routing Concepts). Data API: Rick & Morty API vs. another key-free paginated API.
- **Decision & justification:** Chose file-based routing ("less boiler plate and better organization"), Rick & Morty API, and paths `/characters?page={number}&search={query}`, `/characters/$id?page={number}&search={query}`, `/about`, plus 404 for unmatched routes.
- **Concepts explained:** File-based vs. code-based routing in TanStack Router and mapping URL segments to nested routes.
- **TODO:** Wire up TanStack Router Vite plugin + root layout (`__root.tsx`), confirm `/` redirect & default `?page=1` behavior, and build Slice 1 (navigation shell, About, 404, placeholder Characters route).

## 2026-12-22 — Slice 1 complete & data fetching model (`loader` vs. `useEffect`)

- **Did:** Implemented Slice 1 routes (`__root.tsx` with shared layout and 404 `notFoundComponent`, `index.tsx` redirect `/` → `/characters?page=1`, `about.tsx`, and `characters.tsx` with `validateSearch` + `<Outlet />`), wired `RouterProvider`, and decided on the data fetching model for Slice 2.
- **Options considered:** TanStack Router route `loader` (`loaderDeps` + `loader` + `pendingComponent` / `errorComponent`) vs. component-level `useEffect` custom hook with `AbortController` (criteria: where loading/error UI appears in list and master-detail panel, caching & stale request handling, testability in Vitest/RTL; reading: TanStack Router Data Loading guide).
- **Decision & justification:** Chose TanStack Router route `loader` ("beacuse characters data depends only on URL state").
- **Concepts explained:** `validateSearch` + `beforeLoad` redirect normalization for keeping `?page=1` synced in the URL, and `loaderDeps` for declaring which search params trigger a route loader re-run.
- **TODO:** Build the Rick & Morty API client (`src/services/characters.ts` or `src/api/characters.ts`) and implement Slice 2 (character list + URL-synced pagination + loading/empty/error states).

## 2026-12-22 — Slices 2–4 implemented & Unit testing strategy (Vitest + RTL)

- **Did:** Completed character list + URL-synced pagination (`src/api/characters.ts`, `CharacterList.tsx`, `Pagination.tsx`), master-detail nested route (`src/routes/characters.$id.tsx` + sticky grid layout in `src/styles.css`), and URL-synced search (`SearchBar.tsx` with `key={search ?? ''}` reset). Decided on the unit-testing network mocking strategy.
- **Options considered:** Network mocking via `vi.mock('../api/characters')` vs. `vi.spyOn(globalThis, 'fetch')` vs. MSW (criteria: realism & coverage of API error/404 branches, setup/maintenance cost, testing user-visible behavior; reading: `docs/README.md` → Vitest & React Testing Library).
- **Decision & justification:** Chose `vi.spyOn(globalThis, 'fetch')` ("it lets us test real api funciotns").
- **Concepts explained:** `ErrorComponentProps` typing (`error: unknown`), TanStack Router `from` prop on `<Link>` for typed search-param preservation, and resetting child form state via `key` instead of `setState` inside `useEffect`.
- **TODO:** Write Vitest + RTL unit tests covering routing, pagination, search, detail view, About, 404, and error/empty states; reach ≥ 80% statement/line coverage; then decide Playwright E2E structure.

## 2026-12-22 — Unit tests complete & Playwright E2E scope/structure

- **Did:** Completed Vitest + RTL unit test suite across 8 test files (22/22 passing; 91.17% statements/lines, 87.5% branches, 87.87% functions). Decided on Playwright E2E scope and spec organization.
- **Options considered:** Page Object Model (POM) helper vs. inline role-based locators split by journey across spec files (`e2e/pagination.spec.ts`, `e2e/character-details.spec.ts`, `e2e/search.spec.ts`, `e2e/navigation.spec.ts`) (criteria: spec size & reuse, maintainability, keeping E2E focused on user-visible behavior against the production build; reading: `docs/README.md` → Playwright docs & Page Object Models).
- **Decision & justification:** Chose inline role-based locators split into 4 journey specs ("getByRole() and getByLabel() keep tests readable, avoid unnecessary abstraction").
- **Concepts explained:** `createMemoryHistory` + fresh `createRouter` per unit test, RTL async timing (`findBy*` vs. `findAllBy*` resolving on existing matches), and Playwright auto-waiting assertions against `pnpm build && pnpm preview`.
- **TODO:** Write the 4 Playwright E2E specs in `e2e/`, remove `e2e/example.spec.ts`, verify `pnpm e2e` passes headlessly, and deploy with SPA fallback.

## 2026-12-22 — Playwright E2E specs passing & final verification

- **Did:** Removed `e2e/example.spec.ts` and added 4 Playwright E2E spec files (`pagination.spec.ts`, `character-details.spec.ts`, `search.spec.ts`, `navigation.spec.ts`) covering pagination, master-detail open/close, search + page reset, About navigation, and 404 recovery. Verified `pnpm e2e` (5/5 passed against `pnpm build && pnpm preview`), `pnpm coverage` (22/22 passed, 91.17% statements/lines, 87.5% branches, 87.87% functions), `pnpm lint` (0 errors), and `pnpm build`.
- **Options considered:** All Task 2 decision points resolved and logged above (router choice, file-based setup, route loaders, Option A URL schema, `fetch`-spy unit test strategy, inline role-based Playwright E2E specs).
- **Decision & justification:** No new architectural decision this step — implemented and verified the logged E2E plan.
- **Concepts explained:** Intercepting API calls in Playwright with `page.route` vs. hitting the live API, and SPA fallback configuration (`index.html`) for production deployment.
- **TODO:** Run `pnpm format:fix`, deploy the app with SPA fallback configured, commit/push `routing_vlat247`, and open the PR into `routing` (not `main`) with the live link and RS School PR checklist.

## 2026-12-22 — GitHub Pages deployment & SPA fallback configured

- **Did:** Added `.github/workflows/deploy.yml` for GitHub Pages on `routing_vlat247`, configured `base: env.VITE_BASE_PATH || '/'` in `vite.config.ts` and `basepath: import.meta.env.BASE_URL` in `src/router.ts`, and added `cp dist/index.html dist/404.html` for SPA fallback on nested routes and reloads. Ran `pnpm format:fix` and verified all checks.
- **Options considered:** GitHub Pages (overwriting Task 1 at `https://vlat247.github.io/rs-react/`) vs. Vercel or Netlify (separate URL).
- **Decision & justification:** Chose GitHub Pages ("first one overwrite it").
- **Concepts explained:** Why `basepath` and `VITE_BASE_PATH` must be scoped to the GitHub Pages build so local `pnpm test` and `pnpm e2e` continue running against `/`, and how `dist/404.html` enables SPA routing fallback on GitHub Pages.
- **TODO:** Commit and push `routing_vlat247`, wait for the GitHub Pages deploy workflow to publish `https://vlat247.github.io/rs-react/`, and open the PR into `routing` (never `main`).
