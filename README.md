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

La estrategia de pruebas se divide en tres niveles. Cada nivel cubre un tipo diferente de riesgo y puede ejecutarse de forma independiente:

- Validar lógica de componentes/servicios en pruebas unitarias.
- Verificar navegación, validaciones de formularios y control de acceso en pruebas E2E.
- Comprobar compatibilidad de contrato con la API backend mediante solicitudes HTTP reales.

| Nivel | Herramienta | Dependencia externa | Propósito |
| --- | --- | --- | --- |
| Unitario | Karma + Jasmine | No | Validar unidades Angular de forma aislada. |
| E2E | Playwright + Chromium | No, utiliza respuestas simuladas para el catálogo | Validar flujos completos desde el navegador. |
| Contrato API | Playwright API Request | Sí, backend disponible | Validar respuestas HTTP, códigos de estado y reglas básicas del contrato. |

Suites incluidas en `e2e/`:

- `public-navigation.spec.ts`: verifica la carga del catálogo, búsqueda de productos y redirección de rutas protegidas cuando no existe sesión.
- `authentication-validation.spec.ts`: verifica validaciones de correo, longitud de contraseña, bloqueo de envío inválido y navegación hacia el registro.
- `api-contracts.spec.ts`: verifica que el endpoint de productos entregue JSON válido, que no incluya campos sensibles en la respuesta y que una solicitud protegida sin credenciales sea rechazada.

#### Unitarias

Cubre el comportamiento de componentes, servicios e integración de módulos Angular. La ejecución usa Karma/Jasmine y está orientada a detectar regresiones en la lógica del frontend sin depender del backend.

```bash
npm run test
```

#### E2E

Ejecuta Playwright sobre Chromium para validar flujos funcionales end-to-end del frontend. La suite intercepta las respuestas del catálogo cuando corresponde, por lo que puede ejecutarse sin disponibilidad del backend.

```bash
npx playwright install chromium
npm run e2e
```

Reporte HTML de resultados:

```bash
npm run e2e:report
```

#### Contratos API (opcional)

La suite de contratos se ejecuta de forma explícita porque requiere conectividad con un backend disponible. Por defecto, los casos se omiten para que la ejecución local estándar no dependa de servicios externos.

**PowerShell**

```powershell
$env:RUN_API_TESTS = "true"
npm run e2e -- e2e/api-contracts.spec.ts
```

Variable opcional:

- `API_BASE_URL` para redirigir el endpoint de pruebas.

Resultado esperado:

- `GET /products` responde con estado `200` y un cuerpo JSON.
- Las respuestas no contienen campos `password`, `token` ni `secret`.
- `GET /cart` sin credenciales responde con estado `401` o `403`.

#### Métricas web

Script independiente de las suites de testing que recolecta muestras de latencia, estado HTTP, tamaño de respuesta, percentil 95, transferencia estimada y pérdida de paquetes ICMP.

```bash
npm run measure:web
```

Salida:

- `test-results/web-performance.json`

Parámetros opcionales:

- `API_BASE_URL`: URL base del backend.
- `MEASURE_ENDPOINT`: endpoint a medir; por defecto `/products`.
- `MEASURE_SAMPLES`: número de solicitudes; requiere al menos `10`.
- `PING_HOST`: host utilizado para la medición ICMP.

### Flujo recomendado de validación

```bash
npm ci
npm run build
npm run test
npx playwright install chromium
npm run e2e
```

Si el backend está disponible, ejecutar adicionalmente la suite de contratos con `RUN_API_TESTS=true`.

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

### Testing

The testing strategy is divided into three independent levels:

- **Unit tests** validate Angular units without requiring the backend.
- **E2E tests** validate navigation, form validation and protected-route behavior in Chromium.
- **API contract tests** validate real HTTP responses when a backend is available.

| Level | Tooling | External dependency | Scope |
| --- | --- | --- | --- |
| Unit | Karma + Jasmine | No | Angular component and service behavior. |
| E2E | Playwright + Chromium | No, mocked catalog responses | Browser-based functional flows. |
| API contract | Playwright API Request | Yes, available backend | HTTP response and authorization contract. |

E2E suites under `e2e/`:

- `public-navigation.spec.ts`: catalog loading, product search and protected-route redirection without a session.
- `authentication-validation.spec.ts`: email/password validation, invalid submission blocking and registration navigation.
- `api-contracts.spec.ts`: product JSON response, sensitive-field checks and rejection of unauthenticated protected requests.

#### Unit tests

Focused on Angular component/service behavior and module integration using Karma/Jasmine, without requiring a running backend.

```bash
npm run test
```

#### E2E tests

Runs Playwright on Chromium to validate end-to-end frontend flows. Catalog responses are intercepted where needed so the suite remains deterministic locally.

```bash
npx playwright install chromium
npm run e2e
```

HTML report:

```bash
npm run e2e:report
```

#### Optional API contract test

The contract suite is executed explicitly because it requires an available backend. Standard local E2E runs do not depend on external network services.

PowerShell:

```powershell
$env:RUN_API_TESTS = "true"
npm run e2e -- e2e/api-contracts.spec.ts
```

Optional variable:

- `API_BASE_URL`

Expected results:

- `GET /products` returns status `200` and a JSON body.
- Responses do not contain `password`, `token` or `secret` fields.
- Unauthenticated `GET /cart` returns status `401` or `403`.

#### Web metrics

Collects HTTP/web performance evidence including latency samples, HTTP status, response size, p95 latency, estimated transfer rate and ICMP packet loss.

```bash
npm run measure:web
```

Output:

- `test-results/web-performance.json`

Optional parameters:

- `API_BASE_URL`, `MEASURE_ENDPOINT`, `MEASURE_SAMPLES` and `PING_HOST`.

Recommended validation flow:

```bash
npm ci
npm run build
npm run test
npx playwright install chromium
npm run e2e
```
