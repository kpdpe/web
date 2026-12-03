# Store print-on-demand UI

Scope: Web2.0 only. Product editing retains the existing Store routes, organization context, image requirement, save flow and local inventory behavior. POD products instead require shipping and separate items per size/color. Provider IDs and variant mappings support future adapters; only registered/configured backend adapters can fulfill an order.

Enable Print on demand in the item editor. Enter Printful's sync variant ID, or add another implemented service and its variant/SKU. Save before checking a two-letter destination country. The preview displays the backend's selected provider and eligible alternatives, uses country allowlists and priorities, and is not a delivery-rate or inventory quote. Editing the mapping/country cancels stale previews. Disabling POD explicitly clears its mapping; ordinary legacy saves omit it.

Orders show provider status, remote order IDs and validated HTTPS shipment links. POD customer/shipping fields are immutable after checkout, including international addresses; notes and local status remain editable. Changing local status does not cancel production or refund a payment.

API contract: GET /organization/{organizationid}/storeitems/{itemid}/print-on-demand-options?country_code=GB. Existing item writes carry print_on_demand. Existing order reads carry print_on_demand_fulfillments. Configuration and checkout selection stay on the backend.

Validation on 2026-10-13: production build passed (existing dependency optimization warnings); all 26 focused Store tests passed using tsconfig.pod.spec.json. Platform UI, component-file, control-flow and Go Back checks passed. The default test compilation is blocked by pre-existing sponsorship-orders.component.spec.ts references to removed component properties. Focused configuration isolates the Store tests without changing those unrelated tests.

Desktop (1440px) and mobile (390px) isolated browser checks cover the product country preview and provider order display with mocked responses; screenshots/results are under artifacts/pod-ui. No remote customer records were accessed or changed and no orders were submitted. Live end-to-end verification requires the gateway stage deployment and provider environment configuration described in PlatformStoreAPI/infrastructure/pod-gateway/README.md.
