# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Angular 21 (standalone, no NgModules) country browser app. Consumes the public **restcountries.com v3.1** API.
See `AGENTS.md` for the coding standards that apply here (TypeScript, Angular, accessibility, state).

## Commands

```bash
npm start                 # ng serve -> http://localhost:4200
npm run build             # production build (default config); dev: ng build --configuration development
npm run watch             # ng build --watch --configuration development
npm test                  # ng test (Vitest via @angular/build:unit-test)
ng test --include="src/app/country/**/*.spec.ts"   # run only matching spec files
npx prettier --write src/                            # formatting (see .prettierrc)
```

No spec files exist yet. Test runner is Vitest with `jsdom`; `@angular/build:unit-test` builder, no karma config.

## Architecture

```
src/app/
  app.ts / app.routes.ts      root shell (footer + router outlet); routes: '' -> HomePage, 'country' -> lazy, '**' -> ''
  app.config.ts               providers: router, HttpClient withFetch, global error listeners
  country/                    lazy-loaded feature (country.routes.ts, default export)
    layouts/CountryLayout/     shell with TopMenu + <router-outlet>
    pages/                     by-capital, by-country, by-region, country/:code
    components/                top-menu, country-search-input, country-list
    services/country.service.ts
    mappers/country.mapper.ts
    interfaces/                country.interface.ts (domain) + rest-countries.interfaces.ts (API DTOs)
  shared/
    pages/home-page/
    components/footer/, not-found/
```

Key conventions of this codebase:

- **Data flow**: pages → `CountryService` (HTTP + RxJS) → `rxResource` in the page → presentational child components.
  `rxResource` uses the Angular 21 API (`params` + `stream`), not the old `request`/`loader`.
- **Two-layer typing**: `RESTCountry` mirrors the API payload exactly; `Country` is the domain model.
  Conversion lives only in `CountryMapper` (static methods) — never map inline in services or templates.
- **Error handling**: the service catches HTTP errors and rethrows `new Error(<span>message</span>)`; pages surface it to the `NotFound` component (which uses `Location.back()`).
- **Presentational components** (`CountryList`, `CountrySearchInput`) take data via `input()` signals and emit via `output()`; they hold no logic.
- **Styling**: Tailwind v4 (`src/styles.css` with `@import "tailwindcss"`) + daisyUI plugin, theme `sunset` (default). No component CSS files.

## Conventions observed here

- Code and identifiers in English; explanatory comments in Spanish.
- `inject()` instead of constructor injection; `providedIn: 'root'` for the service.
- Native control flow (`@if` / `@for`) in templates; no `*ngIf`/`*ngFor`, no `ngClass`/`ngStyle`.
- Lazy loading via `loadChildren` for the `country` feature.
