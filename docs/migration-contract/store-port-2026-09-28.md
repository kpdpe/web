# Store migration audit — 28 September 2026

## Reference and scope

Legacy Web `origin/develop` at `11654ff19bbcde3f87a2e5565f4b336d122040fb` supplied the behavior and API contracts. Web2.0 retains its Angular/Syncfusion implementation, organization/staff route guard, shared page styles, and external component files. Changes are limited to Store, a scoped shared stylesheet addition, and the missing legacy import icon.

## Parity inventory

| Area | Implemented behavior |
| --- | --- |
| Routes | Preserves all 13 legacy Store routes, plus Web2.0 item and inventory list routes. |
| Navigation | Add Store exposes General Information. Saved stores expose General Information, Add Store Items, Import Store Items, Inventory, and Downloads. Item links use separate route segments. Scoped inventory returns to its store. |
| Store | Dashboard open campaigns and first-campaign default; preserves an existing campaign absent from the open list; required name/description; staff ownership; raw base64 image payload; drag/drop and removal; opening requires items; create requires a confirmed returned store ID. |
| Items | Wrapped `storefront_items` API payload, price minimum 1, required image, shipping flag, one/two attributes and field availability, inventory flag, edit/delete links scoped to the selected store. |
| Import | Organization item choices exclude items already in the store; selected IDs are submitted to the legacy import endpoint; refresh after success. |
| Attributes | Required name, description and field labels/descriptions; source field collection and update ID; save/loading guards. |
| Inventory | Only inventory-managed items; aggregate stock from combination rows; editable quantities/thresholds; `inventory_field_items` request schema; nonnegative validation and duplicate-submit protection. |
| Orders | Paid/ordered/delivered statuses; customer/address/shipping data; read-only purchased items, discounts and total; nested `storefront_order` update body. |
| Promo codes | Store and item categories including mixed category groups; source discount attributes; saved selections retained; organization-zone calendar conversion with DST support; missing timezone blocks save. |
| Downloads | QR asset transfer and Store block HTML dialog using shared download services. Loading remains active through the file transfer. |
| Error handling | API business failures carried inside HTTP 200 responses are raised as errors; unsuccessful mutations do not show success or navigate away. Failed edit loads block saves. |
| Guide Me | Ten contextual instruction/video topics extracted from Web: Add Store, Edit Store, Add Store Items, Import Store Items, Inventory, Downloads, Item Attributes, Promo Codes, Orders, Attribute Fields. |

The source Guide Me is contextual help, not a creation wizard. It has no previous/next creation steps or wizard completion endpoint. The port preserves that source behavior instead of inventing a second creation flow.

## Verification

- Focused Store suite: 16 tests across 2 files passed. Tests cover source payloads, route scoping, campaign association/default, staff ownership, false-success responses, import filtering, inventory validation, item submission, order updates, mixed promo groups and timezone conversion. Syncfusion modules are mocked in these unit tests; they do not certify widget interactions.
- Angular application compilation (`ngc -p tsconfig.app.json --noEmit`) passed.
- Platform UI check: 83 grids, 34 date grids, no errors.
- Component-file check: 174 components, no errors.
- Authenticated DEV browser: Add Store, existing Store editor and campaign restoration, five existing products, Add Item navigation, import choices including the last option, inventory list and size quantities/thresholds, Store block HTML response, and contextual Guide Me verified. Inventory keyboard activation uses Space within the Syncfusion grid.
- Guide Me was checked at 390 × 844, including reaching the final topic. Desktop Store editor and inventory layout were visually inspected. The missing Import Store Items icon discovered during inspection was restored from the source repository.

## Release limitations

- Production bundling compiles but fails the existing initial-bundle budget: changed build 3.13 MB, 34.46 kB over the 3.10 MB limit. A separate untouched HEAD baseline also fails at 3.13 MB, 34.13 kB over. The limit was not increased. The final small workflow changes were checked through application compilation and focused tests, not another production bundle run.
- No real DEV records were created, modified or deleted during verification. Live persistence, uploads, QR file completion, order updates and promo scheduling still require an end-to-end acceptance run with disposable test records. Contract tests are not a substitute for that run.
- Browser evidence covers the stated screens and mobile Guide Me; it does not certify every Store screen at every viewport or with long production datasets.
- No backend changes, deployment, commit or push were performed.
