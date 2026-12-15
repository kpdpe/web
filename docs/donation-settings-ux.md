# Donation Settings UX redesign

## Implemented behavior

The existing shared Campaign / Home Page (General Fund) intake editor now presents the six supported frequencies as visible checkbox cards, followed by preselected/recommended preferences and frequency-specific amount accordions. Only one accordion opens at a time. Initial expansion follows the effective preselection; expansion alone does not dirty the form. Selection and accordion order is One-time, Weekly, Every two weeks, 1st and 16th, Monthly, Annually.

The last enabled frequency cannot be removed. Disabling the preselection picks the first remaining supported frequency and announces it. Disabling the recommendation clears it permanently; re-enabling retains amounts, descriptions, ordering, amount references, and custom permissions without resurrecting the recommendation. Select all enables six frequencies. Existing defined defaults are retained for newly enabled frequencies; frequencies without defaults start custom-only.

Amount rows contain one monetary input, one single-line description input, and a plain red trash icon. Existing row IDs and display order are retained. Add amount creates an empty row in the open frequency and focuses its amount input. Existing reordering remains available with Alt+Up/Down while focused in a row. Complete descriptions are preserved; long input text scrolls internally. Collapsed summaries wrap and limit to four amounts plus a remainder count. Custom permissions are independently editable per frequency.

Save uses the existing parent workflow. Invalid amounts show local errors, invalid collapsed panels show Configuration required, and save opens/focuses the first invalid panel. No new preview, wizard, save action, payment schedule, or processor mapping was introduced. The pre-existing parent preview and Save And Preview action remain.

## Discovery and architecture

- Web2.0: `src/app/shared/intake-editor/intake-editor.component.*`, `intake-form.ts`, `donation-intervals.ts`, and `intake-workflow.ts` own the shared configuration. Campaign, Home Page, and operator campaign support reuse these contracts. Campaign AI hydration already reads interval configurations and preserves generated amounts/descriptions.
- Intake2.0: donation and political pay-now components consume `core/donation-intervals.ts`. Hosted, embedded, and QR entry points converge on these components. Existing donor amount/description switching and per-frequency choice retention are reused.
- PlatformLibrary: `DataModel/Intake/DonationIntervalConfiguration.cs`, `DonationIntervalValidation.cs`, `IntakeSettings.cs`, and `Table/IntakeSettingsDb.cs` define the existing contract. `QRCodeModel/CampaignOperation.cs` performs revision-checked writes and preserves unrelated properties. Public reads project enabled intervals; authenticated reads retain disabled configurations.
- New checkout enforcement already runs through `QRCodeModel/DonationSelectionValidation.cs` before OneTimePay processor work and recurring creation. It reads current settings consistently and checks campaign ownership. Existing scheduled collections bypass this new-checkout check. Donation principal, rather than fee-inclusive totals, is passed to validation. Fee formulas and idempotency were not changed.
- The change extends the established configuration and utilities; no new architecture, table, API endpoint, or UI dependency was added.

## Changed files

### Web2.0

- `AGENTS.md`: standing plain-icon rule and explicit deployment / stage integration rules.
- `src/app/shared/intake-editor/donation-intervals.ts`: shared ordered frequency labels/help and enabled-only default-reference completeness validation.
- `src/app/shared/intake-editor/intake-editor.component.ts`: card selection, preselection repair, recommendation clearing, accordion state, amount errors/summaries and save focus. Removed obsolete combined-table/global-switch handlers.
- `src/app/shared/intake-editor/intake-editor.component.html`: cards, conditional preferences, compact accordions and per-frequency switches; accessible labels, state, and error associations.
- `src/app/shared/intake-editor/intake-form.ts`: supported/unique frequency validation, enabled recommendation validation, nullable custom fallback.
- `src/platform-ui.css`: shared responsive container-based layout and icon-only action styling. Unrelated local store styles are preserved during integration.
- `src/app/shared/intake-editor/intake-editor.intervals.spec.ts`: selection, dirty state, preservation, independent permissions, preselection/recommendation and save-validation coverage.
- `verification/interval-main.ts`, `verification/interval-fixture.html`: actual component fixture with six supported frequencies and long text; no live writes.
- `docs/donation-settings-ux.md`: this implementation and verification report.

### Intake2.0

- `src/app/core/donation-intervals.ts`: shared effective preselection resolver; optional/nullable custom override contract.
- `src/app/core/donation-intervals.spec.ts`: independent preselection, valid explicit choice, single-frequency fallback, and boolean inheritance cases.
- `src/app/features/donation/pay-now-customize.component.ts` and `src/app/features/political/pay-now-political.component.ts`: use the preselection resolver and retain the enabled collection.
- Matching two component HTML files: suppress recommendation badges when there is only one frequency.
- `vitest.donation-settings.config.mjs`: focused donor test runner.

### PlatformLibrary

- `DataModel/Intake/DonationIntervalConfiguration.cs`: nullable `AllowCustomAmount` distinguishes absent override from explicit false.
- `DataModel/Intake/DonationIntervalValidation.cs`: shared effective custom permission resolver, enabled-or-absent recommendation validation, and disabled completeness handling.
- `tests/DonationIntervalChecks/Program.cs`: JSON/PocoDynamo true/false/missing round trips and new-checkout enforcement; recommendation clearing retention.

## Data model and API compatibility

Existing identifiers remain `onetime`, `weekly`, `bi-weekly`, `1st and 16th`, `monthly`, `annually`. Existing fields remain `recurring_frequencies`, `default_frequency`, `recommended_frequency`, `allow_custom_donation`, `predefined_amounts`, `interval_configurations`, and `configuration_revision`. There is no new persisted property: the existing `interval_configurations[].allow_custom_amount` is now nullable in C# so absence inherits the global permission. Explicit true and false override the global value and survive JSON and DynamoDB serialization.

All retained interval records remain in administrative save payloads. The legacy global flag is preserved rather than collapsed from mixed permissions. Legacy non-monthly/monthly preset interpretation is preserved by the established migration resolver. No bulk data migration, AI regeneration, or database rewrite is required. Loading does not dirty the form.

Revision-checked writes and existing old-client rejection prevent a client omitting interval configurations from erasing upgraded settings. Existing authentication, tenant keys, ownership checks, cache invalidation and plain-text description rendering are unchanged. A disabled saved recommendation must be cleared before submitting an upgraded configuration.

The existing capability/currency guard remains: a server that does not advertise interval support, or an unsupported non-USD checkout, retains the legacy editor. The platform's existing interval-specific checkout supports USD only; this task does not introduce payment processing for other currencies. Roll out supported backend contracts before exposing mixed permissions to older clients.

## Verification

- Admin focused Vitest suites cover form serialization, workflow save/readback, access routing, interval validation and editor state.
- Backend executable: 51 checks passed, including JSON and PocoDynamo serialization, false/missing fallback, fixed/custom-only amounts, disabled frequency checkout rejection, precision, minimum, duplicate values, configuration revisions and retained disabled configuration.
- Donor Vitest: 7 tests passed, including the existing per-frequency selection and amount/description cases plus new preference and fallback cases.
- Web2.0 full development build and actual-component verification build passed.
- Intake2.0 full development build passed (`--preserve-symlinks` is required for fonts in the cross-drive dependency junction).
- Required platform UI, component-file, Angular control-flow, workflow-action, button-presentation and Go Back audits passed.
- Actual-component headless Edge checks passed: all six cards; last-frequency protection; conditional preferences; select all; independent custom permissions; custom-only and fixed-amount states; collapsed error status; save expansion; new-row focus; duplicate validation; no browser exceptions; and no horizontal overflow at measured 300px and 324px narrow panels and a wider desktop panel.
- Screenshots and logs are in the task workspace `donation-settings-evidence` and `donation-settings-*-tests.log`. Screenshots are rendered implementation evidence using isolated test data, not live organization records.
- Initial build/test setup failures were corrected: dependency linking, cross-drive fonts, asynchronous UI assertions, and Syncfusion input focus binding. These failed attempts are not counted as passes.

Live authenticated save/reload against an organization, actual processor transactions, screen-reader testing, and production deployments were not performed. Unit/serialization tests do not establish live payment-provider acceptance. Existing unrelated C# warnings remain. No hosted stage/production release is authorized by the local-server request.

## Local testing and release order

The normal Web2.0 development server uses `http://127.0.0.1:4317` and the real DEV API. Open the existing Donation Intake > Giving Options panel in Campaign or Home Page settings. Local frontend edits use DEV authentication and write DEV records when saved. The local browser fixture is separate and blocks external calls.

Commit the changes and integrate the focused commits into each repository's local stage branch. Do not push a deployment-triggering branch or deploy stage/production without explicit instruction. For an authorized hosted rollout: (1) update backend model/validation in dependent settings/payment/recurring Lambda packages, (2) release donor readers, (3) release the admin editor; verify legacy behavior and the pipeline source revision at each step. Use the existing pipeline and source-branch provenance rules.

No new feature flag is required because the existing capability gate remains. Roll back UI presentation independently if necessary, but retain upgraded readers/validation while mixed permissions exist. Reverting to a global-only reader can ignore explicit restrictions; do not remove interval data or overwrite saved configurations during rollback.

## Stage integration verification

Focused commits were integrated into refreshed local stage branches without a push or deployment. Existing stage CSS and donor deep-link / first-selection guards were preserved during conflict resolution. The stage donor `giving-frequency-link.ts` reuses the preselection resolver for enabled defaults while retaining legacy missing-collection behavior and valid URL hints. Its existing deep-link tests and a disabled-default case are included in the focused stage test runner. Final local admin test run: 74 passed.
