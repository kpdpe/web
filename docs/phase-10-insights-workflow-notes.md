# Phase 10: Insights Workflow

## Scope

Added a route-backed workspace Insights page at `/dashboard/insights`.

The page is intentionally read-only and uses backend-backed data already validated in earlier phases:

- Organization campaign dashboard summary
- Organization campaign list
- CRM donor contacts

## Implemented

- Registered `/dashboard/insights` before the generic `/dashboard/:workflow` placeholder.
- Added `InsightsPage` as a standalone Angular component.
- Preserved referral and promotion query parameters on workspace navigation.
- Reused the authenticated workspace shell pattern from Dashboard, Campaigns, and Supporters.
- Added responsive styling for insight signal cards, campaign momentum, and the learning loop.

## Customer-Facing Behavior

The page summarizes:

- Total giving
- Supporter count
- Average campaign progress
- Campaign records
- QR-ready campaigns
- Giving links
- Email opt-ins
- Campaign momentum by campaign

The copy avoids claiming advanced predictive analytics. It explains that connected outcome data informs the next recommendation.

## Deferred

- Detailed campaign analytics are deferred until the source endpoints and data model are validated.
- Outreach performance, conversion analytics, and AI-generated recommendations are deferred until their production contracts are confirmed.
- Write actions remain routed to existing placeholders until their backend contracts are migrated.

## Verification

- `pnpm test --watch=false`: passed
- `pnpm build`: passed
