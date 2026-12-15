# Store creation redesign and backend integration

Updated December 4, 2026. The local implementation now connects the fulfillment-first editor to categories, generated images, authoritative pricing, multioption publishing and checkout. Nothing was deployed and no real provider product or paid order was created during verification.

## User flow

On-hand Inventory retains the existing item form and checkout contract. New Print on Demand items browse real backend category metadata, search the complete supported catalog, choose a product, select up to 20 actual combinations, upload artwork or use the organization logo, generate product images, select a storefront image, estimate proceeds and publish. Listing state is preserved when switching workflows. Private editor drafts retain artwork, option IDs, destination and both listing snapshots; restored drafts require new previews and estimates.

The editor polls the asynchronous preview service, discards outdated results, and uses permanently stored images returned by the backend. Unknown or negative proceeds block publishing. Estimates show production and shipping for every selected option, configured platform/processing fees, and the proceeds range in review. A changed quote unlocks editing without creating another provider product. Existing publication retries resume the immutable server snapshot.

## Source locations

- Editor: this checkout's `src/app/features/store/` publisher component, item editor, Store service, category helper and DTOs; global styling in `src/platform-ui.css`.
- Backend: `E:/GiveAnywhere/Platform/PlatformStoreAPI`.
- Shared models: `E:/GiveAnywhere/Platform/PlatformLibrary`.
- Full API contracts, storage/cache design, compatibility and rollout instructions: [MERCHANDISE-INTEGRATION.md](../../../Platform/PlatformStoreAPI/MERCHANDISE-INTEGRATION.md).

The implementation has been transferred from the isolated checkouts into the actual E-drive repositories, preserving newer unrelated changes. Changes remain uncommitted on the existing branches. Release both backend repositories together with this editor after following the deployment-branch rules.

## Verification

- Angular development build passed.
- 27 focused Angular tests passed across four suites, including real category hierarchy, multioption selection, stale preview prevention, quote invalidation and safe publication recovery.
- Platform UI, component-file, control-flow, workflow-action, button-presentation and Go Back checks passed.
- Isolated browser regression passed at 1440px and 390px: inventory defaults, hiding the blank POD form, featured/all categories, search and empty results, two option selection, artwork upload, asynchronous preview, image selection, shipping/fee quote, workflow preservation, no document overflow, publishing and published-item reload.
- 170 backend regression checks passed; publishing/checkout/item-update builds passed. Existing compiler nullable warnings remain; no new compilation errors were left unresolved.

```powershell
node node_modules/@angular/cli/bin/ng.js build --configuration development
node node_modules/@angular/cli/bin/ng.js test --watch=false --ts-config tsconfig.pod.spec.json --runner-config vitest.commissions.config.mjs --include 'src/app/features/store/store-item-edit.page.spec.ts' --include 'src/app/features/store/store-pod-discovery*.spec.ts' --include 'src/app/features/store/store-pod-publishing.spec.ts'
node tools/check-store-creation-redesign.cjs
```

The browser script expects an isolated build server on port 4328 and intercepts external and `/dev-api` calls. Screenshots/results in `artifacts/store-creation-redesign/` use the existing default product image as a fixture. They demonstrate layout and workflow, not actual supplier rendering. Local node_modules junctions are validation dependencies, not release artifacts.

## Supported scope

Current provider support is US availability, USD estimates, one supported primary placement, up to 20 options and one selling price. The estimate assumes nonprofit-paid standard shipping and fees for a domestic Visa payment; optional supporter fee coverage and taxes are excluded. Actual checkout and supplier charges can differ. No full design editor, arbitrary print placement, per-option selling prices, new tax rules or payment/refund changes are claimed.

The release still needs coordinated deployment and authorized live DEV verification. The source changes include additive gateway routes and preserve existing Lambda identities and persistent data structures. See the backend handoff before promotion or rollback.
