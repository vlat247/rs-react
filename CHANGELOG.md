# Decision log — Weather Dashboard (Task 1)

## 2026-12-13 — Initial architecture: state placement and weather data source

- **Did:** Agreed on the 4-component layout (`SearchBar`, `WeatherCard`, `SavedLocations`, `ErrorBoundary`) and selected the initial architecture and data source.
- **Options considered:** (1) State placement: keep shared state local in child components vs. lift shared state into `App` and pass values + callbacks down via props (criteria: which components produce vs. read data, sibling communication; reading: `docs/hooks.md` → `useState`). (2) Weather data source: Open-Meteo vs. another key-free public API vs. tiny local mock (criteria: live two-step geocoding + forecast vs. offline deterministic mock).
- **Decision & justification:** (1) Chose lifting shared state into `App` and passing down via props ("keep units in app provides same data for search bar and weather card"). (2) Chose Open-Meteo because `docs/TASK.md` recommends it as a key-free public API.
- **Concepts explained:** Components, props vs. state, and one-way parent-to-child data flow.
- **TODO:** Grab Open-Meteo geocoding + forecast API endpoints; implement `SearchBar` (Feature 2); decide on `useState` vs. `useReducer` for saved locations before Feature 4.

## 2026-12-13 — `src/` folder structure

- **Did:** Decided how to organize files inside `src/` (`components/`, `hooks/`, `api/` or `services/`, `types/`).
- **Options considered:** Flat inside `src/` vs. grouped by role/layer vs. grouped by feature (criteria: ease of navigating ~4 components, hooks, API helper, and tests without clutter).
- **Decision & justification:** Chose grouped by role inside `src/` ("it seems pretty simple to work with and I used it before in projects").
- **Concepts explained:** How Vite (`src/main.tsx`) and `tsconfig.json` (`include: ["src", ...]`) scope app source files inside `src/`.
- **TODO:** Create `SearchBar` in `src/components/` and inspect Open-Meteo geocoding + forecast endpoints.

## 2026-12-13 — `useEffect` cleanup for weather fetching

- **Did:** Decided how `useEffect` data fetches will clean up in-flight requests.
- **Options considered:** `AbortController` (`signal` + `controller.abort()`) vs. `ignore` boolean flag in cleanup (criteria: handling fast consecutive searches, cancelling network requests vs. ignoring stale responses, preventing state updates after unmount; reading: `docs/hooks.md` → `useEffect`).
- **Decision & justification:** Chose `AbortController` ("it cancels outdated network requests").
- **Concepts explained:** Why `useEffect` cleanup prevents race conditions and stale state updates.
- **TODO:** Finish `src/api/weather.ts` (geocoding + forecast with `AbortSignal`), build `WeatherCard`, and wire `useEffect` fetching in `App.tsx`.

## 2026-12-13 — State management for saved locations (`useState` vs `useReducer`)

- **Did:** Selected `useReducer` for the saved-locations collection and per-item fetch lifecycle (`idle → loading → success/error`).
- **Options considered:** `useState<SavedLocation[]>` vs. `useReducer` (criteria: keeping add/remove/refetch consistent, expressing per-item lifecycle transitions, unit-testing update logic in isolation; reading: `docs/hooks.md` → `useState` and `useReducer`).
- **Decision & justification:** Chose `useReducer` ("saved locations have multiple state transitions").
- **Concepts explained:** Pure reducer functions `(state, action) => newState` and action-based transitions.
- **TODO:** Build the saved-locations reducer, `SavedLocations` component, "Add to saved" button on `WeatherCard`, and per-item refetch via `useEffect`.

## 2026-12-13 — Custom-hook boundary (`useLocalStorage` and fetching hooks)

- **Did:** Decided what stateful logic to extract into custom hooks in `src/hooks/`.
- **Options considered:** Extract `useLocalStorage<T>` only vs. extract `useLocalStorage<T>` plus weather-search/saved-locations hooks (criteria: reusability, testability in isolation, keeping `App.tsx` concise; reading: `docs/hooks.md` → Custom Hooks).
- **Decision & justification:** Chose Option B — extract `useLocalStorage<T>` and the fetching/locations logic into custom hooks ("to simplify our `App.tsx`").
- **Concepts explained:** Separating stateful side-effect logic into custom hooks vs. keeping UI layout in components.
- **TODO:** Implement `src/hooks/useLocalStorage.ts`, extract `useWeatherSearch` / `useSavedLocations`, and wire persistence into `App.tsx`.

## 2026-12-14 — Error Boundary design (placement, fallback, logging)

- **Did:** Decided the Error Boundary architecture for Feature 7.
- **Options considered:** Wrap whole dashboard vs. specific subtree; "Try again" reset button vs. full page reload; developer console logging vs. user-facing fallback message (reading: `docs/README.md` → Error Boundary).
- **Decision & justification:** Wrap the whole dashboard ("better to see a consistent fallback than a partially broken interface"), show a simple user message with a "Try again" reset button, and log technical error details to the console in `componentDidCatch`.
- **Concepts explained:** Why Error Boundaries are class components and only catch render/lifecycle errors (not event-handler throws directly).
- **TODO:** Implement `src/components/ErrorBoundary.tsx`, add a test-trigger button in the dashboard, and move to Feature 8 (unit tests).

## 2026-12-14 — Testing strategy (behavior vs. implementation & network mocking)

- **Did:** Decided the unit-testing approach for Feature 8 (Vitest + React Testing Library).
- **Options considered:** Testing user-visible behavior vs. internal implementation details; mocking network via `vi.mock` vs. `vi.spyOn(globalThis, 'fetch')` vs. MSW (reading: `docs/README.md` → Vitest & React Testing Library).
- **Decision & justification:** Declined by student — chose behavior-focused tests and `vi.mock`, but gave no reason. Justification still owed.
- **Concepts explained:** Querying by role/text/label with RTL + `userEvent` and keeping tests isolated from real network calls.
- **TODO:** Format files (`oxfmt`), add any final styling, deploy the app, and open a PR into `functional-components`.
