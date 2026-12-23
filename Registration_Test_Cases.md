# Registration Module - Test Cases

## Scope

This suite covers the post-login Registration dashboard shown in the shared UI reference. Registrants are created from the mobile app; the web module is used to view, filter, search, navigate, and take permitted actions on those registrations.

### Values shown in the reference

- **Tabs:** All, Basic, K.Y.C, SWB General, SWB KYC, WMSE Mapping Form, B2B Form, FPS General, FPS KYC, Verified, Rejected, Not Interested
- **Filters:** Search, State, District, Branch, Village, Registration Date, Submission Status, Verification Status, Saheli App Access, Gender, Saheli
- **Submission Status:** Pending, Submitted
- **Verification Status:** Verified, Pending
- **Saheli App Access:** Active, Inactive
- **Gender:** All, Female, Male, Other
- **Saheli:** Saheli, Super Saheli, SWB, WBC, SWB Mapping, B2B, FPS
- **Row action:** View/Verify
- **Page actions:** Sign Up Form, Download, Search, Clear

Confirm the precise data scope and destination of each tab/action against approved product requirements where the UI alone does not specify them.

## Preconditions

- User has valid credentials and permission to access the Registration module.
- Registrations exist in the system, including records across the available tabs, statuses, genders, business types, and locations.
- Use test accounts and non-production data.

## Test cases

| ID | Scenario | Type | Priority | Steps | Expected result |
|---|---|---|---|---|---|
| REG-001 | Registration dashboard opens after successful authorized login | Positive | P1 | Log in with an authorized user | User is routed to the Registration dashboard; tabs, filters, list, and actions load without an error |
| REG-002 | Registration dashboard access by role | Positive / Negative | P1 | Log in with roles that should and should not have access | Authorized roles can access permitted data/actions; unauthorized roles are denied access and do not see registration data |
| REG-003 | Dashboard list contents and columns | Positive | P1 | Open the All tab | List displays the expected columns: FMID, Name, Phone, State, District, Branch, Village, Submission status, Verification status, Business Name, Saheli App Access, and Actions |
| REG-004 | Records originate from mobile registration | Positive | P1 | Create/submit a registration using the mobile app test flow, then open or refresh the web dashboard | The submitted registrant appears in the appropriate dashboard list with matching data and current statuses |
| REG-005 | Select each registration tab | Positive | P1 | Select All, Basic, K.Y.C, SWB General, SWB KYC, WMSE Mapping Form, B2B Form, FPS General, FPS KYC, Verified, Rejected, and Not Interested one at a time | Selected tab is visibly active; its list reflects the records for that tab/category; switching tabs does not display stale results from the prior tab |
| REG-006 | Default tab and initial list | Positive | P2 | Open the dashboard in a new session | The documented default tab is active and the corresponding records load; no unintended filter is applied |
| REG-007 | Search using a full FMID | Positive | P1 | Enter an existing FMID in Search and select Search | The matching registration is displayed; unrelated records are excluded |
| REG-008 | Search using a partial FMID or name | Positive / Edge | P1 | Search using a valid partial identifier or name | Matching records are returned according to the supported partial-search behavior |
| REG-009 | Search using phone number | Positive | P1 | Search using an existing phone number | The matching registration is returned and the displayed phone corresponds to the searched value |
| REG-010 | Search with no matching value | Negative | P1 | Search using a value that does not exist | Empty state or no-results message is shown; stale prior results are not presented as matches |
| REG-011 | Search input edge cases | Edge | P2 | Search with leading/trailing spaces, mixed letter case, special characters, and an empty value | Input is handled safely and consistently; no crash or misleading result occurs |
| REG-012 | Filter by State | Positive | P1 | Select a State and apply Search | Every displayed record belongs to the selected State |
| REG-013 | Filter by District | Positive / Edge | P1 | Select a State, then a District; apply Search | Results belong to the selected District and State; District choices are appropriate to the selected State |
| REG-014 | Filter by Branch | Positive / Edge | P1 | Select State and District, then Branch; apply Search | Results match the selected Branch and parent location filters |
| REG-015 | Filter by Village | Positive / Edge | P1 | Select State, District, Branch, and Village; apply Search | Results match the selected Village and parent location filters |
| REG-016 | Change parent location after selecting a child | Edge | P1 | Select State/District/Branch/Village, then change a parent selection | Invalid child selections are cleared or refreshed; results do not combine incompatible location values |
| REG-017 | Filter by Registration Date | Positive / Negative / Edge | P1 | Select a date or date range supported by the control and apply Search; also test no matching date and boundary dates | Results match the selected date criteria; invalid or reversed ranges are prevented or clearly reported |
| REG-018 | Filter by Submission Status | Positive | P1 | Select Pending, search; then select Submitted and search | Each result has the selected submission status; switching the value refreshes the displayed results |
| REG-019 | Filter by Verification Status | Positive | P1 | Select Verified, search; then select Pending and search | Each result has the selected verification status; switching the value refreshes the displayed results |
| REG-020 | Filter by Saheli App Access | Positive | P1 | Select Active, search; then select Inactive and search | Each result's Saheli App Access matches the selected value |
| REG-021 | Filter by Gender | Positive | P1 | Select All, Female, Male, and Other one at a time; apply Search | All shows records across genders; each specific value returns only records of that gender |
| REG-022 | Filter by Saheli/business type | Positive | P1 | Select Saheli, Super Saheli, SWB, WBC, SWB Mapping, B2B, and FPS one at a time; apply Search | Results correspond to the selected Saheli/business type; displayed Business Name is consistent with the record |
| REG-023 | Combine multiple filters | Positive | P1 | Combine search text with State, District, Branch, Village, Registration Date, Submission Status, Verification Status, App Access, Gender, and Saheli filters as applicable | Results satisfy all selected criteria together; no record outside the combined criteria is displayed |
| REG-024 | Search with filters that yield no results | Negative | P1 | Select valid but mutually restrictive filters and apply Search | No-results state is displayed clearly; results from a previous search are not left visible as if current |
| REG-025 | Clear filters and search | Positive | P1 | Apply several filters and a search term, then select Clear | Search and filter controls reset to their default values; list returns to the expected unfiltered result set |
| REG-026 | Search and Clear button behavior | Positive / UX | P2 | Enter/select criteria; use Search; then use Clear; verify keyboard activation where supported | Search applies the entered criteria; Clear resets criteria and results; buttons are operable and give clear feedback |
| REG-027 | Navigate using each tab | Positive | P1 | Click every tab in turn and use browser Back/Forward if supported | Each tab opens the correct list/view; navigation state and active-tab indication remain consistent |
| REG-028 | Sign Up Form button navigation | Positive | P1 | Select Sign Up Form | The expected Sign Up Form page/view opens; it is distinct from the registrant list and loads without an error |
| REG-031 | View/Verify navigation for a row | Positive | P1 | Select View/Verify for a known registrant | The correct registrant's detail or verification view opens; FMID and displayed identity/details match the selected row |
| REG-032 | Open Sign Up Form and visit registration tabs | Positive | P1 | Select Sign Up Form, return to Registration, and select each dashboard tab | Sign Up Form opens; Registration returns successfully; each tab becomes active and can be selected |
| REG-036 | Pagination with active filters | Positive | P2 | Apply filters that produce multiple pages, then move between pages | Every page retains the active criteria; records are not duplicated or omitted across pages |
| REG-043 | Navigate first, second, and last pagination pages | Positive / Edge | P1 | Start on the first page, select page 2, then select the last available page | The active page indicator and displayed records update to the selected page |
| REG-037 | Scrollable table and row action alignment | Positive / UX | P2 | Scroll the list vertically and horizontally if available; use View/Verify on a visible row | Headers/data remain understandable; row action still targets the correct row; scrolling does not misalign data |
| REG-038 | Empty, loading, and service-error states | Negative / Resilience | P1 | Open the dashboard with no records; simulate a slow or failed list request in a test environment | Loading, empty, and error states are distinct and clear; failure is not shown as a successful empty result; retry works if supported |
| REG-039 | Handle rapid tab/filter changes | Edge | P2 | Rapidly switch tabs and change filters while results are loading | Final results match the last selected tab/criteria; late responses do not overwrite newer results |
| REG-040 | Registration data confidentiality | Security | P1 | Use an account with restricted access and try to view/download records outside its permitted scope | Restricted registrant information is not exposed through the list, detail navigation, search, or download |
| REG-041 | Change a registrant's Saheli App Access | Positive / Edge | P1 | On a row where the access switch is enabled for the current user, change Active to Inactive and back to Active | The selected row's access state updates correctly, is saved, and remains correct after refresh; other rows are unchanged |
| REG-042 | Saheli App Access switch permission and failure handling | Negative / Resilience | P1 | Use a read-only/unauthorized role or simulate a failed update, then attempt to change the row switch | Unauthorized changes are blocked; failed changes show an error and do not falsely persist a changed state |

## Execution notes

- Confirm whether tabs are registration-form sections, workflow statuses, or both; expected records for each tab should follow the product's mapping.
- Confirm search matching rules (exact/partial and searchable columns), date-range behavior, export format/scope, and the exact destination of each navigation action.
- Prepare known test records for each status, gender, Saheli/business type, and location value so filter results can be verified.
- Record actual results, evidence, and defects against each test-case ID.
- The Playwright cases for REG-040, REG-041, and REG-042 are gated by dedicated test data/credentials. Configure `TEST_RESTRICTED_PHONE`, `TEST_RESTRICTED_PASSWORD`, `TEST_RESTRICTED_FMID`, and `TEST_ACCESS_FMID` only with approved test accounts and disposable records.
- REG-036 can use `TEST_PAGINATION_STATE` to select a state with multiple result pages. REG-038 requires `TEST_REGISTRATION_API_PATTERN` to match the registration-list API path so only that request is failed.
