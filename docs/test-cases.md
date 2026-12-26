# Test cases

Application under test: **Toolshop (Practice Software Testing), Sprint 5**, https://practicesoftwaretesting.com
Expected results verified on the live site on 2026-12-13, except where marked "verify".

## Test data (Toolshop demo accounts)

| Role | Name | Email | Password |
| --- | --- | --- | --- |
| Admin | John Doe | admin@practicesoftwaretesting.com | welcome01 |
| Customer | Jane Doe | customer@practicesoftwaretesting.com | welcome01 |
| Customer | Jack Howe | customer2@practicesoftwaretesting.com | welcome01 |
| Customer | Bob Smith | customer3@practicesoftwaretesting.com | pass123 |

Note: these accounts are shared by everyone who uses the public site. Use **customer2** for negative tests (wrong password) so repeated failures never affect the customer account used by the happy-path tests.

## Authentication (login)

Login page: `/auth/login`. All locators use `data-test` attributes.

| ID | Title | Requirement | Priority | Preconditions | Steps | Expected result | Automated | Tags |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-AUTH-001 | Customer logs in with valid credentials | REQ-AUTH-01 | High | Logged out; customer account exists | 1. Open `/auth/login` 2. Enter customer email and password 3. Click Login | URL is `/account`; page title (`page-title`) is "My account"; user menu (`nav-menu`) shows "Jane Doe" | Planned | @smoke @regression @ui |
| TC-AUTH-002 | Admin logs in and lands on the dashboard | REQ-AUTH-02 | High | Logged out; admin account exists | 1. Open `/auth/login` 2. Enter admin email and password 3. Click Login | URL is `/admin/dashboard`; page title (`page-title`) is "Sales over the years" | Planned | @smoke @regression @ui |
| TC-AUTH-003 | Login refused with wrong password | REQ-AUTH-03 | High | Logged out; customer2 account exists | 1. Open `/auth/login` 2. Enter customer2 email and a wrong password 3. Click Login | Error (`login-error`) shows "Invalid email or password"; URL stays `/auth/login` | Planned | @regression @ui |
| TC-AUTH-004 | Login refused for unregistered email | REQ-AUTH-03 | Medium | Logged out | 1. Open `/auth/login` 2. Enter an email with no account (e.g. `nobody@example.com`) and any password 3. Click Login | Error (`login-error`) shows "Invalid email or password"; URL stays `/auth/login` | Planned | @regression @ui |
| TC-AUTH-005 | Empty form shows required-field errors | REQ-AUTH-04 | Medium | Logged out | 1. Open `/auth/login` 2. Leave both fields empty 3. Click Login | `email-error` shows "Email is required"; `password-error` shows "Password is required"; URL stays `/auth/login` | Planned | @regression @ui |
| TC-AUTH-006 | Invalid email format is rejected | REQ-AUTH-04 | Medium | Logged out | 1. Open `/auth/login` 2. Enter `notanemail` in Email 3. Click Login | `email-error` shows "Email format is invalid" | Planned | @regression @ui |
| TC-AUTH-007 | Logged-in user can sign out | REQ-AUTH-05 | High | Logged in as customer | 1. Open the user menu (`nav-menu`) 2. Click Sign out (`nav-sign-out`) | User is logged out: Sign in link (`nav-sign-in`) is visible and the user menu is gone. Verify: landing URL after sign-out | Planned | @regression @ui |

---

## Archived: Sauce Demo and JSONPlaceholder (learning phase)

Kept for traceability. These test cases are still automated in `tests/ui/login.spec.ts` and `tests/api/posts.spec.ts` and will be removed once the Toolshop equivalents exist.

<!-- Paste the existing TC-LOGIN-001..006 and TC-API-POSTS-xxx rows here, unchanged. -->
