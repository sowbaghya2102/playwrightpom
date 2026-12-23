# User Management Module - Test Cases

## Scope

This suite covers the Users page in the admin portal. An authorized administrator can view the user list and open the Add User form to create a user. The observed list includes FM ID, user name, mobile number, gender, role, village, branch, district, registration date, allowed warehouses, territory manager, business name, latitude, longitude, and actions.

The existing Playwright Registration suite authenticates once. User Management cases run afterward in that same serial spec and reuse its authenticated page; they do not run the login flow again. Confirm lifecycle and role behavior against approved requirements before treating it as final. Do not assume that deleting users, changing one's own role, or granting permissions is supported.

## Preconditions and test data

- The test environment is available and contains no production user data.
- Prepare an administrator, a read-only user-management user, and a user with no user-management access.
- Prepare distinct user records for active, inactive, and (if supported) pending/invited states; prepare representative roles and permission sets.
- Use approved disposable mobile numbers, FM codes, and any required credentials. Avoid real personal information.
- Record the initial state of any account that a test modifies and restore it during cleanup.
- Confirm whether account creation sends notifications; route these to a safe test destination.
- For user creation, prepare a valid role/manager-role pairing, geographic hierarchy, warehouse, gender, user type, registration date, and PIN code.

## Test cases

| ID | Scenario | Type | Priority | Preconditions | Steps | Expected result |
|---|---|---|---|---|---|---|
| USR-001 | Open the Users page from the authenticated Registration session | Positive | P1 | Registration suite has authenticated an administrator | Select Users from the admin navigation | `/user-management` opens and the user list loads without a second login |
| USR-002 | Deny access to a user without module permission | Negative | P1 | Account without user-management access available | Log in as that user and navigate to User Management, including a direct URL if applicable | Access is denied; no user records or restricted actions are exposed |
| USR-003 | Restrict actions for read-only role | Positive / Negative | P1 | Read-only account available | Open the user list and inspect available actions; attempt a write action if a route or control is exposed | Permitted read access works; create, edit, role assignment, and status changes are unavailable or rejected server-side |
| USR-004 | Load the user list and verify columns | Positive | P1 | At least one user record exists | Open Users | List displays FM ID, User Name, User Mobile #, Gender, Role, Village, Branch, District, Date of Registration, Allowed Warehouse/s, Territory Manager, Business Name, Latitude, Longitude, and Actions; a data row is visible |
| USR-005 | Create a user with valid required data | Positive | P1 | Administrator; unique mobile number and FM code; valid role, manager role, geographic hierarchy, warehouse, gender, user type, registration date, and PIN code | Open Add User; complete required fields; select Create | User is created once; the new record is visible by its mobile number and its submitted values are persisted |
| USR-006 | Create a user with optional fields omitted | Positive / Edge | P2 | Optional fields are known | Leave optional fields blank and submit valid required fields | User is created if optionality is part of the requirements; omitted values display safely and do not receive misleading defaults |
| USR-007 | Create a user with each supported role | Positive | P1 | Each role is available to the administrator | Create or configure a test user for each assignable role | Each assignment is accepted only when permitted and the effective role/permissions match the approved role matrix |
| USR-008 | Reject submission with required fields missing | Negative | P1 | Administrator | Submit the create form with each required field omitted, individually and together | Submission is blocked; each missing field is identified accessibly; no partial or duplicate user is created |
| USR-009 | Validate malformed mobile number or FM code | Negative | P1 | Mobile and FM code validation rules confirmed | Submit malformed values for each supported identifier | Invalid values are rejected with a field-level message; no user is created |
| USR-010 | Validate identifier normalization | Edge | P2 | Identifier normalization rules confirmed | Submit mobile/FM code values with surrounding whitespace or formatting variations | Input is normalized or rejected consistently; normalization cannot bypass uniqueness |
| USR-011 | Reject duplicate unique identifier | Negative | P1 | Existing user with known mobile number or FM code | Attempt to create another user using the same unique identifier | Duplicate is rejected with a useful, non-sensitive message; existing user data is unchanged |
| USR-012 | Validate phone number format and boundaries | Negative / Edge | P2 | Phone field and supported formats/lengths confirmed | Test minimum/maximum supported lengths, one digit below/above, letters, symbols, and international prefix if supported | Only documented formats and lengths are accepted; invalid input is clearly reported and does not create a user |
| USR-013 | Validate text-field length boundaries | Edge | P2 | Field length constraints confirmed | For each bounded text field, submit values at the maximum and one character beyond; include leading/trailing spaces | Boundary value is handled as documented; over-limit input is prevented or clearly rejected without truncation that changes identity |
| USR-014 | Handle special characters and Unicode in names | Positive / Edge | P2 | Name fields available | Enter valid punctuation, apostrophes, hyphens, and supported Unicode characters; save and reopen the user | Supported characters persist and render correctly; input is treated as text and does not break the page |
| USR-015 | Reject unsupported or invalid role selection | Negative | P1 | Role assignment available | Submit without a required role or attempt to select a role not assignable to the administrator | Invalid assignment is blocked; role cannot be escalated through client-side manipulation or a direct request |
| USR-016 | Edit an existing user's permitted profile fields | Positive | P1 | Administrator; editable test user available | Update allowed fields and save | Changes persist after refresh; only the selected user's intended fields change |
| USR-017 | Prevent changes to immutable identifiers | Negative / Edge | P2 | Identifier immutability rules confirmed | Attempt to change a unique or immutable identifier using the UI and, where test tooling permits, a controlled request | Behavior matches documented policy; forbidden edits are rejected and do not create an inconsistent or duplicate identity |
| USR-018 | Cancel create or edit without saving | Positive / Edge | P2 | Administrator | Change form values, then cancel or navigate away | No changes persist; unsaved-change warning appears if required by the product |
| USR-019 | Activate an inactive user | Positive | P1 | Inactive test user available; administrator permitted | Activate the user and reopen/refresh the record | Status changes to active and persists; the user can access only the functionality granted by their role |
| USR-020 | Deactivate an active user | Positive | P1 | Active test user available; administrator permitted | Deactivate the user; verify the status; if safe, verify the target user's next access attempt | Status persists as inactive; access is revoked or handled according to the documented session policy |
| USR-021 | Cancel a status change | Positive / Edge | P2 | Status confirmation is supported | Start activation/deactivation and cancel the confirmation | Original status remains unchanged and no notification or side effect is triggered |
| USR-022 | Handle repeated status-change action | Edge | P2 | User already in target status | Repeat the same activation/deactivation action or submit it twice | Operation is idempotent or clearly blocked; status and notifications are not duplicated unexpectedly |
| USR-023 | Prevent unauthorized self-role or self-status changes | Negative | P1 | Administrator account is subject to self-change policy | Attempt to remove own administrative role or deactivate own account | Behavior follows approved policy; the system prevents unintended loss of all administrative access |
| USR-024 | Search by exact supported identifier | Positive | P1 | Known user record available | Search by exact user name, mobile number, or FM ID as supported | The matching user is returned; unrelated users are excluded |
| USR-025 | Search by partial text and case variation | Positive / Edge | P2 | Search behavior confirmed; matching records available | Search a partial name/identifier and vary letter case | Results follow documented matching rules; no unrelated or unauthorized user is shown |
| USR-026 | Search with no matching result | Negative | P1 | Search input available | Search for a value that does not exist | Clear empty state is shown; results from an earlier search are not presented as current |
| USR-027 | Search input boundary and special values | Edge | P2 | Search input available | Search with blank input, surrounding whitespace, long text, punctuation, and non-Latin characters | Input is handled safely and consistently; no crash, misleading match, or stale result occurs |
| USR-028 | Filter users by status and role | Positive | P1 | Users exist for multiple supported statuses and roles | Apply each available status and role filter, separately and in combination | Every result satisfies all active filters; changing or clearing filters updates the list correctly |
| USR-029 | Clear search and filters | Positive | P2 | Search and at least one filter applied | Select Clear/Reset | Search and filters return to their documented defaults and the expected default user list is restored |
| USR-030 | Sort and paginate user list | Positive / Edge | P2 | Enough users to sort and span pages | Sort supported columns; move between first, middle, and last pages | Sort order is correct and stable; pagination has no duplicate or missing records; active filters are retained |
| USR-031 | Concurrent edit conflict | Edge | P2 | Two administrator sessions; same test user | Open a user in both sessions; save different changes from each session | Conflict is detected or a documented last-write policy is applied; changes are not silently lost without appropriate feedback |
| USR-032 | Handle save timeout or service failure | Negative / Resilience | P1 | Failure simulation available in non-production | Simulate a failed create, edit, or status update | Failure is reported explicitly; UI does not show success or falsely persist the change; retry does not create duplicates |
| USR-033 | Refresh after create, edit, or status change | Positive | P1 | A successful change has been made | Refresh or revisit the user list and record | Saved values and status remain correct and consistent between list and detail views |
| USR-034 | Verify role permissions after assignment change | Positive / Negative | P1 | Test users and approved role matrix available | Change a user's role; verify permitted and prohibited module access using that user's session | Effective access matches the new role; removed permissions no longer grant access after the documented refresh/session behavior |
| USR-035 | Verify audit history for sensitive changes | Positive | P1 | Audit history is required and visible to an authorized role | Create/edit a user, change role, and activate/deactivate; inspect the audit record | Required actor, target, action, and timestamp are recorded accurately; audit data is protected from unauthorized modification |
| USR-036 | Prevent unauthorized user enumeration or data exposure | Negative | P1 | Restricted account available | Search for known users and try list/detail routes outside the account's scope | Results and details remain within authorized scope; inaccessible records do not leak through search, pagination, or direct navigation |
| USR-037 | Verify invitation or notification behavior | Positive / Edge | P2 | Notification behavior and safe test inbox confirmed | Create or update a user action that should notify; inspect delivery and retry behavior | Exactly the expected notification is sent to the intended test address; message content and link follow approved requirements |
| USR-038 | Handle long lists and rapid filter changes | Edge / Resilience | P2 | Many users available; slow responses can be simulated | Rapidly change search, filters, and pages while results load | Final displayed results correspond to the latest criteria; delayed responses do not overwrite newer results |

## Product decisions to confirm

- User identity fields, required/optional fields, normalization, uniqueness rules, and exact maximum lengths.
- Supported roles, role hierarchy, permission matrix, and whether an administrator may grant only a subset of their own permissions.
- Initial state on creation; password handling; activation/deactivation, reactivation, and session revocation behavior.
- Whether profile identifiers are editable, users may modify their own account, or user deletion is supported.
- Searchable fields, exact/partial matching, filter options, sorting, pagination, and default list scope.
- Which actions require confirmation, notifications, or audit events; audit retention and visibility requirements.
- Expected behavior for concurrent edits, retries, service failures, and stale sessions.
- Which fields are considered sensitive and may appear in lists, search results, exports, or audit history.

## Execution notes

- Treat role/permission expectations as an approved access matrix, not assumptions based on role labels.
- Keep each test isolated where possible; use unique disposable identifiers and clean up records through approved procedures.
- For failed network requests and concurrency scenarios, use a dedicated non-production environment.
- Do not test irreversible deactivation, notification delivery, or self-lockout against shared accounts.
- Capture test-case ID, account role, relevant test-data identifier, actual result, evidence, and defect reference for each execution.
- The Playwright cases live in `tests/usermgnt.spec.ts`, run after Registration, and reuse its worker-scoped authenticated page. Run `test:registration-and-usermgmt` (or its existing `test:login-and-registration` alias) to execute both suites in one worker without a second login.
- USR-002/USR-003 are skipped until dedicated no-access and read-only accounts are provisioned.
- USR-005 requires fresh, disposable values for `TEST_USER_MANAGEMENT_NAME`, `TEST_USER_MANAGEMENT_MOBILE`, `TEST_USER_MANAGEMENT_PASSWORD`, `TEST_USER_MANAGEMENT_ROLE`, `TEST_USER_MANAGEMENT_MANAGER_ROLE`, `TEST_USER_MANAGEMENT_FM_CODE`, `TEST_USER_MANAGEMENT_STATE`, `TEST_USER_MANAGEMENT_DISTRICT`, `TEST_USER_MANAGEMENT_BLOCK`, `TEST_USER_MANAGEMENT_BRANCH`, `TEST_USER_MANAGEMENT_PANCHAYAT`, `TEST_USER_MANAGEMENT_VILLAGE`, `TEST_USER_MANAGEMENT_REGISTRATION_DATE`, `TEST_USER_MANAGEMENT_WAREHOUSE`, `TEST_USER_MANAGEMENT_GENDER`, `TEST_USER_MANAGEMENT_FORM_TYPE`, and `TEST_USER_MANAGEMENT_PINCODE`. The test skips if any required value is missing.
