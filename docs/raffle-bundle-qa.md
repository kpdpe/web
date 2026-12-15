# Raffle bundles: setup and QA

This guide covers the local implementation completed on October 29, 2026. It does not indicate that these changes have been deployed. Run live acceptance tests in DEV after the matching frontend and API versions are deployed, using a verified sandbox payment processor.

## Test data

- Raffle: Bundle QA — use a future drawing date and a dedicated QA campaign.
- Bundle: Five Entries, 5 entries, $20.25, Available enabled.
- Bundle: Single Entry, 1 entry, $5.00, Available enabled.
- Sponsorship: Gold, $100.00, quantity available 10, two Five Entries bundles included.
- Prize-level test prize: Basket, quantity 1, open/available.
- Expected sponsorship result: one Gold sponsorship = 10 entries; three Gold sponsorships = 30 entries for $300 sponsorship subtotal. Included entries do not add $40.50 per sponsorship to the charge. Fees/tips, when applicable, are separate.

## Expert Mode

1. Open Raffle Management → Add Raffle and choose Expert Mode, or edit an existing raffle.
2. Complete required details, campaign association, and future event/drawing dates.
3. Choose Event Level Ticketing for entries into the whole raffle, or Prize Level Ticketing for entries assigned to a prize.
4. In Information, locate Raffle Entry Bundles and click Add raffle bundle.
5. Enter bundle name, Entries per bundle, Bundle price, and Available. The price is the total price of one bundle.
6. Add additional bundles if needed. Save Raffle, reopen it, and confirm values persist.
7. For prize-level ticketing, open Raffle Prizes and create the Basket prize.
8. Open Sponsorships → Add/Edit Sponsorship and complete required package fields.
9. Under Included raffle tickets, click Add raffle bundle. Choose Five Entries and set Bundles per package to 2. For prize-level ticketing, select Basket; event-level ticketing does not show a prize selector.
10. Save the sponsorship, reopen it, and verify 10 included entries. Remove all allocations and save to verify benefits are optional.
11. If there are no available bundles, follow Manage raffle bundles in Information. Save the configuration, return to the sponsorship, and select the bundle. If prize-level ticketing has no eligible prizes, add an open prize first.

## AI Guided Mode

1. Open Raffle Management → Add Raffle → AI Guided.
2. Describe the raffle purpose, requested bundles, and sponsorships; complete required guided information and generate the recommendation.
3. Review Raffle Entry Bundles. Add or edit Five Entries with quantity 5 and price $20.25. Leave Available enabled. Click Update to apply edits; Cancel must discard them.
4. Review the drawing mode and prizes. Add Basket for the prize-level case.
5. Add or edit Gold under Sponsorship Opportunities. Set price $100 and quantity 10.
6. In Included raffle bundles, click Add raffle bundle, select Five Entries, and enter quantity 2. Select Basket only for prize-level ticketing. Click Update.
7. Verify the sponsorship summary shows 10 entries and the correct target. Benefits text alone must not issue entries.
8. Save to retain a draft, or Publish when ready to open the raffle. Retry a failed request without changing its configuration and verify only one raffle and one set of prizes/packages are created.
9. Open the created raffle in management. Confirm bundles, IDs, prices, availability, and sponsorship allocations persisted. Edit and save them through Expert Mode.

## AI Assistant Mode

1. Open AI Assistant and request a raffle. Example: “Create an event-level raffle with a Five Entries bundle containing five entries for $20.25 and a Gold sponsorship costing $100, with ten sponsorships available. Each Gold sponsorship includes two Five Entries bundles.” Supply the campaign and future drawing date when prompted.
2. Review the generated recommendation. AI output is a suggestion: confirm the bundle and structured sponsorship allocation instead of relying on descriptive benefit text.
3. Add/Edit Raffle Entry Bundles as needed. Confirm whole entry quantities, exact prices, and availability; click Update.
4. Edit Gold and inspect Included raffle bundles. Select Five Entries, quantity 2, and a prize only if the drawing mode is prize-level. Click Update.
5. Click Create Draft. Verify the draft retains the same bundle IDs and sponsorship allocation.
6. Edit the draft and test Cancel and Undo Changes. Neither should leave unintended allocations or create new domain records.
7. Approve/save or publish through the available action. Open Raffle Management and verify the result, then reopen it in Expert Mode.

## Purchase and fulfillment acceptance tests

Repeat for a raffle created in each mode and for both drawing modes.

| Test | Expected result |
|---|---|
| Buy three Five Entries bundles directly | 15 entries; $60.75 subtotal calculated by the server |
| Purchase one Gold sponsorship | 10 included entries; $100 sponsorship subtotal |
| Purchase three Gold sponsorships | 30 included entries; $300 sponsorship subtotal |
| Inspect checkout, confirmation, orders, and tickets | Correct bundle snapshot, quantity, participant, raffle, and prize/whole-raffle target |
| Repeat payment callback/completion | No duplicate entry IDs or additional charge |
| Fail/cancel payment before success | No paid raffle entries issued |
| Retry a partial fulfillment failure | Missing entries finish; previously written entries are not duplicated |
| Change bundle after an order is created but before payment | Stale checkout is rejected when its saved entitlement no longer matches current configuration; rebuild checkout |
| Change bundle after completed payment | Existing order/ticket snapshots remain unchanged |
| Disable or remove selected bundle | New selections/checkout using it are rejected; sponsorship editor requires replacement or removal of the stale allocation |
| Close raffle or pass drawing deadline | New purchases with raffle entries are rejected |
| Draw winner in controlled DEV test | Only eligible entries enter the appropriate event/prize drawing; use isolated data and avoid sending notifications to real users |
| Refund/cancel after payment | Verify the existing refund policy and ticket eligibility end to end; this change does not introduce a new automatic ticket-reversal policy |

## Validation and regression cases

- Empty bundles remain valid for legacy single-ticket raffles. An explicit empty list removes bundle configuration.
- Once any bundle is configured, direct purchases require a bundle. If every configured bundle is inactive, purchases remain unavailable rather than falling back to the single-ticket price.
- Promo codes cannot be combined with direct bundle purchases.
- Reject blank/duplicate bundle names, duplicate IDs, zero/negative/fractional entries, prices below one cent or with fractional cents, and bundles exceeding 10,000 entries.
- Reject duplicate sponsorship allocations, missing/foreign/unavailable prizes or bundles, nonpositive quantities, and more than 10,000 included entries per purchase.
- Event-level allocations must have no prize ID; prize-level allocations require an eligible prize.
- AI edits that remove/deactivate referenced bundles or change drawing mode must require allocations to be corrected before continuing.
- Verify organization and staff context, ownership rejection for another organization, API-error retry behavior, refresh/back navigation, desktop and 390px mobile controls, and keyboard access to modal actions.
- Admission tickets remain separate from raffle entry bundles and included raffle benefits.

## Verification evidence and limits

Local automated coverage includes component tests, Expert save/load requests, both shared AI editor modes, backend recommendation validation, draft-to-domain prize mapping, sponsorship quantity calculation, deterministic issuance IDs, existing sponsorship/payment regressions, and API/frontend compilation. Isolated browser fixtures cover rendered forms, Expert save/reload, event-level Add raffle bundle availability, bundle-setup navigation, and desktop/mobile AI allocation editors. Browser fixtures block all live network calls.

These checks do not replace a deployed DEV checkout, real database persistence, payment sandbox callback, order reporting, or drawing test. No deployment, real payment, customer message, or live raffle modification is part of this implementation.

## Release scope

Deploy compatible builds of Web2.0, PlatformAIAPI, and PlatformRaffleAPI. Rebuild/deploy the event create/update and sponsorship/payment functions that consume the changed PlatformLibrary assemblies. Do not deploy unrelated pre-existing working-tree changes. No new database table or standalone bundle endpoint is introduced; bundles remain on the raffle event, and sponsorship allocations remain in the existing included_raffle_bundles contract.

The normal raffle editor extension is required functionality beyond the legacy Web single-price editor. Existing module routes, tenant context, and save endpoints are retained.
