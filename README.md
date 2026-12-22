# SweetLust

[Español](#español) | [English](#english)

---

## Español

### Descripción

SweetLust es una SPA de comercio electrónico construida con Angular. Implementa navegación pública, rutas autenticadas para cliente y un módulo administrativo con control de acceso por rol.

### Tecnologías

- Angular 20 (standalone components + lazy loading)
- TypeScript 5
- PrimeNG 20 + PrimeIcons
- Tailwind CSS 4
- RxJS
- Lucide Angular
- OpenLayers + Proj4
- Chart.js
- Playwright (E2E)
- Karma + Jasmine (unit testing)

### Arquitectura

```text
src/
+- app/
¦  +- pages/
¦  ¦  +- public/      # Landing, shop, support, map, etc.
¦  ¦  +- auth/        # Login y registro
¦  ¦  +- admin/       # Dashboard, usuarios, pedidos, productos, soporte
¦  +- layouts/        # PublicLayout y AdminLayout
¦  +- guards/         # Guards de sesión y rol
¦  +- services/       # Integración HTTP y lógica de dominio
¦  +- directives/     # Directivas reutilizables
¦  +- assets/
¦     +- models/      # Modelos tipados por dominio
¦     +- interceptors/# Interceptor de autenticación
¦     +- themes/      # Configuración de tema PrimeNG
+- environments/      # Configuración por entorno
+- assets/            # Recursos estáticos

e2e/                  # Pruebas E2E y contratos API
scripts/              # Scripts auxiliares (métricas)
public/               # Assets públicos
```

### Módulos funcionales

- **Público**: landing, catálogo, preguntas frecuentes, soporte, mapa.
- **Cliente autenticado**: carrito, favoritos, perfil, órdenes y detalle de orden.
- **Administración**: dashboard, gestión de usuarios, pedidos, productos y soporte.

### Requisitos

- Node.js 20+
- npm 10+

### Ejecución local

1. Instalar dependencias

```bash
npm ci
```

2. Iniciar servidor de desarrollo

```bash
npm run start
```

3. Abrir en navegador

```text
http://localhost:4200
```

### Build de producción

```bash
npm run build
```

Artefactos en `dist/`.

### Scripts disponibles

- `npm run start` — servidor local de desarrollo.
- `npm run build` — build de producción.
- `npm run watch` — build incremental en modo desarrollo.
- `npm run test` — pruebas unitarias.
- `npm run e2e` — pruebas end-to-end con Playwright.
- `npm run e2e:report` — reporte de ejecución Playwright.
- `npm run measure:web` — medición de métricas web (`test-results/web-performance.json`).

### Pruebas

#### Unitarias

```bash
npm run test
```

#### E2E

```bash
npx playwright install chromium
npm run e2e
```

#### Contratos API (opcional)

**PowerShell**

```powershell
$env:RUN_API_TESTS = "true"
npm run e2e -- e2e/api-contracts.spec.ts
```

Variable opcional:

- `API_BASE_URL` para redirigir el endpoint de pruebas.

### Configuración por entorno

En `src/environments/`:

- `environment.ts` (desarrollo)
- `environment.prod.ts` (producción)

Parámetros usados por la app:

- `apiUrl`
- `userKey`

---

## English

### Overview

SweetLust is an Angular-based e-commerce SPA. It includes public navigation, authenticated customer routes, and an admin module with role-based access control.

### Technology stack

- Angular 20 (standalone components + lazy loading)
- TypeScript 5
- PrimeNG 20 + PrimeIcons
- Tailwind CSS 4
- RxJS
- Lucide Angular
- OpenLayers + Proj4
- Chart.js
- Playwright (E2E)
- Karma + Jasmine (unit tests)

### Architecture

```text
src/app/pages/public     -> Public-facing pages
src/app/pages/auth       -> Authentication pages
src/app/pages/admin      -> Admin-facing pages
src/app/layouts          -> Application layouts
src/app/guards           -> Route/session/role guards
src/app/services         -> HTTP integration and domain services
src/app/assets/models    -> Typed domain models
src/app/assets/interceptors -> HTTP interceptors
src/environments         -> Environment-specific configuration
```

### Local setup

```bash
npm ci
npm run start
```

App URL: `http://localhost:4200`

### Production build

```bash
npm run build
```

Output folder: `dist/`

### Test commands

```bash
npm run test
npx playwright install chromium
npm run e2e
```

Optional API contract test (PowerShell):

```powershell
$env:RUN_API_TESTS = "true"
npm run e2e -- e2e/api-contracts.spec.ts
```

Optional variable:

- `API_BASE_URL`


