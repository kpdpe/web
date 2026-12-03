# Donations & Pledges — implementation decision

Name: **Donations & Pledges**. Operations owns cross-organization oversight, exception review, and support coordination. Existing CRM owns pledge editing and manual payment entry; existing payment processing remains authoritative.

UX: Overview → Donations → Pledges → Needs Attention → Details. Shared green Search, compact purple Reset Filters, organization/status/date filters, summary counts, sortable paginated ledger, record drawer, full details, and support links. No currency selector. Show stored amounts with their currency; do not combine commitments with donation revenue.

| Requirement               | Existing implementation                                                | Decision and reason                                                                                                  |
| ------------------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Summary cards             | operations/operations-summary.component                                | Reuse                                                                                                                |
| Filters                   | operations/operations-filter-bar.component                             | Reuse search/reset and projected Syncfusion filters                                                                  |
| Request lifecycle         | operations/platform-records-state.ts                                   | Extend optional detail-tab index; preserve existing default                                                          |
| Pagination                | core/api/read-platform-pages.ts                                        | Reuse complete pagination, environment checks and deduplication                                                      |
| Dates                     | shared/ui/organization-date.ts                                         | Reuse organization date conversion                                                                                   |
| Donation records          | DataModel/DataOperation.cs:GetTransactionDataAsync / TransactionAmount | Read same stored ledger; explicit platform projection excludes payment payloads; no duplicate accounting calculation |
| Pledges                   | DonorPledge / CRMModel/CRMOperation.cs                                 | Reuse stored commitment, donation and balance fields; no recalculation                                               |
| Payment history           | PledgePayment / PledgeID-index                                         | Read existing children after parent validation; filter org/contact/environment before projection                     |
| Pledge edit/payment entry | crm/crm.routes.ts, crm-edit.page.ts, crm.service.ts                    | Link to existing workflow only for matching authorized organization context                                          |
| Support notes/assignment  | operations/support-center                                              | Reuse incident search by record ID                                                                                   |
| API authorization         | OrganizationAPIGetPlatformCampaigns/Function.cs                        | Extend existing platform GET boundary; new route required because CRM/reporting APIs are tenant-scoped               |
| Layout                    | platform-ui.css, Syncfusion grid/tab/dialog                            | Reuse; no local visual variants                                                                                      |

Scope: recorded campaign/general-fund donations and CRM pledges. Donor payment schedules remain in their existing individual module. Recorded donations are not asserted to be settled revenue. No invented receipt URLs or refund state. No schema migration or new dependencies. No cross-tenant impersonation or new financial write endpoint.

## Views and actions

| View            | Intent                                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------- |
| Overview        | Counts for donation records, pledges, pledges with balances, and attention flags; follow-up queue                    |
| Donations       | Recorded campaign/general-fund transaction amounts, donor email, organization, campaign, status and dates            |
| Pledges         | Stored commitments and balances; full details include paid amount, due date and existing payment history             |
| Needs Attention | Overdue pledges, incomplete financial data, missing configuration, pending/failed/disputed/refunded donation records |
| Details         | Verified organization context, original values, payment history, Support, and existing CRM actions when permitted    |

The new tile is in the Platform Operations dashboard, at `/operations/donations-pledges`. The account details Fundraising Channels section also links to this module with the organization filter. All five views share the same filters. The default order is recorded date descending, with missing dates last. Monetary values retain their currency; summary cards use record counts rather than aggregating currencies or claiming cash received.

Pledge balance labels are display-only classifications of stored balance fields. An outstanding pledge becomes overdue after its due day ends in the organization's time zone; missing/invalid zones are never replaced with the browser zone. Refresh reevaluates the queue. No automatic reminders, charges, refunds, pledge write-offs, or outbound communications occur.

The organization/CRM session must match the pledge organization before edit/payment-entry links appear. Staff additionally require `access_crm`. Pure platform sessions can review and coordinate Support; platform designation alone never grants tenant financial write access. Original CRM handlers still authorize and validate writes. Donation receipt/refund actions are not implemented in this Operations module; no invented or disabled action controls are presented.

## Source changes

- Reused unchanged: shared summary/filter components, account header, date helpers, pagination utility, platform auth guard, CRM route/edit/service, Support, and global CSS.
- Extended: `operations.service.ts`, module-owned `operations.routes.ts`, dashboard template, account-channel links, `platform-records-state.ts` (optional details-tab index defaults to its original value), secured `OrganizationAPIGetPlatformCampaigns/Function.cs` dispatcher.
- Added: `platform-giving.model.ts`, `platform-giving.page.ts/html/css`, `platform-giving.spec.ts`, backend `GivingRecords.cs`, backend projection checks, and this document.
- No existing organization, staff, individual, checkout, payment processing or CRM API contract was changed.

## API and release requirements

`GET /operations/donations-pledges?kind=donation|pledge[&cursor=...]` and the same resource with `&record_id=...` use the existing `ScanPay.Lambda.GetPlatformCampaigns.Function` GET-only platform boundary. Reuse its Cognito authorizer and environment alias. Publish the updated Lambda and add the GET resource before authenticated integration testing. No deployment or IAM changes were performed.

Read-only IAM is required for `TransactionAmount`, `DonorPledge`, `PledgePayment` and `PledgePayment/PledgeID-index`, `Campaign`, `Offering`, `DonorContact`, `Account` and existing organization-name resolution. Do not grant financial write permissions. The platform read policy must be reviewed for donation/donor PII access before release.

Lists use bounded pages (12 evaluated storage records), complete pagination with loop/environment checks, and no partial success if one dataset fails. Cursor input cannot choose arbitrary tables; cursors bind resource, type and environment. At scale, a dedicated indexed read model/server-side filtering should replace the bounded scan; the client currently fails closed after the shared 500-page limit. Details validate parent org and environment before children; pledge payments additionally match contact, pledge, organization and environment. Responses explicitly exclude payment payloads, tokens and payment-source identifiers.

Donation scope uses `TransactionAmount.CampaignType` of `donate` or `offering`, the same ledger used by `DataOperation.GetTransactionDataAsync`. It validates the campaign/general-fund owner and any stored payee. Rows with missing/deleted parents or unsupported types are omitted. This is not a processor reconciliation report or a claim of full parity with SQL reporting/manual external contributions. Legacy missing currency/status remains unknown; no default USD or successful payment is fabricated. Financial values are projected from existing storage, not recomputed.

## Verification and remaining release checks

Automated checks cover authorization, org/environment/child isolation, sensitive-field exclusion, stored amount and balance fidelity, pagination failure, typed details, all view transitions, filters/reset, organization dates, and CRM action context, alongside existing Operations regressions. No live financial writes were used. Authenticated DEV endpoint/report reconciliation and desktop/tablet/mobile visual verification remain release checks; the browser tool timed out opening localhost. Build and test results are recorded in the task response.
