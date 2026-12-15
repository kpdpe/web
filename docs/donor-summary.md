# Donor Summary

Open Financial Overview → Donor Summary. Apply campaigns and the reporting date range to refresh the cards and records together. Search and Pay Type narrow the records and Excel export only. The grid starts newest first. Narrow screens stack controls and cards and keep horizontal scrolling within the table.

## Counts and scope

- The existing transactionreport source supplies all payment statuses for the records. Each row represents one transaction. The cards use successful gifts only. Donations include anonymous amounts. Distinct donor counts exclude unresolved identities.
- The organization-scoped key uses normalized email with payer account fallback. Shared addresses can combine donors and changed addresses can split them. Recognized anonymous records have masked names and no exposed email or key.
- Recurring Donors counts distinct supporters with successful recurring gifts during the period. It does not measure active subscriptions.
- New Donors counts identified donors giving successfully in the selection with no earlier successful gift across the organization before the start date. One additional aggregate query checks prior history. If it fails or the identified count disagrees, the card shows unavailable. The definition of the existing New Donor List view was unavailable for comparison.
- Existing USD assumptions apply where currency is absent. Verify currency and organization timezone against live data before release.

## Implementation and checks

ReportingPage reuses the existing campaign picker, date controls, shared grid and Excel workflow. donor-summary.ts holds identity, acquisition and KPI logic. The existing reporting API pages through results before client filtering, sorting, pagination and export. Memory therefore scales with the selected record count. Historical lookup cost depends on organization history and database indexing. No database migration or backend deployment is required by the frontend changes.

Excel contains all matching pages with Date, Campaign Name, Donor Name, Email, Pay Type, Give Amount, Fee Amount and Net Amount. Internal identity keys stay out of the workbook. No unverified donor profile links were added.

Automated tests cover report logic and incomplete pages. Browser checks used simulated reporting responses across desktop, tablet and phone, including missing names, anonymity, unavailable history, empty results, filtering and workbook contents. Before release compare a known organization against its ledger and New Donor List, verify permissions, query compatibility and timing on large selections.
