# SweetLust

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.16.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

Install the browser once and run the frontend tests with:

```bash
npx playwright install chromium
npm run e2e
```

The API contract tests use the production backend by default. Enable them explicitly:

```powershell
$env:RUN_API_TESTS = "true"
npm run e2e -- e2e/api-contracts.spec.ts
```

You can override the API destination with `API_BASE_URL` when required.

To collect the practice metrics against the production API (20 ICMP packets and 10 HTTP requests by default):

```powershell
$env:MEASURE_ENDPOINT = "/products"
npm run measure:web
```

The JSON evidence is written to `test-results/web-performance.json`. Do not use production credentials or personal data in these tests.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
