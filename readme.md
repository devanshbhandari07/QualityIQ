# QualityIQ

![Playwright Tests](https://github.com/devanshbhandari07/QualityIQ/actions/workflows/playwright.yml/badge.svg)

QualityIQ is a QA automation portfolio project built with **Playwright and TypeScript**. It brings together UI testing, API testing, CI/CD, test case management and machine-readable test reporting in one workflow, modelled on an industry test process.

## Application under test
The main application is the **Toolshop** ([Practice Software Testing](https://practicesoftwaretesting.com)), a realistic e-commerce demo with a web UI, a REST API (Swagger docs) and a database. Testing one product end to end (UI + API, and later the database) keeps the framework coherent.

The first learning phase used [Sauce Demo](https://www.saucedemo.com/) (UI) and [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (API). Those tests stay in the repo until their Toolshop equivalents replace them.

## What it tests
| Area | Application | Coverage | Tests |
| --- | --- | --- | --- |
| UI: authentication | Toolshop | Customer and admin login, wrong password, unregistered email, empty form, invalid email format, sign-out | TC-AUTH-001 to 007 |
| UI: login (learning phase) | Sauce Demo | Valid login, wrong password, unknown user, locked-out user, empty fields | TC-LOGIN-001 to 006 |
| API (learning phase) | JSONPlaceholder | `GET /posts/1`: status code, data and response fields | TC-API-POSTS-001 |

Every test runs in **Chromium, Firefox and WebKit**. Each automated test has a test case ID in its title and tags (`@smoke`, `@regression`, `@ui`, `@api`), and traces back to a requirement in [docs/requirements.md](docs/requirements.md) and the [test case register](docs/test-cases.md).

## Tech stack
- Playwright Test with TypeScript
- Page Object Model
- GitHub Actions for CI (with branch protection on `main`)
- HTML and JSON reporters
- Docker (local Toolshop with its own seeded database)

## Framework structure
```text
.github/workflows/playwright.yml   CI workflow
docs/requirements.md               Requirements (REQ-...)
docs/test-cases.md                 Test case register (TC-...), test data
docs/test-strategy.md              Test strategy
pages/LoginPage.ts                 Toolshop login page object
pages/AccountPage.ts               Customer "My account" page object
pages/DashboardPage.ts             Admin dashboard page object
pages/SauceDemoLoginPage.ts        Sauce Demo login page object (learning phase)
tests/ui/auth.spec.ts              Toolshop authentication tests
tests/ui/login.spec.ts             Sauce Demo login tests
tests/api/posts.spec.ts            API tests
playwright.config.ts               Browsers, baseURL, test id attribute, reporters, retries
tsconfig.json                      TypeScript settings
```
- **Page objects** hold locators and actions; **assertions stay in the tests**.
- Locators use the application's `data-test` attributes via `getByTestId` (`testIdAttribute: 'data-test'` in the config).
- `baseURL` is set in the config, so tests use relative paths (`/auth/login`, `/account`) and can be pointed at another environment by changing one line.

## Run it locally
Requires Node.js 18 or later.

```bash
npm ci                                    # install dependencies
npx playwright install                    # download browsers
npx playwright test                       # run all tests in all browsers
npx playwright test --project=chromium    # run in Chromium only
npx playwright test --grep "@smoke"       # run tests by tag
npx playwright test --grep "TC-AUTH"      # run tests by test case ID
npx playwright show-report                # open the HTML report
```

## Running the Toolshop locally with Docker
The Toolshop can run on your own machine, with its own database that is reset to known test data before a run. This avoids problems seen with the shared public site (see below).

Requires Docker Desktop (with WSL 2 on Windows).

```bash
git clone https://github.com/testsmith-io/practice-software-testing.git toolshop
cd toolshop
docker compose -f docker-compose.prod.yml up --pull missing -d
docker exec toolshop-laravel-api-1 php artisan migrate:fresh --seed
```
- Website: http://localhost:4200
- API: http://localhost:8091 (Swagger: http://localhost:8091/api/documentation)
- If the API returns HTTP 500 on a fresh setup, give Laravel write access to its storage folders (local use only):
  `docker exec -u root toolshop-laravel-api-1 sh -c "chmod -R 777 storage bootstrap/cache"`

## Continuous integration
GitHub Actions runs the full suite on a clean Ubuntu machine:
- on every pull request into `main` and every push to `main`
- nightly at 02:00 UTC (scheduled regression run on `main`)
- on demand from the Actions tab

Each run saves the HTML report and a JSON results file (`results.json`) as artifacts for 30 days. The JSON results are collected as data for a planned quality dashboard. `main` is protected: changes go through a pull request, and the CI check must pass before merging.

### Known issue: public site in CI
On the public Toolshop, three authentication tests (TC-AUTH-001, 002 and 007) fail in GitHub Actions because the site's Cloudflare bot protection shows a "Performing security verification" page to data-centre traffic, so the account pages never load. The cause was found from the Playwright trace screenshot. Repeated wrong-password runs against the shared demo account also caused it to be locked.

These tests are skipped in CI only (`test.skip(!!process.env.CI, ...)`) and still run locally. The fix in progress is to run the Toolshop in Docker inside the pipeline, seed a fresh database for every run, and point the tests at `localhost`.

## Way of working
- One branch and pull request per change; CI must pass before merging.
- Commit messages follow Conventional Commits (`feat:`, `test:`, `docs:`, `refactor:`, `chore:`).
- Test cases are written and reviewed in the register before they are automated.
- See the [test strategy](docs/test-strategy.md) for scope, risks and exit criteria.

## Roadmap
**V1 Core**
- Run the Toolshop in Docker inside CI and remove the CI skips
- Test data file and a dedicated account for negative tests; account lockout test case
- Further UI journeys (products, cart, checkout) and an API client for the Toolshop API
- Negative and boundary API tests, schema validation, mocked failures
- Accessibility checks (`@axe-core/playwright`) and a Jenkins pipeline
- Power BI quality dashboard from collected run results

**V2 Intelligence:** run-history database, flaky-test and risk analysis, risk-ranked regression.

**V3 Autonomous:** AI-assisted test generation from user stories (user story, Gherkin, human review, Playwright tests), with evaluation against seeded bugs.

Current status and checklist: see the [progress tracker](docs/PROGRESS.md).

## Author
Devansh Bhandari, QA engineer, London