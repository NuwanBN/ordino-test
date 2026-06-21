---
feature: sample-flow
status: approved
version: 1
---

# Sample Flow

# Intent

Verify that the recorded GrubCENTER sample flow can sign in and reach the welcome dashboard.

# Acceptance Criteria

- [ ] AC-1: User can complete the recorded sample flow and see the welcome dashboard

# Scenarios

## Recorded Sample Flow [AC-1]

- Given a fresh browser session at the recorded GrubCENTER base URL
- When the user signs in with configured credentials
- Then the welcome dashboard is visible

# Out of Scope

- Negative login validation
- Navigation beyond the recorded welcome dashboard
