# Shared component consolidation — 1 October 2026

Web2.0 now reuses six shared components instead of maintaining copies inside module pages. The source comparison used `E:/GiveAnywhere/WebApps/GoGiveAnywhere.Web`, reference `origin/develop`, especially its shared promo-code editor/list, intake customizer, submenu, and Event/Class location fields.

| Repeated responsibility | Shared implementation | Consumers |
| --- | --- | --- |
| Promo-code form and field errors | `src/app/shared/promo-codes/promo-code-editor.component.*` and `promo-code-form.ts` | Event, Class, Raffle, Store |
| Promo-code grid and actions | `src/app/shared/promo-code-grid/promo-code-grid.component.*` | Event, Class, Raffle, Store |
| Complete intake settings editor | `src/app/shared/intake-editor/intake-editor.component.*` and `intake-form.ts` | Campaign management, Home Page configuration |
| Class navigation | `src/app/shared/class-navigation/` | Management, class editor, orders, promo codes, transportation provider, pickups |
| Location fields | `src/app/shared/location-fields/` | Event and Class editors |
| Image selection, preview and removal | `src/app/shared/image-field/` | Event and Raffle editors |

The intake component includes Appearance, Layout, Giving Options, Payments, bank selection, preview, and save/reset controls. Shared form helpers own control creation, amount groups, hydration, payload mapping, and cross-field validation. Context parameters preserve existing Campaign/Home defaults, validators, null handling and legacy flag interpretation. Parent pages retain API operations, loading/error state, organization context, confirmations, and preview revision updates.

The promo grid preserves module columns, page-size options, search/clear, sorting, edit links, deletion events, Store active-state display, and the Class usage-report action. The actual deletion/confirmation remains with the page. Column definitions remain stable between change-detection passes. Both shared editors provide Syncfusion checkbox selection locally.

Identical API array normalization now reuses `core/api/api-response.ts` across seven services; three identical object normalizers reuse it too. Existing service exports remain compatible. Twenty repeated error handlers now use three explicitly distinct shared functions in `core/api/api-error.ts`, preserving their different message precedence. Store's recursive object normalization and differing response contracts remain separate.

`AGENTS.md` records the mandatory reuse rule, including reusable UI embedded in pages. Shared host layout rules are in `src/platform-ui.css`.

## Audit and scope

Run `node tools/audit-component-reuse.mjs --check`.

The final scan examined 706 application TS/HTML/CSS source files (excluding test files and generated JavaScript). It found zero exact full-component duplicates and zero cross-file template sections of at least 800 normalized characters. The comparison includes external templates and styles, so identical empty class scaffolds with different public-page content are not falsely merged. The Feature and Solutions Class marketing pages have different content and remain distinct.

This is an exact-match audit plus manual review of the selected workflows, not a proof that every possible near duplicate or small repeated element has been eliminated. Module-specific route shells, persistence contracts, and differing workflows remain with their owners. Full Web migration parity is not claimed by this refactor.

## Validation

- Full Angular development build passed.
- Focused suite: 10 files, 57 tests passed. Includes real Syncfusion promo-editor template tests, shared intake round-trip/default/validation tests, grid contracts, API errors and existing Campaign/Home/Store workflow tests.
- `node tools/check-component-files.cjs`: 193 components, no errors.
- `node tools/audit-component-reuse.mjs --check`: passed.
- Browser verification used an isolated sample-data preview. Desktop and 390px mobile checks covered intake tabs, donation amount add/remove, tracking switch and conditional fields, promo validation, Class navigation, grid pagination/rendering, horizontal scrolling and Class report action. The mobile grid remained inside the 390px page; its 343px content viewport scrolled across 1150px of columns. No backend records were changed. The sample preview intentionally does not load a real payment-intake URL.
- Existing global UI check failures remain in `shared/sponsorship/sponsorship-packages.component.html`: `included_admissions` and `display_order` use centered data columns. Confirmed present in HEAD before this refactor.
- The default all-spec TypeScript compilation also has pre-existing stale SponsorshipOrdersComponent test references (`eventId`, `events`, `eventType`, `selectEvent`). The focused configuration isolates this refactor's verification; it does not hide or fix those unrelated failures.

Focused test invocation:

```powershell
node node_modules/@angular/cli/bin/ng.js test --watch=false --ts-config tsconfig.reuse.spec.json --runner-config vitest.reuse.config.mjs --include 'src/app/shared/intake-editor/*.spec.ts' --include 'src/app/shared/promo-codes/*.spec.ts' --include 'src/app/shared/promo-code-grid/*.spec.ts' --include 'src/app/core/api/*.spec.ts' --include 'src/app/features/campaign/campaign-remediation.spec.ts' --include 'src/app/features/home-page-configuration/home-page-parity.spec.ts' --include 'src/app/features/store/store-parity.spec.ts'
```

The Syncfusion dependency-inlining runner configuration allows tests to instantiate the real controls. jsdom reports unsupported pseudo-element style inspection; the focused suite passes, with responsive rendering checked separately in a browser.
