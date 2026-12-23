# QA Automation Estimate - Post-Login Modules

## Management summary

| Measure | Estimate |
|---|---:|
| Scope | Study + test-case design + Playwright UI automation + execution/retest |
| Modules | 15 |
| Module effort | 192 hours |
| Shared framework and project setup | 12 hours |
| Cross-module regression and end-to-end checks | 12 hours |
| Baseline total | 216 hours / 36 working days |
| Planning contingency (20%) | 43.2 hours / 7.2 working days |
| Recommended commitment | About 259.2 hours / 43.2 working days (plan for 44) |
| Capacity | One engineer, 6 focused hours per working day |
| Calendar duration | About 9 working weeks, assuming a 5-day work week and timely access/feedback |

The estimate is an initial planning baseline based on module names, the Registration dashboard screenshot, and the current Playwright project. It is not a committed delivery date until the remaining screens, workflows, roles, and acceptance criteria are reviewed.

## Estimate by module

All figures are person-hours. "Study" includes learning the module's domain concepts and reviewing its workflows, terminology, roles, and test data. "Execution" includes running the automated tests, checking results, and a first round of defect retest.

| # | Module | Study / concepts | Test-case design | Playwright automation | Execution / retest | Total hours | Working days |
|---:|---|---:|---:|---:|---:|---:|---:|
| 1 | Login | 1 | 1 | 3 | 1 | 6 | 1.0 |
| 2 | Registration dashboard | 2 | 3 | 6 | 2 | 13 | 2.2 |
| 3 | User management | 2 | 2 | 5 | 2 | 11 | 1.8 |
| 4 | Lead management | 3 | 3 | 7 | 2 | 15 | 2.5 |
| 5 | MAT journey | 3 | 3 | 8 | 2 | 16 | 2.7 |
| 6 | Order management | 3 | 3 | 8 | 2 | 16 | 2.7 |
| 7 | Survey | 2 | 2 | 6 | 2 | 12 | 2.0 |
| 8 | LMS | 3 | 2 | 7 | 2 | 14 | 2.3 |
| 9 | Warehouse | 3 | 3 | 8 | 2 | 16 | 2.7 |
| 10 | Product management | 2 | 2 | 6 | 2 | 12 | 2.0 |
| 11 | Stock management | 3 | 3 | 8 | 2 | 16 | 2.7 |
| 12 | Banner | 1 | 1 | 3 | 1 | 6 | 1.0 |
| 13 | Wallet | 3 | 3 | 7 | 2 | 15 | 2.5 |
| 14 | Coupon | 2 | 2 | 6 | 2 | 12 | 2.0 |
| 15 | Reports and download | 2 | 2 | 6 | 2 | 12 | 2.0 |
|  | **Module subtotal** | **35** | **35** | **94** | **28** | **192** | **32.0** |

## New concepts and study focus

These are learning/review topics to confirm with the product owner or a subject-matter expert. The study effort is already included in the module estimate above.

| Module | Concepts / workflows to understand before test design |
|---|---|
| Login | Authentication, session lifecycle, role-based landing page, invalid login and logout behavior |
| Registration dashboard | Mobile-originated records, form tabs, submission and verification statuses, filters, search, row actions, app-access toggle, export |
| User management | User lifecycle, role/permission matrix, activation/deactivation, uniqueness, access boundaries |
| Lead management | Lead lifecycle, assignment/ownership, follow-up states, duplicate rules, conversion to later stages |
| MAT journey | Product-specific meaning of MAT, journey stages, eligibility/business rules, transitions, incomplete and rejected journeys |
| Order management | Order lifecycle, status transitions, cancellation/edit rules, totals, fulfillment dependencies |
| Survey | Survey configuration, question types, required answers, response submission, edit/duplicate rules |
| LMS | Course/content structure, enrollment, progress/completion, assessment and certificate rules if applicable |
| Warehouse | Warehouse/location hierarchy, receiving and dispatch workflows, permissions, inventory dependencies |
| Product management | Product attributes, category/variant rules, create/update/retire lifecycle |
| Stock management | Stock movements, adjustments, availability, reconciliation, low/negative-stock rules |
| Banner | Placement, content/image constraints, active dates, publish/unpublish behavior |
| Wallet | Balance and transaction lifecycle, credits/debits, limits, reversal and audit behavior |
| Coupon | Eligibility, validity window, usage limits, stacking, redemption and expiry rules |
| Reports and download | Report filters, date ranges, aggregation/reconciliation, export format, file contents and access rules |

## Shared effort outside individual modules

| Work item | Estimate | Includes |
|---|---:|---|
| Project/framework readiness | 12 hours / 2 days | Review existing Playwright setup; establish reusable login/session and page-object patterns; environment configuration; test data and cleanup approach; stable reporting and failure evidence |
| Cross-module regression | 12 hours / 2 days | Validate key end-to-end paths across modules, shared navigation/roles, regression run, and final results summary |
| **Shared subtotal** | **24 hours / 4 days** |  |

## Planning assumptions

- One engineer contributes six focused hours per working day; the schedule assumes a five-day work week.
- Work is performed sequentially by one person, with no parallel automation engineer.
- Testing is UI-focused with Playwright and the existing project setup; this is not a performance, penetration, or full API test estimate.
- Chrome desktop is the initial browser target, consistent with the current project configuration.
- Login, role access, representative test users, stable test data, and a non-production environment are available.
- Product owners/SMEs can explain business rules and expected outcomes promptly.
- Each module is assumed to have a manageable first-pass scope of its core positive, negative, and important boundary scenarios—not exhaustive combinatorial testing.
- Estimates include a first execution and limited defect retest; repeated fix cycles, major application changes, and environment outages are excluded.
- No production data or real customer contact details are used.

## Risks that can change the estimate

- MAT is not expanded or defined in the supplied module list; its workflow and rules must be clarified.
- The screenshot provides detailed context only for the Registration dashboard. Other module names do not establish their page count or complexity.
- Complex role matrices, multi-step approvals, financial reconciliation, file handling, exports, integrations, or unstable test environments may increase effort.
- Missing test IDs/accessibility labels, changing UI, unavailable test data, or lack of test-environment permissions may slow reliable automation.
- New requirements, additional browsers, mobile/responsive coverage, API setup, CI pipeline work, or extensive historical data validation are outside this baseline.

## Recommended delivery checkpoints

1. **Discovery and pilot:** Confirm roles, test environment, module workflows, and acceptance criteria; implement Login and Registration as the pilot. Review actual effort before committing to the remaining modules.
2. **Module delivery:** For each module, review workflows, approve test cases, automate agreed scenarios, run them, and report defects/results.
3. **Integrated regression:** Run cross-module workflows, resolve automation instability, and share the final coverage and execution summary.

After the Login and Registration pilot, revise the remaining estimate using actual automation speed and confirmed module complexity. The 20% planning contingency is intended to absorb ordinary uncertainty, not substantial scope expansion.
