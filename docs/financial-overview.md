# Financial Overview

Financial Summary is the default at /reports. Use /reports?financial=additional for the second view. The existing dashboard, CRM and operational tabs, sidebar destinations, Donor Summary, campaign averages, Campaign Performance and its Excel export remain available. The tabs keep their independent selections while switching between them. Switching organizations or sessions clears response data. Sample mode does not query real donor responses.

## Source and behavior

| Capability | Implementation | Limits |
|---|---|---|
| Financial summary | ReportingPage and ReportingService reuse successful transactionreport rows, giveamount, organization, campaign multi-select and local calendar boundaries. Count uses the same rows. Average divides their sum by row count. | Existing USD display and financial definitions remain. No exchange rate or fee adjustment added. |
| Comparison | An aggregate query uses the same scope in the preceding equal number of calendar days. | Missing or zero baselines omit comparisons. |
| Donation Summary | financial-summary.ts partitions one-time, recurring, pledge and other payment types once per row. | A nonpositive total or negative segment suppresses the ring. |
| Fundraising Trend | Syncfusion columns with daily buckets through 30 days, weekly through 90 days and monthly thereafter. | Dates use the existing financial report date mapping. |
| Eligible campaigns | OrganizationAPIGetCampaigns batch reads IntakeSettings. Current enabled fields qualify. Inactive settings with a retained version trigger authorized history checks with up to three concurrent campaigns. | Only campaigns returned by the existing campaigns/all list qualify. Removed settings or legacy records without a retained version cannot be discovered automatically. |
| Required donation fields | Check current intake settings for campaigns with active additional information. Include only campaigns with an enabled, required question. | No historical response probes. Failed checks have a retry option. The empty state explains how to configure a required question. |
| Response report | Existing campaign endpoint returns intake-versioned transactions in pages of up to 100 source IDs, using consistent reads. The component verifies organization and campaign, deduplicates transaction IDs, rejects repeated cursors, preserves retry progress, filters UTC creation dates by organization day and shows a paginated searchable grid. | All Dates includes undated history. Filtered reports fail on missing dates. Client memory and load time grow with the selected campaign's versioned records. |
| Counts | Total Donations is a separate successful distinct transaction count from transactionreport. Donations with Responses counts saved submissions across payment statuses. Custom Fields counts distinct saved field IDs with historical label fallback. | Transaction creation dates can differ from posting dates. Counts may differ by date or status. Missing metrics show a dash. |
| CSV | Export CSV retrieves remaining pages automatically and preserves the eight-column answer-per-row contract, quoting, escaping, spreadsheet formula defenses and existing filename. Only the selected campaign and date bounds affect scope. | Search and page selection affect the preview only. Transactions without answers produce no CSV rows. Existing report access governs the client-side export. No new donor permission granted. |

## Release and verification

Changes use existing source folders in Web2.0, PlatformOrganizationAPI and PlatformQRCodeAPI. In us-east-1 verify tested release source branches and stage before release. Build scanpay_get_campaign_intake_responses for gany_dev and deploy the authenticated GET request mapping from QRCodeAPIGetCampaignIntakeResponses/api-gateway-request-template.vtl to the dev API before enabling scanpay_get_organization_campaigns metadata on gany_dev. Verify mapped history_only requests return boolean and cursor only, then publish Web2.0 through the stage pipeline. No payment processing changes.

Local checks covered 267 frontend tests and 15 donor privacy and Operations authorization checks. Isolated browser fixtures used two response pages, 25 submissions and 50 CSV answers. Verify real eligible and archived campaigns, delegated permissions, timezone boundaries, pagination and export against authorized stage data before release. Existing NuGet dependency warnings and unrelated store grid alignment audit findings remain.
