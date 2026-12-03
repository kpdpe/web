# Event, Raffle, Auction and Class port — local status

Reference: GoGiveAnywhere.Web `origin/develop`, commit `11654ff19bbcde3f87a2e5565f4b336d122040fb`.
Date: 2026-09-28. Target: `E:/GiveAnywhere/WebApps/Web2.0`.

## Status: incomplete parity audit

This is a verified set of local corrections, not certification of full migration parity. No commits, pushes, deployments, payments, drawings, notifications or DEV record mutations were performed. Existing Store, Home, Campaign and shared UI changes were preserved.

## Implemented

| Area | Correction | Evidence |
|---|---|---|
| Event ticket types | Source create `ticket_types` array versus edit `ticket_type`; full category objects/prices; staff owner; capacity/price checks; remove non-persisted name/description inputs | `four-module-parity.spec.ts`, `four-module-api.spec.ts` |
| Raffle | `base64_image`, source edit event ID and staff owner; nested `raffle_prize`; raw image bytes; quantity and image requirements | Source add/edit and prize components; payload regression |
| Raffle drawing | Separate Start from Stop/API draw, available quantity/time gates, duplicate submission guard, winner result/history refresh, incomplete-result warning | Start/Stop regression; no live drawing performed |
| Raffle winners | Contact/status editor using `claimed`/`unclaim`; preserve event/prize/drawing/ticket identifiers | Winner payload and PUT path regressions |
| Auction | Staff ownership at source request levels; load item before bid summary to avoid overwriting highest bid; prevent save before bid verification; required image/text/date range | Bid ordering/save regression; source auction item editor |
| Class | Source `schedule`, `end_date`, `require_*` keys; recurrence round trip, four monthly options, preserve existing transport settings; prevent date-only calendar values shifting days | Schedule and calendar tests |
| Guide Me | Working shared instruction/video dialogs for all four modules, using source topics and videos | Angular template compilation; browser interaction unverified |
| Dropdowns | Bounded/filterable popups and consistent z-index on touched module controls | Angular template compilation |
| API errors | Reject explicit business failures returned with HTTP 200 in all four module services | HTTP testing controller regressions |

## Verification

- Module/sponsorship suite: 49 tests across 10 files passed, including the final prize-image validation changes.
- Angular templates compile in the test build.
- Shared platform checks: 83 grids, 34 literal date grids, no errors.
- Component file checks: 176 components, no errors.
- Production build: fails existing initial bundle budget, 3.14 MB versus 3.10 MB (39.08 kB over). Budget unchanged. This matches the previously recorded baseline.
- Browser remains at the DEV login screen. No authenticated desktop/mobile screenshots or end-to-end parity claims.

## Remaining work required for complete parity

1. Port the source shared additional-registration-field editor and its complete field CRUD/reorder workflows into the relevant Event/Class flows. Class service has some field APIs, but that alone is not usable UI parity.
2. Port Class transportation configuration (provider, service, notification date/time offset, disclaimer, required transport fields). Current correction preserves existing values on save; it does not provide the full source editor.
3. Apply organization time zones consistently to scheduling forms, recurrence and module grids. Date-only Class round trips are fixed; browser-local datetime handling elsewhere is not a complete implementation of the global organization-zone rule.
4. Finish source validation/image crop parity and audit all edit-loading failures, statuses and permission-dependent actions.
5. Complete the matrix for every supporting screen: attendees/check-in, orders, enrollment/admission, pickups/providers, downloads, promo codes, sponsorship and external purchase/bid navigation. Presence in source/target inventory does not certify behavior.
6. Verify authenticated organization/individual/staff flows, keyboard dropdown access, Guide Me, image placement, banners/back buttons and grid overflow at desktop/mobile widths. Local-only authorization excludes writes to DEV records.
7. Resolve the existing production budget failure without increasing the configured budget.

## Inventory interpretation

`parity-matrix.md` was created before implementation. Its component rows remain a discovery inventory, not an all-passed checklist. The source tree also contains older `src/app/components/raffle` components; routed `pages/components/raffle` and their shared callers are authoritative. Class notification management is commented out in the source router, and Workshop is not a separate source module. Neither was invented in the target.
