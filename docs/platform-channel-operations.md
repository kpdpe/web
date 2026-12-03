> Account Management now has a read-only Operations implementation. See [platform-account-management.md](platform-account-management.md) for current behavior, reuse, and release requirements.

# Fundraising Operations: shared experience and module boundaries

## Intent

Operations helps platform staff oversee organization fundraising, identify readiness issues, and coordinate support. Organization channel modules remain responsible for creating content and performing transactions. A platform designation is not an implicit tenant impersonation session.

## Recommended content by channel

| Channel | Operations focus | Detailed workflow to reuse in an authorized organization workspace |
| --- | --- | --- |
| Campaign | Launch readiness, lifecycle, goals, authoritative amounts raised, deadlines, and teams | Campaign setup, donations, recurring giving, teams, reporting, and downloads |
| Event | Event readiness, dates, location, ticket configuration, registrations, capacity, and attendance exceptions | Event setup, ticket types, registration orders, check-in, sponsorships, promo codes, and downloads |
| Store | Store readiness, catalog completeness, inventory exceptions, orders, and fulfillment | Store setup, products, variants, inventory, orders, promo codes, and downloads |
| Raffle | Ticket/prize readiness, drawing schedules, drawing completion, and winner fulfillment | Raffle setup, ticket bundles, prizes, drawing workflow, winners, orders, and downloads |
| Auction | Item readiness, bidding activity, item closing times, winners, and settlement exceptions | Auction setup, items, bids, winner workflow, sponsorships, and downloads |
| Class / Workshop | Schedule readiness, instructors, capacity, enrollment, attendance, and session exceptions | Class setup, recurring schedules, enrollment/orders, attendance, transportation when enabled, promo codes, and downloads |

These are product recommendations. The implemented cross-organization read model currently exposes parent-record setup/lifecycle metadata for the five new channels, not the child transaction workflows in the right column. It does not infer unpaid orders, inventory shortages, empty ticket catalogs, attendance, or unclaimed prizes from parent metadata.

## Common UX, implemented

- One component and template for all six routes: Overview, All Records (channel label), Needs Attention, and Details.
- Shared organization, stored-status, created-date, and search filters; green Search immediately beside the edit box; compact purple Reset Filters.
- Currency selector remains hidden. All currencies remain in the grid; Campaign financial totals are separated by currency, without conversion or a hidden filter that excludes organizations.
- Shared lifecycle cards, status distribution, upcoming deadlines, recent updates, setup attention, sorting, paging, Excel export, refresh, and loading/error/empty states.
- Same detail drawer and full details view, operating organization identity, setup, activity, support notes, support actions, and audit availability messaging.
- Campaign retains its donation summary, recurring-data availability message, and team list. Other channels show only applicable saved fields. Unknown visibility is not treated as hidden.
- Notes, assignment, and resolution reuse Operations Support. Support incident activity is not represented as a complete channel administrative audit log.
- Platform dashboard tiles link to `/operations/campaigns`, `/operations/events`, `/operations/stores`, `/operations/raffles`, `/operations/auctions`, and `/operations/classes`. Existing organization destinations and permissions remain intact.

## Reuse and justified changes

| Responsibility | Reused or extended implementation |
| --- | --- |
| Operations UI/state | `platform-channel.page.ts/html/css`, extracted from Campaign. The former Campaign class import is a compatibility export; its copied template and CSS were removed. |
| Page configuration and attention | `platform-channel.model.ts`; preserves channel-specific checks without six copied pages. Campaign attention and financial models remain authoritative. |
| Shared request pagination | `core/api/read-platform-pages.ts`, used by CampaignService and OperationsService; completes all cursor pages, rejects loops/environment changes, and never publishes partial totals. |
| Shared dates | `shared/ui/organization-date.ts` extracted from Campaign, plus existing `grid-date-sort.ts`. Dates/filter boundaries use each organization's configured zone. |
| Controls and layout | Existing SearchComponent, AccountWorkspaceHeader, Syncfusion tabs/grids/chart/dialog/buttons, and `src/platform-ui.css`. No additional UI framework or local common styles. |
| Campaign data | Existing CampaignService, GetCampaignInfoList read-only mapping, TeamOperation, stored financial totals. |
| Other channel data | Existing Event, StoreFront, and Class tables/models. Event includes `event` and `ticket`; Raffle and Auction use their explicit EventType. |
| Authorization | Existing authGuard, platformGrowthGuard, OperationsAccessPolicy, API Gateway Cognito claims, and verified owning organization/runway. |
| Support | Existing `/operations/support-center?q=<record ID>` and incident workflows. |

Inspected the Web reference services under `migration/web-origin-develop/src/app/services`, current channel services/routes, backend table models, EventOperation, ClassOperation, StoreOperation, and the migration architecture contract. The existing domain converters can backfill slug/short-code metadata during reads. The new platform projections therefore select stored fields explicitly without invoking those mutation paths. They introduce no financial or lifecycle recalculations and return no raw account/storage objects.

The existing secured Campaign Lambda handles the additional allowlisted `channel` query parameter on `/operations/campaigns`; the default Campaign contract remains compatible. Detail reads for other channels use `record_id`. Cursors are bound to channel and environment. This avoids five new services, five Lambda boundaries, and widening tenant APIs. The deployment name is retained for compatibility even though its handler now reads all fundraising channels.

## Standard Account Management recommendation

Account Management should be the organization account record and service relationship hub. Use the same four primary views: Overview, All Accounts, Needs Attention, Account Details.

Suggested detail sections:

1. **Profile:** legal/display name, organization ID, type, address, primary contacts, branding references, locale, time zone, and currency.
2. **Onboarding:** required setup, processor onboarding status, pending verification steps, and activation readiness. Reuse MyAccountService onboarding methods and provider-hosted flows.
3. **Users & Access:** owner, invited/active staff, roles, permissions, and access history. Reuse StaffMemberService and existing authorization; platform designation remains separately restricted.
4. **Plan & Billing:** subscription tier/status, renewal, billing contact, invoices/payment status when available. Reuse MyAccountService subscription contracts; do not duplicate billing calculations.
5. **Fundraising Channels:** an organization's Campaign/Event/Store/Raffle/Auction/Class summary, with filtered Operations views and explicit authorized workspace entry.
6. **Account Health:** setup completeness and verifiable service issues. Each attention item should show its evidence, owner, next action, and review date; avoid unexplained synthetic scores.
7. **Support & Relationship:** assigned account manager, incidents, notes, follow-up tasks, and contact history. Reuse support/CRM records rather than maintaining another note database.
8. **Activity & Audit:** separate user activity, support incident history, and administrative audit records. Privileged changes need actor, organization, action, time, and result.

Keep account-level identity/access/subscription work here and channel-level fundraising work in the channels. Platform staff should see a clear organization context before editing. Existing My Account and staff workflows remain tenant-scoped; an audited platform account boundary is needed before exposing cross-organization edits. Account Management is a recommendation in this change; its current dashboard tile remains informational.

## Validation and release limits

- Shared UI, component-file, Angular control-flow, and Go Back audits passed.
- Focused frontend suite covers channel configuration/guards, paging failures, tenant identity, currency grouping, organization dates, detail state, permission revocation, support, and existing Campaign regressions.
- Backend checks cover platform access, allowlisted storage, channel/runway cursors, owner checks, exact stored values, and UTC drawing timestamps.
- Development and production builds passed. Existing bundle-size/CommonJS warnings remain.
- Browser preview timed out, so desktop/mobile visual verification and authenticated DEV integration are not certified.
- No deployment was performed. Release requires publishing the updated Lambda and verifying its existing alias/API Gateway binding plus read permissions for Event, StoreFront, Class, Account, and Organization. Campaign/Team reads retain their existing requirements.
- Cross-organization child reports, complete audit feeds, and Account Management editing are not implemented in this pass. Scans are bounded per page and the client fails rather than silently truncates after its page safety limit; a production-scale indexed listing remains a separate performance improvement.
