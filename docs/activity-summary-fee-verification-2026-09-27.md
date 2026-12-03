# Activity Summary fee cards — 27 September 2026

Implemented locally in Web2.0. No publication, deployment, commit, payment, or business-record mutation.

## Scope and changed files

- `src/app/features/management/organization-summary.model.ts`: one shared calculation for all channels and the selected period; missing-data and signed-adjustment handling.
- `src/app/features/management/organization-activity-summary.component.ts`: actual fee fields in the existing report query, tracking-row deduplication, compact labels/help and explicit empty state.
- `src/app/features/management/organization-activity-summary.component.html`: supporting states and native hover help with an accessible description.
- `src/app/features/management/organization-summary.model.spec.ts`: numerical, channel, period, missing-data and adjustment cases.
- `src/app/features/management/management-context.spec.ts`: query scope, six-card presentation and state tests.
- This verification document.

No CSS, global styling, icons, breakpoints, routes, permissions or component structure changed. The existing six cards and their responsive layout are retained.

## Reporting contract and field provenance

Read the existing ReportingService trigger/poll implementation, dashboard model/component and relevant backend models. Read-only DEV reporting queries verified `information_schema.columns` and `pg_get_viewdef('transactionreport'::regclass, true)`; no schema was modified. The reporting service and HTTP request/response contracts are unchanged. The dashboard SELECT now requests `transactionid` and `platformfees`, and uses DISTINCT to remove tracking-key/value repetitions without merging different transaction IDs. The existing organization filter, success filter and 180-day retrieval window are preserved.

The report has two branches, with transactionamount records taking precedence over older givetransactions records:

| Calculation input | Existing report column | Verified view mapping |
| --- | --- | --- |
| Original volume | giveamount | giving_record.amount or transactionamount.amount; no payer coverage is added by the dashboard |
| Platform fees | platformfees | Existing reporting-layer calculation from persisted fee amounts, described below |
| Processing fees | processingfee | giving_record.processing_fee_amount, directly or from the persisted GivingRecord payload |
| Supporter-covered fees | payercoveramount | giving_record.payer_cover_amount, directly or from the persisted GivingRecord payload |

Important: `applicationfeeamt` is NOT a standalone platform fee and is not added to processing fees. The verified report's platformfees expression uses application_fee_amount minus processing_fee_amount when application_fee_amount is positive; otherwise, when payer_cover_amount is positive, it uses payer_cover_amount minus processing_fee_amount minus markup_amount. Otherwise platformfees is NULL. We reuse that existing reporting interpretation rather than inventing a second fee interpretation in Angular. NULL stays unavailable; it is not replaced with the standard 2% rate or zero.

The existing dashboard already computes selected-period metrics in organization-summary.model.ts after retrieving its reporting rows. This implementation keeps the calculation in that sole model, with no duplicate component formula, extra backend endpoint, or financial API change.

## Exact calculations

All four sums use the same inclusive start-of-day through current-time range selected by the existing 30/60/90-day control. Every reported channel contributes, including donations, event, store, raffle, auction and class.

```text
originalVolume = SUM(giveamount)
grossFees = SUM(platformfees) + SUM(processingfee)
feesSaved = SUM(payercoveramount)
netFees = MAX(0, grossFees - feesSaved)
effectiveCost = netFees / originalVolume * 100
feeCoveragePercent = CLAMP(feesSaved / grossFees * 100, 0, 100)
```

For nonpositive gross fees, coverage is 0% rather than an undefined ratio. Explicitly recorded zero fees with positive original volume can produce a legitimate 0.00% cost without claiming supporters covered 100%. Calculations retain precision until display; the effective rate displays two decimals, coverage up to two decimals, and the existing whole-dollar currency formatting is retained for Fees Saved.

Actual numbers are required. Missing, blank, boolean or nonfinite inputs do not become zero. A known Fees Saved sum remains displayable if platform/processing fees are missing; the effective-rate card stays unavailable. The coverage boolean is not used as a proxy for paid amounts.

## Refunds and adjustments — limitation

The verified transactionreport view itself filters both branches to successful transactions and does not expose a refund/fee-adjustment ledger or refund timestamps. These cards therefore represent successful transactions in that report, NOT a certified net settlement/refund reconciliation. Signed changes already present in the selected report rows are included in fee totals and original volume. No assumed refund rates, reversed fees or synthetic credits are generated. Refunds or adjustments not reflected in this report remain excluded; the card help explicitly states this limitation. Backend reporting/ledger support would be needed for complete refund-date-based accounting.

## Display and verification

- Label: Effective Transaction Cost (without a trailing % in the label).
- Prominent two-decimal cost; secondary “90% of fees covered by supporters,” calculated rather than hard-coded.
- Help contains the formula, standard reference 2% platform + 2.2% + $0.30 processing, and successful-report limitation. Reference rates are never calculation inputs.
- Original volume <= 0: em dash and “No transaction data for this period.”
- Missing fee/volume data: em dash and “Data unavailable.”
- Loading and restricted access remain distinct from empty/missing data.
- Fees Saved supporting text: “Transaction fees covered by supporters.”

Automated verification: 37 focused tests passed in two management spec files. Includes $10,000/$450 scenarios with coverage $0, $405, $450 and $451; five revenue channels; all three periods; numeric strings; missing inputs; signed adjustments; zero volume; tenant switches and permission restrictions. The full platform test suite was not rerun in this scoped change. Production build passed with existing bundle/style/CommonJS warnings; no budgets were changed. Component structural validation: 163 components, zero errors. git diff --check passed.

Local DEV browser check: dashboard loaded successfully with the new query. Last 30 Days displayed Fees Saved $22, Effective Transaction Cost 0.00%, and 100% covered. Verified six-card desktop layout at requested viewport 1440x1000 and stacked mobile fee cards at 390x844, with no clipped text. Original viewport restored afterward. Evidence is in workspace `activity-fee-update/dashboard-desktop.png` and `activity-fee-update/dashboard-mobile.png`. Other numerical states are covered by tests, not claimed as live-account screenshot scenarios.
