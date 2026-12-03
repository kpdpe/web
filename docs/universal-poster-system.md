# Universal poster generation — Phase 15 delivery report

Date: 2026-10-11. Target: GiveAnywhere Web2.0. **Implemented locally; not production-ready and not deployed.**

## Implementation and architecture

Repository discovery used legacy Web (`E:\GiveAnywhere\WebApps\GoGiveAnywhere.Web`, `origin/develop`) as the reference, Web2.0 (`E:\GiveAnywhere\WebApps\Web2.0`) as the target, and PlatformLibrary / PlatformQRCodeAPI for existing short-link, poster, publication and class recurrence contracts.

Legacy Web downloads consume existing server-generated poster/QR assets. Those contracts remain intact. Web2.0 already provides authenticated channel services, organization profile retrieval, channel defaults, recommendation image resolution, short-link resolution, Syncfusion controls, `qrcode` and `jspdf`. The implementation reuses these instead of adding a backend poster service.

One shared adapter model, canvas renderer and Angular editor serve Campaign, Event, Store, Raffle, Auction and Class/Workshop. Three styles and five formats are settings of this engine, not separate templates. The browser produces a single-page raster PDF or PNG from the same canvas used for preview. Raster PDF makes preview/export consistent; selectable/vector PDF text is not supplied. No new application dependency was added.

Default: Photo + White — Ink Saver, Letter PDF, white background, dark text, compact contained image, black QR, printer-safe margins. Minimal omits the image initially and renders in grayscale. Full Color uses organization color accents with dark-text fallback for pale brands and supports all digital sizes.

Image priority: local poster selection, published image, existing recommendation image, existing channel default. There is no AI generation call. Failed remote images fall back to the default; if both fail, a warning accompanies a valid text-only poster. Image adjustments affect the poster only. The image box is limited to 20% of page height; aspect-ratio containment may leave additional white space.

The editor supports isolated headline/subtitle/description edits, image upload/default selection, reset, live preview, styles, formats, branding/QR visibility, grayscale and reduced image ink usage. Long content produces an actionable error instead of clipping. An empty headline blocks rendering. Late recommendation changes do not discard open edits.

Existing saved short links are reused; no channel URL is constructed from an ID. Drafts are labeled, omit the QR, and cannot download a distributable poster. Canvas text rendering does not interpret HTML. Channel reads reuse existing authenticated services; campaign membership is checked before the campaign-info read. Organization/session changes close and clear the editor. Image caches are per editor and capped at 32 entries. Asynchronous stale results are ignored.

Dates use the organization timezone, including the session's actual PST/PDT offset. For example: **First Session: 10/25/2026 / 10:00 AM (PDT)**. No separate organization-timezone field is printed. Existing schedule summaries are preferred; persisted iCalendar rule fields are described when a summary is absent. Occurrence expansion and schedule persistence remain owned by the existing backend.

Generate Promotional Poster is integrated into the existing AI Assistant publication/completion card and channel download/management areas. The former publication poster action now opens this same editor. No journey orchestration, payment, registration, checkout or publishing API was changed.

## API, database and deployment changes

- **No new or modified backend endpoints, Lambdas, tables, persistence structures or API contracts.**
- Poster edits and image selections are transient browser state; there is no channel update request.
- Existing legacy server poster downloads remain available.
- No production deployment, customer channel mutation, AI-image generation, purchase, registration or outbound communication was performed.
- The frontend needs its normal build/release process after the outstanding release gates are resolved.

## Verification evidence

Evidence directory: [artifacts/poster-validation](../artifacts/poster-validation/).

| Verification | Result |
|---|---|
| Development Angular build | PASS — [build.log](../artifacts/poster-validation/build.log) |
| Poster, timezone and download unit tests | PASS — 56 tests / 4 files, [unit-tests.log](../artifacts/poster-validation/unit-tests.log) |
| Publication, poster handoff and image-readiness regression tests | PASS — 49 tests / 3 files, [regression-tests.log](../artifacts/poster-validation/regression-tests.log) |
| Full existing frontend suite | BLOCKED at compilation — sponsorship-order tests reference nonexistent `eventId`, `events`, `eventType`, `selectEvent`; [full-regression.log](../artifacts/poster-validation/full-regression.log) |
| Shared UI / separate component checks | PASS — 84 grids, 33 literal-date grids, 228 components, zero errors |
| Git whitespace check | PASS; only repository line-ending warnings |
| 90 export combinations | PASS — 36 PDFs and 54 PNGs, [results.json](../artifacts/poster-validation/results.json), [matrix.log](../artifacts/poster-validation/matrix.log) |
| QR decode | PASS for all 90 exported files; PDFs decoded after PDF.js rasterization |
| Structural validation | PASS: one-page Letter/A4 PDFs with correct physical sizes; PNG dimensions 1080×1350, 1080×1080, 1080×1920; monochrome pixel checks |
| Responsive editor | PASS: 1440×1000, 768×1024, 390×844; no horizontal overflow, last dropdown option reachable, download reachable |
| Editor isolation/failures | PASS: source unchanged, reset, no refetch on cosmetic edits, duplicate download prevention, late recommendation preservation, tenant-switch clearing, network/unauthorized error display, unsupported image rejection; [editor-results.json](../artifacts/poster-validation/editor-results.json) |
| Export failure injection | PASS: long text, draft/hidden QR, QR generation, PDF failure, PNG failure; recorded in results.json |
| Image and content failure checks | PASS: expired URL/default fallback, all images failed/text warning, missing logo/optional data, reversible grayscale/ink saver, literal script text, empty headline; [failure-results.json](../artifacts/poster-validation/failure-results.json) |

Measured local synthetic-fixture timings across the final 90-run: preview **10.1–175.7 ms**, export **12.4–2276.5 ms**. These exclude live API latency and real remote image download time, and are not production performance guarantees. No percentage of ink savings is claimed.

The full-suite compilation blocker is in `src/app/shared/sponsorship/sponsorship-orders.component.spec.ts`; neither that test nor its component was modified by this poster work. Full application regression remains unverified, even though the focused tests and application build pass.

## Acceptance criteria

PASS below means the stated executed local verification passed; it does not imply live production validation. Fixtures use synthetic organization/channel data and test artwork. Their QR strings are fixture destinations, not verified public landing pages.

| Criterion | Status | Method and evidence / remaining gate |
|---|---|---|
| AC-01 Universal channels | PASS | Six adapters tested; all six channels export through the same renderer in all 15 combinations each. Live authenticated end-to-end channel reads remain part of the release checklist. |
| AC-02 Ink-efficient default | PASS | Default settings tested; all six Letter previews reviewed: white page, compact image, dark text, black QR, one page, safe margins. |
| AC-03 Minimal B&W | PASS | All 30 minimal exports checked for grayscale pixels; representative PDF reviewed; image omitted by default. |
| AC-04 Full Color | PASS | All six channels × three digital formats exported/decoded; representative portrait, square and story reviewed. |
| AC-05 AI reuse | PASS | Existing image-resolution helper and defaults reused; no AI generation service in poster code; no source writes; image-priority tests pass. |
| AC-06 Image fallback | PASS | Four image-status adapter tests plus actual browser expired-image/default and all-image-failure tests pass. |
| AC-07 Image controls | PASS | Browser pixel comparison verifies grayscale/ink-saver changes and exact restoration; preview/export use the same canvas; QR is rendered separately. |
| AC-08 QR accuracy | BLOCKED | All 90 exported QR strings decode correctly to fixture input URLs. Real published URL resolution and representative physical-device scans have not been performed. |
| AC-09 Drafts | PASS | Missing/unsafe URL and draft tests; rendered drafts/hidden-QR decode to no QR; editor disables distributable download. |
| AC-10 Dates/recurrence | PASS | UTC normalization, DST and Oct 25 PDT / Nov 15 PST tests; weekly count and monthly ordinal recurrence tests. Live complex schedule comparison against backend occurrence output is still recommended. |
| AC-11 Channel content | PASS | Six adapter/renderer fixtures validate titles, CTA, channel details and saved links; missing optional values omitted. Actual customer record completeness is not certified. |
| AC-12 Poster editor | PASS | Browser checks source immutability, reset, no cosmetic-edit reads and preserved destination; same canvas exported. |
| AC-13 Five formats | PASS | All 90 files validated; one-page Letter/A4 physical dimensions, all three exact PNG sizes, QR decode and representative visual review. |
| AC-14 Print quality | PASS | PDF.js renders of all six Letter files reviewed in grayscale; one page, white margins and legible layout. This is a digital print-preview review, not physical printer/toner testing. |
| AC-15 Branding/isolation | BLOCKED | Two synthetic organization branding adapters and session-switch clearing pass. Actual two-organization authenticated branding/isolation verification is outstanding. |
| AC-16 AI Assistant | PASS | 49 focused publication/image/handoff tests pass; all six poster handoffs use the shared editor, no journey completion/restart emitted by poster action. |
| AC-17 Security | BLOCKED | Client owner mismatch, unsafe image URLs, literal script text and session change tested. Actual backend cross-tenant denial and private asset authorization require authenticated live verification. |
| AC-18 Responsive UI | PASS | Real Angular/Syncfusion fixture tested and screens captured at desktop, tablet and mobile; dropdown last option/download remain reachable. |
| AC-19 Error handling | PASS | Unit/browser fault injection covers missing/expired/failed image, missing logo/data, invalid URL, QR/PDF/PNG failure, network/unauthorized errors, long text and unsupported upload. |
| AC-20 Backward compatibility | BLOCKED | Focused regression passes, contracts untouched. Full suite cannot compile due to existing sponsorship tests; transaction/registration end-to-end flows have not run. |
| AC-21 Performance | NOT TESTED | Timings, bounded cache, no refetch, duplicate prevention and cleanup verified. Sustained-session memory profiling/repeated real-image cycles were not performed, so the entire criterion is not marked PASS. |
| AC-22 Test coverage | BLOCKED | New adapter, browser renderer/editor and existing focused tests executed. Full existing regression and real authorization verification remain blocked as above. |
| AC-23 90 combinations | PASS | 90/90 final exports, exact dimensions, decoded QR destinations, grayscale checks and no page exceptions. See matrix below and machine-readable results. |
| AC-24 Report | PASS | This report documents implementation, architecture, changed files, evidence, samples, limitations and release recommendation. |

## 90-combination matrix

Each cell represents one exported and validated file. Names use `workshop` for Class/Workshop, `photo` for Photo + White, `minimal` for Minimal B&W and `color` for Full Color.

| Channel | Style | Letter | A4 | Portrait | Square | Story |
|---|---|---|---|---|---|---|
| campaign | photo | PASS | PASS | PASS | PASS | PASS |
| campaign | minimal | PASS | PASS | PASS | PASS | PASS |
| campaign | color | PASS | PASS | PASS | PASS | PASS |
| event | photo | PASS | PASS | PASS | PASS | PASS |
| event | minimal | PASS | PASS | PASS | PASS | PASS |
| event | color | PASS | PASS | PASS | PASS | PASS |
| store | photo | PASS | PASS | PASS | PASS | PASS |
| store | minimal | PASS | PASS | PASS | PASS | PASS |
| store | color | PASS | PASS | PASS | PASS | PASS |
| raffle | photo | PASS | PASS | PASS | PASS | PASS |
| raffle | minimal | PASS | PASS | PASS | PASS | PASS |
| raffle | color | PASS | PASS | PASS | PASS | PASS |
| auction | photo | PASS | PASS | PASS | PASS | PASS |
| auction | minimal | PASS | PASS | PASS | PASS | PASS |
| auction | color | PASS | PASS | PASS | PASS | PASS |
| workshop | photo | PASS | PASS | PASS | PASS | PASS |
| workshop | minimal | PASS | PASS | PASS | PASS | PASS |
| workshop | color | PASS | PASS | PASS | PASS | PASS |

## Samples and visual review

**Synthetic test samples only; do not distribute their fixture QR links.** No AI generation was requested for these tests; simple test artwork makes aspect ratio and grayscale behavior inspectable. Real customer imagery was not used.

Photo + White Letter PDFs, visually reviewed for every channel:
- [Campaign](../artifacts/poster-validation/campaign-photo-letter.pdf)
- [Event](../artifacts/poster-validation/event-photo-letter.pdf)
- [Store](../artifacts/poster-validation/store-photo-letter.pdf)
- [Raffle](../artifacts/poster-validation/raffle-photo-letter.pdf)
- [Auction](../artifacts/poster-validation/auction-photo-letter.pdf)
- [Class/Workshop](../artifacts/poster-validation/workshop-photo-letter.pdf)

Additional reviewed combinations cover the remaining style/format dimensions:
- [Class Minimal B&W A4 PDF](../artifacts/poster-validation/workshop-minimal-a4.pdf)
- [Event Full Color Portrait PNG](../artifacts/poster-validation/event-color-portrait.png)
- [Store Full Color Square PNG](../artifacts/poster-validation/store-color-square.png)
- [Auction Full Color Story PNG](../artifacts/poster-validation/auction-color-story.png)

[Representative visual contact sheet](../artifacts/poster-validation/contact-sheet.png) and [six-channel grayscale Letter review](../artifacts/poster-validation/grayscale-print-review.png). Desktop/tablet/mobile editor screenshots and mobile download area are in the same evidence directory. Representative visual inspection found no clipping or stretched images. Other combinations received automated structural/QR validation, not individual manual visual inspection.

## Changed files for this implementation

Paths are relative to Web2.0; pre-existing unrelated working-tree changes are excluded.

| File | Purpose |
|---|---|
| src/app/shared/poster/poster-model.ts | Shared six-channel document adapter, settings, styles/formats, date/schedule/branding/image policy |
| src/app/shared/poster/poster-model.spec.ts | Adapter, defaults, image states, source immutability, tenant, URL, DST and recurrence tests |
| src/app/shared/poster/poster-renderer.ts | Cached canvas layout, image adjustments, QR, safe content fitting, PDF/PNG export |
| src/app/shared/poster/poster-editor.component.ts | Authenticated data reads, transient editor state, debounce, upload/reset/download and cleanup |
| src/app/shared/poster/poster-editor.component.html | Syncfusion editor controls and live preview |
| src/app/shared/poster/poster-editor.component.css | Separate component stylesheet; layout centralized globally |
| src/platform-ui.css | Shared poster dialog/layout/responsive rules |
| src/app/shared/downloads/channel-downloads.component.ts | Import shared editor |
| src/app/shared/downloads/channel-downloads.component.html | Shared channel download entry |
| src/app/features/campaign/campaign-edit.page.ts | Import shared editor |
| src/app/features/campaign/campaign-edit.page.html | Campaign download entry |
| src/app/features/store/store-edit.page.ts | Import shared editor |
| src/app/features/store/store-edit.page.html | Store download entry |
| src/app/features/auction/auction-management.page.ts | Import shared editor |
| src/app/features/auction/auction-management.page.html | Auction management download entry |
| src/app/features/ai-assistant/campaign-published.component.ts | Shared editor handoff, replacing standalone HTML poster implementation |
| src/app/features/ai-assistant/campaign-published.component.html | Shared entry on published/draft completion cards |
| src/app/features/ai-assistant/campaign-published.component.spec.ts | Extend Syncfusion module mocks for imported editor; existing behavioral expectations retained |
| src/app/features/ai-assistant/event-poster-download.spec.ts | Shared editor handoff coverage for six channels and busy state |
| tools/poster.tsconfig.json | Focused poster/timezone/download test compilation |
| tools/class-publish.tsconfig.json | Focused existing publication/image regression test compilation |
| tools/validate-posters.cjs | Real browser renderer, 90 exports, PDF.js dimensions, jsQR decoding and failure injections |
| tools/validate-poster-editor.cjs | Real Angular/Syncfusion synthetic fixture, responsive/isolation/failure checks |
| tools/validate-poster-failures.cjs | Real browser image fallback, reversible adjustments and safe-content checks |
| docs/universal-poster-system.md | This delivery/architecture/acceptance report |
| artifacts/poster-validation/* | Generated 90 exports, PDF renders, screenshots, local test bundles, logs, decoder and JSON evidence |

Other working-tree modifications (including AGENTS, account pages, shared guided-creation code and existing event tests/timezone changes) were already present and were preserved. Do not assume the whole working-tree diff belongs to this poster feature.

## Reproduction

Use the repository's installed Angular CLI and existing Vitest builder:
```powershell
node node_modules/@angular/cli/bin/ng.js test --watch=false --ts-config=tools/poster.tsconfig.json --include=src/app/shared/poster/*.spec.ts --include=src/app/features/event/event-time-zone.spec.ts --include=src/app/shared/downloads/download-response.spec.ts --include=src/app/shared/downloads/asset-download.service.spec.ts
node node_modules/@angular/cli/bin/ng.js test --watch=false --ts-config=tools/class-publish.tsconfig.json --include=src/app/features/ai-assistant/event-poster-download.spec.ts --include=src/app/features/ai-assistant/campaign-published.component.spec.ts --include=src/app/features/campaign/campaign-image-readiness.spec.ts
node node_modules/@angular/cli/bin/ng.js build --configuration development
node tools/check-platform-ui.cjs
node tools/check-component-files.cjs
node tools/validate-posters.cjs
node tools/validate-poster-failures.cjs
node tools/validate-poster-editor.cjs
```

Run the editor harness after the build, not concurrently with Angular test/build output cleanup. The standalone browser scripts use this machine's Codex runtime Playwright/PDF.js/sharp, installed Chrome and the existing esbuild package. Adjust their runtime/Chrome paths on another machine. The matrix uses the pinned jsQR 1.4.0 decoder saved at `artifacts/poster-validation/jsQR.js`; it is a test-only artifact, not an application dependency. The failure harness uses the bundle generated by the matrix. These scripts are local verification tools, not a replacement application test framework. No mock proxy was substituted into the user's app session.

## Remaining release work

1. Repair the existing sponsorship-order test/component mismatch, rerun the full frontend suite, then exercise campaign giving, event registration/sponsorships, store checkout, raffle entry, auction bidding/checkout and class registration in the authorized test environment.
2. Open the integrated editor against actual authenticated records for all six channels. Verify real channel field completeness, published destinations and existing image access/CORS.
3. Decode and follow actual published links, then scan representative PDF and PNG posters with a physical device.
4. Verify two actual organizations, including branding, cross-tenant denial and private asset access; browser fixture isolation is not backend authorization proof.
5. Profile repeated editing/image selection/export cycles over a sustained session with real images. Review any complex recurrence cases against backend-generated sessions.
6. Re-run the release gates after resolving the above. Do not promote based only on the successful local build/matrix.

Remote images require canvas-compatible CORS. If a selected remote asset and its default both fail, the current behavior is a warning and text-only export. Exported PDFs are raster at the configured print dimensions (Letter 200 DPI, A4 approximately 200 DPI). Physical printing, real device scanning, live transaction flows and sustained memory profiling remain unverified.

**Release recommendation: hold production release pending the blocked/untested gates above.**

