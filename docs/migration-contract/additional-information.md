# Additional Information port — 29 September 2026

## Implemented locally

All five Web2.0 editors (Event, Class, Raffle, Auction, Store) bind **Additional Information Required** to the parent form. Enabling it reveals **Additional Information From Attendee** with **Add Data Request**. The shared component supports field labels/types, required/optional answers, display order, editing, confirmed deletion, pagination, error/retry states, and protected private fields. Class additionally supports its validation ranges, option lists, and class-specific promo selection.

Source reference: `GoGiveAnywhere.Web` `origin/develop`, `src/app/shared/registration-additional-info/registration-additional-info.component.ts/html`, Event's `add-edit-event`, Class's `add-edit-class`, the Event/Class services, and `common/api-path.ts`. The source checkout was not modified.

Existing Event/Class field endpoints and payloads are preserved. Adding, editing, and deleting a data request save it immediately through an explicit field action; the parent Save button persists the enable toggle. New parent records must be saved before fields can be attached to their ID. Switching the toggle off does not delete field definitions.

## Justified extensions

Web has field routes only for Event/Class. For Raffle/Auction/Store, the existing channel detail/update endpoints now carry field definitions and field-only mutations. This keeps domain-owned services and avoids new gateway URLs or misleading reuse of the ticket endpoint for a storefront.

- Detail response: channel object includes `data_fields: DataField[]` and `require_additional_info`.
- Update request: `data_field_changes: { action: "create", datafield: DataField }`, `{ action: "update", datafields: DataField[] }`, or `{ action: "delete", datafield_id: string }`.
- Field-only writes check parent ownership and field membership, preserve private fields, and return before normal channel-setting updates. They do not reset dates, visibility, names, prices, or the enable flag.
- Raffle/Auction reuse the persisted Event flag. Event creation now also accepts that flag.
- Store adds the flag to its create/update/read/storage models. An omitted update flag preserves the existing value for older clients.
- Store and Raffle order requests accept `additional_info`, validate against the enabled channels before order writes, and retain canonical answers on the order. Store checks catalog membership; staff Raffle orders use the resolved owner context.
- Auction's one-time payment accepts `additional_info`, validates it before payment processing, carries it through PaymentInfo, and retains it in Auction payment details. It does not collect the information on every bid.

Answer shape follows Web's Event contract: `{ datafield_id, item_data }`. The server derives label, type, required status, and option extensions from saved definitions. It rejects missing required answers, duplicate/foreign field IDs, invalid type/range/pattern/option values. Boolean `false` and numeric zero remain valid answers.

## Checkout frontend integration still required

The current frontends serving `stage.campaign.gogiveanywhere.com` and `stage.givenow.gogiveanywhere.com` were not found in the available local repositories. The local Intake and WhiteLabel repositories do not contain the current channel checkout screens. Their repository location has been requested from the user.

In those existing checkout screens, fetch channel details, show saved `data_fields` in `display_order` only when `require_additional_info` is true, collect/validate values, and submit `additional_info` with the existing Store checkout, Raffle order, or Auction one-time payment request. Preserve answers across checkout steps and payment retries. Event/Class checkout must keep its existing contracts.

Do not describe the end-to-end checkout work as complete until this integration is made and verified. The new enabled channels require the updated backend and checkout frontend to be released together. API gateway body mappings, if any routes are still using legacy non-proxy integrations, must forward the new properties.

## Verification and limitations

- Angular compilation and isolated HTTP/behavior tests cover field CRUD, tenant context, toggle payloads, stale-load handling, error recovery, private-field protection, and ordering.
- Angular template parsing checks each toggle is inside its form group and each editor is bound to the enable state. Repository global-UI and component-file checks pass.
- Backend builds cover Store create/update/checkout, Raffle ordering, and Auction one-time payments. A local test executable covers validation and JSON/backward-compatibility contracts.
- Live desktop/mobile editor verification is pending: the available browser session redirects to DEV login. No authenticated session was available for visual checks.
- No deployment, commit, push, payment, outreach, or live order mutation was performed. Passing builds/mocked checks do not establish DEV API persistence or full checkout parity.

Changed backend repositories: PlatformLibrary, PlatformStoreAPI, PlatformRaffleAPI, PlatformPaymentAPI. Existing unrelated release-script changes and PaymentAPI infrastructure edits were preserved.
