# Revenue Impact

Open CRM Overview → Revenue Impact on /reports?crm=revenue. Use &crmSample=1 for synthetic examples. The existing reporting route, organization session, communication filters, execution navigation, history grid, historical email report and Syncfusion control library are reused. CommunicationComponent coordinates requests. RevenueImpactComponent displays the six metrics, switchable trend, channel and contribution rings, rankings and paged transaction detail. Panels stack on narrow screens and wide tables scroll independently.

## Sources and reconciliation

ReportingService.runSqlPaged reads the existing PostgreSQL transactionreport in pages of 50. The organization and half-open date bounds cover the selected period and preceding equal number of days. The default starts on the first day of the month five months ago. The organization timezone controls boundaries and calendar buckets. A campaign scopes the financial records. A channel narrows attribution while the denominator and total revenue stack remain organization-wide within the campaign. Amounts are summed in integer cents for one reported currency. Currency or currencycode is required. Validate the view and two-decimal precision for enabled currencies before rollout.

Only positive successful giveamount values qualify. The query ranks records per transaction ID within the reporting window using lastupdate where available. Refunds and reversals depend on the status represented by that view. Separate negative adjustments are excluded. Verify the financial view reflects current status before relying on net figures. Each recurring installment requires its own eligible transaction and link.

Each channel provides an opaque SHA-256 key derived from organization and transaction ID. Repeated keys within the same execution count once. Conflicts between loaded executions retain the gift in total donations without assigning credit. A shortened reference is displayed in the drill-down. Donor identity is omitted. No links are inferred from name, campaign, amount or proximity. Legacy email action totals remain in historical reporting and are never added to financial totals.

| Capability | Email | SMS | Social Media |
|---|---|---|---|
| Aggregate | Matched sent-email gifts | Matched SMS insights gifts | Matched social engagement gifts |
| Schedule | When supplied | Batch ID fallback | When supplied |
| Execution | Send | Message batch | Post |
| Transaction | Performance gifts.key | Analytics gift_keys | Post engagement gift_keys |
| Historical | Retained explicit links | Retained explicit links | Retained explicit links |
| Recurring | Explicit installment | Explicit installment | Explicit installment |
| Conversion | Unavailable | Unavailable | Unavailable |

The denominator for conversion and a consistent distinct donor identity are unavailable. Dashes indicate unavailable metrics. Coverage depends on the current and prior execution windows, provider tracking and retention. Email and social detail reads share a limit of 24 executions. SMS and social omit key sets above 500 gifts per execution. An unlinked donation may have older or unavailable evidence. Partial results show known matches only. Growth is suppressed for incomplete comparisons or an empty base. Applying filters reloads reports using existing reporting infrastructure.

## Local validation and release dependencies

The dashboard sample reconciles 18,450 attributed plus 66,970 unlinked to 85,420 USD. SMS isolates 4,600 of the same 85,420. Unit tests cover deduplication, ambiguity, currency, period boundaries, organization scope in SQL and zero bases. Browser checks exercise sample and mocked responses. No hosted financial query or adversarial cross-organization test was run. Verify server-side tenancy enforcement, PostgreSQL SHA-256 and date semantics, transaction key parity, refund fixtures, pagination performance and delegated rights with an authorized stage account before rollout.

Existing APIs and reporting reads are reused. No new tables, indexes, scans, permissions, backfills, event writers or migrations. Existing tracking gaps stay unavailable. The supporting functions for gany_dev in us-east-1 are scanpay_get_sent_emails, scanpay_get_text_message_analytics and scanpay_get_social_post_analytics. Publish only after verifying tested changes in each release source and stage under the existing release procedure. No hosted deployment was performed.
