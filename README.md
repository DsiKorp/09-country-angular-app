# Country App (Angular 21)

Aplicación SPA para consultar países usando la API pública [restcountries.com v3.1](https://restcountries.com/).
Permite buscar por capital, por nombre y ver la ficha de un país (bandera, población, superficie, región, subregión).

## Stack

- **Angular 21** — componentes *standalone*, signals, control flow nativo (`@if` / `@for`), `rxResource`
- **RxJS 7.8** — observables para las peticiones HTTP
- **Tailwind CSS 4 + daisyUI 5** — tema `sunset` (por defecto)
- **Vitest** (runner `@angular/build:unit-test`) + jsdom
- **TypeScript 5.9** en modo estricto

## Puesta en marcha

```bash
npm install
npm start          # http://localhost:4200
```

Otros comandos:

```bash
npm run build      # build de producción (dist/)
npm run watch      # build en modo desarrollo, watch
npm test           # pruebas unitarias (Vitest)
ng test --include="src/app/country/**/*.spec.ts"   # solo los specs que coincidan
npx prettier --write src/
```

Generar scaffolding:

```bash
ng generate component mi-componente
```

## Rutas

| Ruta             | Descripción                                        |
|------------------|----------------------------------------------------|
| `/`              | Home con enlace al formulario de países           |
| `/country`       | Layout con el menú de búsqueda                     |
| `/country/by-capital` | Búsqueda por capital                         |
| `/country/by-country`  | Búsqueda por nombre                          |
| `/country/by-region`   | Búsqueda por región (pendiente de implementar) |
| `/country/by/:code`    | Ficha de un país (código alpha-2, ej. `es`)   |

Rutas desconocidas redirigen a `/country/by-capital`.

## Estructura

```
src/app/
├── app.ts / app.routes.ts / app.config.ts   # shell raíz, rutas y providers
├── country/                                  # feature cargada de forma lazy
│   ├── country.routes.ts
│   ├── layouts/CountryLayout/                # menú superior + <router-outlet>
│   ├── pages/                                # by-capital, by-country, by-region, country/:code
│   ├── components/                           # top-menu, country-search-input, country-list
│   ├── services/country.service.ts           # llamadas HTTP a restcountries
│   ├── mappers/country.mapper.ts             # RESTCountry -> Country
│   └── interfaces/                           # country.interface.ts (dominio) + rest-countries.interfaces.ts (API)
└── shared/
    ├── pages/home-page/
    └── components/footer/, not-found/
```

## Arquitectura

- **Dominio vs API**: `RESTCountry` replica el payload de restcountries; `Country` es el modelo de dominio.
  Toda conversión pasa por `CountryMapper` (métodos estáticos), nunca dentro de los templates.
- **Estado asíncrono**: cada página usa `rxResource` (API Angular 21: `params` + `stream`) para consumir el
  servicio y exponer `value()`, `error()` e `isLoading()`.
- **Componentes presentacionales**: `CountryList` y `CountrySearchInput` reciben datos con `input()` y
  emiten con `output()`; no contienen lógica de negocio.
- **Errores**: el servicio captura los errores HTTP y los relanza como `Error`; las páginas muestran el
  componente `NotFound`, que permite volver atrás con `Location.back()`.
- **Demo**: el servicio aplica un `delay(2000)` artificial en algunas búsquedas para poder ver los estados
  de carga.

## Notas

- El feature `country` se carga de forma diferida (`loadChildren`).
- `src/styles.css` concentra todo el estilo (Tailwind + daisyUI); no hay CSS por componente.
- Los patrones de estilo y convenciones del proyecto están en `AGENTS.md`.
