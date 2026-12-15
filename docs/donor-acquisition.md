# Donor Acquisition

The /reports/newdonorlist route retains its guard, shared ReportingPage, organization context and Donor List.xlsx filename. The former newdonorlistthismonth view and independent monthly minimum-email query could not reconcile an arbitrary selected period. The view definition was unavailable. The new report uses the same successful transactionreport history, organization scope and identity rules as the New Donors card in Donor Activity. No new backend, DynamoDB access, indexes, migrations or backfill.

## Scope and reconciliation

Dates use organization time with an exclusive next-day boundary. A resolved donor giving to a selected campaign qualifies if they have no recorded successful gift to the organization before the period. Identity uses normalized email with payer account fallback. Guests need one of these identifiers. Private, anonymous and unresolved gifts are excluded from display. Historical identity matches can still prevent reacquisition. Changed email, shared addresses or incomplete history can change counts. A failed query gives an unavailable state.

The earliest successful identifiable gift across all campaigns in the period sets the acquisition date and campaign. Transaction ID then campaign ID break timestamp ties. Multiple gifts add revenue but only one acquisition. All selected successful cohort gifts count, including paid recurring and pledge transactions. No separate refund adjustments are inferred. Amount sums cents, average divides by qualifying transactions. Group counts and trend buckets each sum to unique donors. Auto uses daily through 30 days, weekly through 90 days, then monthly. The brief favors columns above the table with campaign attribution alongside, replacing the mockup's lower line chart.

Search and donation type affect only the grid and workbook. Export retains Date, Campaign Name, Donor Name and Email and adds Donation Amount and Donation Type. Internal IDs stay out of Excel. No existing profile or transaction detail actions were present. No prior-period comparison source was established.

## Validation and release

Mocked browser checks covered 117 records across three pages, 31 identities and $193,112.01. Excel contained 117 data rows, or 35 for Recurring totaling $57,768.55. Responsive checks included 1024 and 390 pixels. The frontend test covers multiple gifts and single acquisition attribution.

Before hosted rollout, verify SQL compatibility and actual permissions, historical completeness, refund status handling, legacy view differences, Donor Activity parity and query costs against a known organization. Each 50-row page repeats historical matching and window ranking. Concurrent writes can affect offset paging. No additional client persistence or permission changes.
