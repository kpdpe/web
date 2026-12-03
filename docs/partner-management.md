# Partner Management

Operations relationship workspace: Overview → All Partners → Follow-ups & Renewals → Needs Attention → Partner Details. The existing Partners dashboard tile opens `/operations/partners`.

| Need                                                 | Existing source                                                             | Decision                                                                                              |
| ---------------------------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Partnership identity/contact/owner                   | BusinessDevelopment opportunity with kind=partnership                       | Extend the same record; no duplicate directory or copied contact                                      |
| Editor, filters, grid, drawer, history               | BusinessDevelopmentPage, PlatformRecordsState, shared Operations components | Route-configured partner mode; preserve Business Development defaults                                 |
| Status                                               | Opportunity sales stage is not partner lifecycle                            | Add explicit partner_status; never infer Active from Won                                              |
| Partner categorization, agreement reference, renewal | No persisted equivalent found                                               | Add optional fields to existing opportunity contract; backward-compatible merge on save               |
| Persistence and audit                                | BusinessDevelopmentRecords and WriteTransaction                             | Reuse table, handler, version checks, atomic history; no new endpoint or table                        |
| Referral economics                                   | growth/referrals and CommissionDashboard                                    | Link existing workflow; do not duplicate commission calculations or treat partner ID as a referrer ID |
| Public partner applications                          | BecomePartnerComponent → user/contactus                                     | Existing outreach intake unchanged; no automatic ingestion/approval claimed                           |
| PartnerEventAPI                                      | Payment provider webhook handlers                                           | Not a relationship-management model; do not repurpose                                                 |
| Organization handoff                                 | operations/accounts?q                                                       | Reuse verified account link                                                                           |

Partner statuses: Not Classified, Prospect, Onboarding, Active, Paused, Ended. Existing partnerships without lifecycle data show Not Classified. New partner records start Prospect. Active requires a classified partner type, contact name, email or phone, and assigned owner. Paused/Ended require a relationship reason. Agreement references are internal tracking, not proof of an executed contract. Renewal is a calendar date interpreted in the partner organization's selected/configured time zone.

## Implemented UX

| View                  | Purpose                                                                                                                                                     |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Overview              | Relationship count, due/overdue count, active partners, attention count; status summaries open filtered directory                                           |
| All Partners          | Partnership relationships with contact, owner, type, status, next action/date, renewal date/status and organization time zone                               |
| Follow-ups & Renewals | Non-ended relationships with either date; earliest scheduled date first; renewal attention includes the next 30 calendar days                               |
| Needs Attention       | Unclassified records, incomplete contacts/ownership, missing next actions, overdue follow-ups, upcoming or overdue renewals                                 |
| Partner Details       | Contact/profile, relationship status/type, sales stage, agreement reference, renewal, reason, latest 50 activity entries/notes, and existing workflow links |

Partner types: Referral, Consulting / Implementation, Technology / Integration, Channel / White Label, Community / Association, Corporate Giving, Other, or Not Classified. Self-assignment, keep current owner, and unassigned reuse Business Development ownership. General reassignment to arbitrary staff is not added.

Add/Edit Partner retains the partnership identity and version. Business Development's partnership editor exposes the same fields. Navigation in either direction searches the same record ID; Account Management opens the linked account. Sales stage and relationship status remain visibly separate. No message, commission payout, account creation, agreement execution or automatic renewal occurs.

Shared controls retain green Search, purple compact Reset Filters, Syncfusion dropdowns/date inputs/tabs/grids/dialogs, pagination, Excel export, detail drawer and global Operations styling. Renewal dates remain date-only calendar values; UTC record timestamps use the configured organization zone. Partner Management lists relationships, so multiple partnership opportunities for the same company remain distinct records; no automatic company merge is performed.

## Files and API reuse

- New: `partner-management.model.ts`, `partner-management.spec.ts`, backend `PartnerRelationship.cs`, and this document.
- Extended: existing `business-development.page.ts/html`, `business-development.model.ts`, `operations.service.ts`, `operations.routes.ts`, and the platform dashboard Partners tile. Existing component CSS and global styling are reused unchanged.
- Backend: one call to `PartnerRelationship.Apply` after authoritative owner resolution and before atomic version/history construction in BusinessDevelopmentRecords.SaveAsync. Fields omitted by older clients are merged from the previous record. A classified relationship cannot be discarded by changing its opportunity kind.
- Existing contracts: `GET/POST /operations/business-development`, Account Management lookup, platform authorization, complete pagination, same IDs, same table, same change-history transaction. No new endpoint, table, permission, dependency, or migration.
- Frontend validates relationship options and verifies that a save response confirms the submitted partner fields. An older server that ignores the extension cannot silently display a successful partner save.

## Deployment and verification

Publish the updated **BusinessDevelopmentFunction** handler and frontend together. Existing Business Development table, dedicated role, API route and authorizer from `docs/business-development.md` remain prerequisites; they have not been deployed by this task. The read-only Operations handler remains unchanged. There are no additional infrastructure resources for Partners.

Automated coverage includes partner-only routing/data, preservation of Business Development sales filters, legacy unclassified status, separate sales/lifecycle states, renewal calendar boundaries and 30-day horizon, ended relationships, activation requirements, paused reasons, optimistic-save conflicts, same-record identity, stale schema acknowledgement, and older-client metadata preservation. Shared auth, pagination, state and other Operations regression suites remain included. Structural audits cover shared UI rules, separate component files, control flow and Go Back.

Authenticated DEV persistence, deployed backward compatibility, commission/account navigation, and desktop/tablet/mobile visual checks remain unverified. Existing public partner applications remain in their current contact-us workflow; automatic intake import, contract document storage/e-signatures, partner portal access and automated renewal reminders are outside this implementation.
