# QualityIQ

![Playwright Tests](https://github.com/devanshbhandari07/QualityIQ/actions/workflows/playwright.yml/badge.svg)

QualityIQ is a QA automation portfolio project built with **Playwright and TypeScript**. It brings together UI testing, API testing, CI/CD and machine-readable test reporting in one workflow, modelled on an industry test process.

## What it tests
| Area | Application | Coverage |
| --- | --- | --- |
| UI | [Sauce Demo](https://www.saucedemo.com/) | Login: a valid user reaches the Products page |
| API | [JSONPlaceholder](https://jsonplaceholder.typicode.com/) | `GET /posts/1`: status code, data correctness and response fields |

Every test runs in **Chromium, Firefox and WebKit**.

## Tech stack
- Playwright Test with TypeScript
- GitHub Actions for CI
- HTML and JSON reporters

## Run it locally
Requires Node.js 18 or later.

```bash
npm ci                                    # install dependencies
npx playwright install                    # download browsers
npx playwright test                       # run all tests in all browsers
npx playwright test --project=chromium    # run in Chromium only
npx playwright show-report                # open the HTML report
```

## Continuous integration
GitHub Actions runs the full suite on a clean Ubuntu machine:
- on every pull request into `main` and every push to `main`
- nightly at 02:00 UTC (scheduled regression run)
- on demand from the Actions tab

Each run saves the HTML report and a JSON results file (`results.json`) as artifacts for 30 days. The JSON results are collected as data for a planned quality dashboard.

## Project structure
```text
.github/workflows/playwright.yml   CI workflow
docs/test-strategy.md              Test strategy
tests/ui/                          UI tests
tests/api/                         API tests
playwright.config.ts               Browsers, reporters, retries
```

## Way of working
- One branch and pull request per change; CI must pass before merging.
- Commit messages follow Conventional Commits (`feat:`, `test:`, `docs:`, `chore:`).
- See the [test strategy](docs/test-strategy.md) for scope, risks and exit criteria.

## Roadmap
- Page Object Model and further UI journeys (products, cart, checkout)
- Negative and boundary API tests, schema validation, mocked failures
- Accessibility checks and a Jenkins pipeline
- Power BI quality dashboard from collected run results

## Author
Devansh Bhandari, QA engineer, London