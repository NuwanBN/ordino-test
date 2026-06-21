---
feature: login
status: approved
version: 1
---

# Login

# Intent

Verify that a standard user can sign in from a fresh session and reach the authenticated inventory page.

# Persona

users.standard

# Acceptance Criteria

- [ ] AC-1: A standard user can log in and reach the inventory page

# Scenarios
## Successful Login [AC-1]

- Given a fresh browser session at `BASE_URL`
- When the user enters valid credentials and submits the login form
- Then the inventory page is visible

# Out of Scope

- Invalid login errors
- Locked-out users
- Logout
