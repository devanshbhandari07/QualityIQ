# QualityIQ Requirements

Requirements are derived from the observed behaviour of the demo applications, as no official specifications are available.

| ID | Area | Requirement | Priority |
| --- | --- | --- | --- |
| REQ-LOGIN-01 | Login | A registered user with valid credentials can log in and is taken to the Products page. | High |
| REQ-LOGIN-02 | Login | When a user enters an invalid username or password, login is refused and an error message is shown. | High |
| REQ-LOGIN-03 | Login | A locked-out user cannot log in and is shown a message saying the account is locked. | High |
| REQ-LOGIN-04 | Login | Login is refused with an error message when the username or password is left empty. | Medium |
| REQ-API-POSTS-01 | API: Posts | Requesting an existing post returns status 200 with the post's id, userId, title and body. | High |
| REQ-API-POSTS-02 | API: Posts | Requesting a post that does not exist returns status 404. | Medium |