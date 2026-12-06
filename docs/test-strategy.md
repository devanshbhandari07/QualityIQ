# QualityIQ Test Strategy

## 1. Purpose
QualityIQ is a portfolio QA automation project that brings UI testing, API testing, CI/CD and test reporting together in one workflow modelled on an industry test process. This strategy describes what is tested, how, and how results are reported.

## 2. Scope
### In scope
- **UI:** login on [Sauce Demo](https://www.saucedemo.com/) (valid user reaches the Products page).
- **API:** `GET /posts/1` on [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (status code, response body and fields).
- **Cross-browser:** every test runs in Chromium, Firefox and WebKit.

### Out of scope
- Performance, load and security testing.
- Real payments or personal data.
- Requirements-based testing against official specifications: both applications are public demo sites without product documentation, so expected behaviour is taken from observed, known-good responses.

## 3. Test approach
- **UI end-to-end tests** simulate real user journeys in the browser, using user-facing locators (role, placeholder, test id) for stability.
- **API tests** check the service directly, which is faster and more stable than going through the UI.
- **Assertions** cover status, data correctness and response shape, so a test fails when behaviour is wrong, not only when a page crashes.
- Every new test is run once in a failing state to prove it can detect a defect.

## 4. Tools and environments
- Playwright with TypeScript.
- Git and GitHub, with one feature branch and pull request per change.
- GitHub Actions on a clean Ubuntu machine for every run.
- Local runs on Windows (VS Code) during development.

## 5. Test data
- Public demo credentials (`standard_user`) and public test API data.
- No real personal, payment or confidential data is used or stored.

## 6. Risks and mitigations
| Risk | Mitigation |
| --- | --- |
| Third-party demo sites change or go offline | Nightly run detects it early; failures are triaged before being treated as defects |
| Flaky tests | Up to 2 retries on CI; retries are recorded in the JSON results so flaky tests are visible |
| Locator changes on the page | User-facing locators and test ids instead of CSS or XPath |
| Public repository | No secrets or personal data in code, config or test output |

## 7. Entry and exit criteria
- **Entry:** a change is pushed to a feature branch and a pull request into `main` is opened.
- **Exit:** all CI checks pass on the pull request before it is merged.

## 8. Reporting
- HTML report and JSON results (`results.json`) saved as GitHub Actions artifacts for 30 days.
- CI runs on every pull request into `main`, on every push to `main`, nightly at 02:00 UTC, and on demand.

## 9. Planned
- Page Object Model and further UI journeys (products, cart, checkout).
- Negative and boundary API tests, schema validation and mocked failure scenarios (4xx, 5xx, timeouts).
- Accessibility checks and a Jenkins pipeline.
- A Power BI quality dashboard built from the collected JSON results.