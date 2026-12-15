# Campaign Summary

Open /reports/campaignsummary in the existing reporting workspace. ReportingPage also serves Operations using the selected authorized organization. Navigation, sample routing, campaign selection, date limits, Excel columns and the existing reporting endpoint remain shared. No backend, Lambda, DynamoDB, permission, migration or backfill changes.

## Sources and calculations

The campaign query still selects transactionreport rows with statusstate = success, scoped to the organization, one campaign and the inclusive local dates converted to half-open UTC bounds. The projection now omits donor name and email. Transaction IDs provide stable ordering for the existing paged SQL wrapper. The report keeps its existing USD assumption where currency metadata is absent and blocks explicitly different currencies. Invalid amounts suppress the report. Missing fees and corresponding net amounts stay blank. Zero fees remain zero.

Each returned transaction is a gift. Donations Received sums giveamount. Donation type comes from donation_type with recurring fallback for blank types. The campaign-summary helpers classify a recorded pledge payment before recurring or one-time types to avoid overlap. Other values get a separate breakdown entry. No unpaid commitment or pledge balance is queried. Refund handling depends on the source status. No new reversal policy has been introduced. Fee Amount remains applicationfeeamt. Net Amount subtracts that field. Money is aggregated in integer cents. Average divides the full received amount by transaction count. Shares use the full amount and are withheld for nonpositive totals or negative categories.

Daily, weekly and monthly charts use the organization date, include gaps and reconcile to the selected period. Auto switches after 30 and 90 days. Weekly intervals start on the selected date. Missing or inconsistent dates suppress the trend. A scrollable chart and text equivalent keep long ranges readable.

## Transactions and export

The existing Syncfusion grid retains date sorting, paging, numeric formatting and aggregates. Legend selection, type filter and search affect transactions only. Excel uses Campaign Summary.xlsx and the original six fields, including Net Amount. Export explicitly includes all filtered records across pages and guards formula-like text. The browser loads bounded API pages sequentially before enabling export. Large ranges still consume client memory. Concurrent source changes between pages are not snapshot isolated.

The four cards use the Financial Overview layout. The reference's numbered annotations are omitted. Shared actions keep standard button colors. The existing Pay Type and Give Amount labels preserve workbook compatibility. Narrow layouts stack cards and panels. Transaction columns and dense trends scroll horizontally.

Local synthetic validation used 117 transactions across three SQL pages. The workbook included 117 rows totaling $193,112.01 and 35 recurring rows totaling $57,768.55 after filtering. Automated checks cover date grouping, payment categorization, cents, unavailable data and export safety. Live SQL, authorization and financial reconciliation require an authorized stage account before rollout.
