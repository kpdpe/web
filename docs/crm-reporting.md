# CRM reporting on stage

The Operations CRM overview uses the existing authorized `/operations/campaigns?operation=crm-overview` endpoint. No routes, guards, organization identities or source-of-truth contact writes change. This extends the existing Operations reporting implementation; the legacy Web CRM marketing page has no equivalent live platform-wide metric contract.

## Definitions

- Total Donations: count of matched, positive campaign/general-fund transactions whose current status is `success`, excluding explicit test records. Amounts are gross recorded amounts grouped by recorded currency. Unknown currencies are kept separate; there is no currency conversion.
- Gift attribution: exact normalized email match within the same organization and environment. The email must identify one contact in the whole authorized directory before contact filters are applied. Ambiguous or missing matches are excluded and counted separately.
- Active Donors: distinct organization-contact relationships with a matched successful gift in the past 12 months. This does not infer activity from contact status or contact type.
- Email Engagement: distinct confirmed delivered messages with an open/read/click signal divided by confirmed delivered messages. No delivery denominator produces an unavailable rate, not zero percent. Counts deduplicate organization + delivery ID, exclude conflicting recipients and test messages, and preserve failures independently of earlier confirmed deliveries. Tracking may include automated opens/clicks.
- Monthly history: 12 months of recorded new contacts, successful gifts, giving donors, delivered messages and engagement, with donation amounts separated by currency. It reconstructs activity from current records, not historical contact-balance snapshots. Email engagement is grouped by recorded message month. Missing/invalid dates are excluded from history and counted in coverage.
- Monthly grouping uses the organization profile's valid IANA time zone; missing/invalid zones use UTC as explicitly authorized. The report labels how many organizations use this fallback.
- Existing directory filters select contacts. A contact-creation date filter does not filter donation or email dates. Every metric uses the same selected contact cohort.

## Source and deployment

Backend: `PlatformOrganizationAPI/OrganizationAPIGetPlatformCampaigns/CrmReporting.cs`, `CrmReportingBase.sql`, `CrmOverview.sql`. Stage uses the `gany_dev` Lambda alias. Only that alias is updated; production is unchanged. Frontend deploys from the `stage` branch.

The DEV mirror uses PostgreSQL 16. Reporting uses safe timestamp validation and the existing four CRM directory indexes. No migration, source data edits or new database permissions are needed. Counts reflect the available mirror, not a certified completeness audit.

## Validation

Stage build, shared UI/component/environment checks, navigation audit, focused metric integrity/lifecycle/navigation tests, backend authorization checks, and read-only PostgreSQL fixtures. SQL fixtures cover failed/test/future gifts, environment isolation, duplicate-email ambiguity, separate currencies, malformed dates, duplicate and conflicting email identities, zero denominators, empty scopes, and organization time-zone boundaries.

Focused frontend tests:

```powershell
node node_modules/@angular/cli/bin/ng.js test --watch=false --include='src/app/features/operations/crm-metrics.spec.ts' --include='src/app/features/operations/crm-platform.spec.ts' --include='src/app/features/operations/crm-workspace-navigation.component.spec.ts' --runner-config=vitest.reuse.config.mjs --ts-config=tsconfig.crm-metrics.json
```

The focused TypeScript config avoids unrelated pre-existing compile errors in other feature tests; it does not hide errors in the selected CRM tests.
