# Requirements

Application under test: **Toolshop (Practice Software Testing), Sprint 5**, https://practicesoftwaretesting.com

There is no official specification. Requirements are derived from observed behaviour and verified on the live site (2026-12-13). Requirements describe behaviour in general; exact messages go in the test cases' expected results.

## Authentication (login)

| ID | Area | Requirement | Priority |
| --- | --- | --- | --- |
| REQ-AUTH-01 | Authentication | A registered customer can log in with a valid email and password and is taken to their account page. | High |
| REQ-AUTH-02 | Authentication | An admin user can log in and is taken to the admin dashboard, not the customer account page. | High |
| REQ-AUTH-03 | Authentication | Login is refused for invalid credentials (wrong password or unregistered email); an error is shown and the user stays on the login page. | High |
| REQ-AUTH-04 | Authentication | The login form validates its fields before submitting: email and password are required, and the email must be in a valid format. | Medium |
| REQ-AUTH-05 | Authentication | A logged-in user can sign out, after which they are no longer logged in. | High |

## Future (out of scope for this phase)

- Registration (`/auth/register`)
- Forgot password
- Account lockout after repeated failed logins
- Social sign-in (Google) and two-factor authentication (TOTP)

---

## Archived: Sauce Demo and JSONPlaceholder (learning phase)

Kept for traceability. These requirements belong to the learning phase and will be removed together with their tests once the Toolshop equivalents exist.

<!-- Paste the existing REQ-LOGIN-xx and REQ-API-POSTS-xx rows here, unchanged. -->
