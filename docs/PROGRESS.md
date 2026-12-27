# QualityIQ progress tracker

Status of the QualityIQ test automation project: what has been delivered, what is in progress and what is planned.

Last updated: 26 December 2026

## Summary

| Release | Focus | Target | Status |
| --- | --- | --- | --- |
| V1 Core | Playwright UI + API framework, CI, test management, test data, database checks, dashboard | 5 Dec 2026 to early Jan 2027 | In progress |
| V2 Intelligence | Run-history database, flaky-test and risk analysis, risk-ranked regression | Jan to Feb 2027 | Planned |
| V3 Autonomous | AI-assisted test generation from user stories, failure investigation, evaluation | Feb to Mar 2027 | Planned |

## Current test coverage

| Area | Application | Test cases | Automated | Browsers |
| --- | --- | --- | --- | --- |
| UI: authentication | Toolshop (local Docker) | TC-AUTH-001 to 007 | 7 of 7 | Chromium, Firefox, WebKit |
| UI: login (learning phase) | Sauce Demo | TC-LOGIN-001 to 006 | 6 of 6 | Chromium, Firefox, WebKit |
| API (learning phase) | JSONPlaceholder | TC-API-POSTS-001 | 1 of 1 | Chromium, Firefox, WebKit |

Total: 14 automated tests, 42 runs per pipeline execution (14 tests x 3 browsers).

## V1 Core

### Done
- [x] Playwright + TypeScript project, GitHub repository, branch-per-change workflow (5 Dec)
- [x] First UI and API tests (6 Dec)
- [x] GitHub Actions CI: on pull requests, pushes to `main`, nightly at 02:00 UTC and on demand (6 Dec)
- [x] HTML and JSON reporters; results saved as CI artifacts (6 Dec)
- [x] Test strategy and README (6 Dec)
- [x] Branch protection on `main`: pull request and passing CI required (7 Dec)
- [x] Requirements and test case register with IDs, priorities, tags and traceability (7 Dec)
- [x] Page Object Model (8 Dec)
- [x] Sauce Demo login suite, 6 test cases (13 Dec)
- [x] Moved the application under test to the Toolshop (Practice Software Testing) (13 Dec)
- [x] Manual accessibility review of the Toolshop login page, 11 checks, 2 findings (16 Dec)
- [x] Toolshop authentication suite, 7 test cases, with `LoginPage`, `AccountPage` and `DashboardPage` page objects (20 Dec)
- [x] Diagnosed CI failures with Playwright traces: Cloudflare bot protection blocking CI traffic, and a shared demo account locked by repeated negative tests (20 Dec)
- [x] Toolshop running locally in Docker with a seeded database (21 Dec)
- [x] Configurable environment: `BASE_URL`, defaulting to the local Toolshop (26 Dec)
- [x] CI starts its own Toolshop in Docker, seeds a fresh database and waits for readiness before testing (26 Dec)
- [x] On-failure diagnostics in CI: container status and logs (26 Dec)
- [x] Test data file for accounts and invalid login inputs; negative test moved to a separate account (26 Dec)

### In progress
- [ ] Create a fresh user through the Toolshop API for tests that need their own account (explored in Postman, automated in Playwright)
- [ ] TC-AUTH-008: account locks after repeated failed logins

### Next
- [ ] API test suite for the Toolshop API (status codes, response data, negative and boundary cases)
- [ ] Database checks with SQL against the Toolshop database (MariaDB)
- [ ] Automated accessibility checks with `@axe-core/playwright`
- [ ] Further UI journeys: products, cart, checkout
- [ ] Mocked failures with `page.route()`
- [ ] Jenkins pipeline alongside GitHub Actions
- [ ] Keep CI results beyond the 30-day artifact retention
- [ ] Power BI quality dashboard from collected run results
- [ ] Retire or archive the Sauce Demo and JSONPlaceholder learning-phase tests

## V2 Intelligence (planned)
- [ ] Run-history database built from the JSON results
- [ ] Flaky-test detection and reporting
- [ ] Risk scoring and risk-ranked regression selection
- [ ] Small machine-learning model compared against a transparent baseline

## V3 Autonomous (planned)
- [ ] AI test generator: user story, Gherkin scenarios, human review, Playwright tests with IDs and tags
- [ ] Gap finding: flag vague requirements and suggest missing test cases
- [ ] Evaluation against the Toolshop's seeded-bug version
- [ ] Failure investigator for CI runs

## Known issues and risks

| Issue | Impact | Status |
| --- | --- | --- |
| Toolshop `web` and `cron` images are ARM-only and run under emulation in CI | Slower CI; one intermittent failure seen on 26 Dec (website refused connections, login did not complete) | Monitoring nightly runs; diagnostics step captures container status and logs on failure |
| Locally, repeated runs of the wrong-password test add up failed attempts and lock the test account | TC-AUTH-003 fails locally until the database is reseeded | Workaround: reseed (`migrate:fresh --seed`). Fix in progress: a fresh user per test, created through the API |
| Public demo sites can change or block automated traffic | Tests against public sites are unreliable in CI | Resolved for the Toolshop by running it in Docker in CI |

## Decisions
Key decisions and their reasons are recorded as the project develops:
- Playwright with TypeScript as the framework
- Layered structure: specs, page objects, test data
- GitHub Actions first, Jenkins second
- Toolshop as the single application under test (UI, API and database)
- Toolshop run in Docker locally and in CI, instead of the shared public site
- Test data created through the API where tests need their own accounts; SQL used mainly to validate data
