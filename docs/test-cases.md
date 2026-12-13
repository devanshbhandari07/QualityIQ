# QualityIQ Test Case Register

Each test case traces to a requirement in [requirements.md](requirements.md). Automated tests use the test case ID in their title.

| ID | Title | Requirement | Priority | Preconditions | Steps | Expected result | Automated | Tags |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-LOGIN-001 | Valid user can log in | REQ-LOGIN-01 | High | Login page open | 1. Enter `standard_user`<br>2. Enter `secret_sauce`<br>3. Click Login | URL contains `inventory`; page title is "Products" | Yes | @smoke @regression @ui |
| TC-LOGIN-002 | Login refused with wrong password | REQ-LOGIN-02 | High | Login page open | 1. Enter `standard_user`<br>2. Enter a wrong password<br>3. Click Login | Stays on login page; error "Epic sadface: Username and password do not match any user in this service" | Yes | @regression @ui |
| TC-LOGIN-003 | Login refused with unknown username | REQ-LOGIN-02 | High | Login page open | 1. Enter an unknown username<br>2. Enter `secret_sauce`<br>3. Click Login | Stays on login page; error "Epic sadface: Username and password do not match any user in this service" | Yes | @regression @ui |
| TC-LOGIN-004 | Locked-out user cannot log in | REQ-LOGIN-03 | High | Login page open | 1. Enter `locked_out_user`<br>2. Enter `secret_sauce`<br>3. Click Login | Stays on login page; error "Epic sadface: Sorry, this user has been locked out." | Yes | @regression @ui |
| TC-LOGIN-005 | Login refused with empty username | REQ-LOGIN-04 | Medium | Login page open | 1. Leave username empty<br>2. Enter any password<br>3. Click Login | Error "Epic sadface: Username is required" | Yes | @regression @ui |
| TC-LOGIN-006 | Login refused with empty password | REQ-LOGIN-04 | Medium | Login page open | 1. Enter `standard_user`<br>2. Leave password empty<br>3. Click Login | Error "Epic sadface: Password is required" | Yes | @regression @ui |
| TC-API-POSTS-001 | GET existing post returns the post | REQ-API-POSTS-01 | High | API reachable | 1. Send GET `/posts/1` | Status 200; `id` is 1; body has `userId`, `title`, `body` | Yes | @smoke @regression @api |
| TC-API-POSTS-002 | GET missing post returns 404 | REQ-API-POSTS-02 | Medium | API reachable | 1. Send GET `/posts/99999` | Status 404 | No | @regression @api |