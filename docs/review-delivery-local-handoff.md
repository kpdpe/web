# Unified review and delivery UX — local handoff, 29 November 2026

## Implemented

All existing creation paths converge on CrmEditPage's same review step: AI, classic/designed templates, My Templates, reused emails and manual composition. The existing editors, preview renderer, recipient services and delivery contracts remain in place.

- One shared header across the four steps, connected progress styling, completed checkmarks, current-step announcement and persistence-based draft status. Mobile uses the compact progress label.
- Separate email details and recipient cards; contextual editing preserves draft state; preview opens the existing preview dialog. Undo AI Changes appears only in the editor.
- Two one-time delivery cards, contextual date/time fields, organization time-zone label, live schedule summary and local validation for invalid, past, ambiguous and nonexistent local times. The existing server conversion remains authoritative. Locale-aware time presentation preserves backend minute precision.
- Collapsed advanced settings, supported campaign-progress refresh checkbox, explained fixed/dynamic audience radios and explicit changing-count disclosure. New drafts default to fixed audiences. Existing draft restoration and scheduled-record hydration retain saved values and historical dynamic fallback.
- Test email follows delivery configuration; existing validation, acceptance feedback and isolated test-recipient service remain intact. Final summary precedes the sticky action footer.
- Dedicated Create automation entry on Communications uses the existing composer with type=trigger. A separate mode-switch action remains available inside the composer. Only existing supported triggers are exposed. Existing automatic drafts, active trigger configuration, IDs and history are unchanged; no migration or duplicate execution path.
- Footer distinguishes reviewing changed settings from Send email, Schedule email and Activate automation. These still open confirmation; selecting a delivery option never sends. Confirmation now has contextual labels, one-dialog protection and a post-dialog state check. Shared default confirmations elsewhere retain their existing labels and semantics.
- Scoped wait cursor, spinner and loading labels reuse existing state. Compose requests and delivery requests have bounded waits; component destruction cancels subscriptions. Existing draft/snapshot IDs and backend idempotent recovery remain in use.

Global user rules take precedence over the reference's suggested action colors: Back remains purple, Cancel red, and save/send/forward green. No alternate design framework or page-local CSS was introduced.

## Modified frontend files in this pass

- src/app/features/crm/crm-edit.page.ts
- src/app/features/crm/crm-edit.page.html
- src/app/features/crm/crm-management.page.html
- src/app/features/crm/crm-template-editor.spec.ts
- src/app/shared/ui/organization-schedule.ts (new reusable wall-time validation helper)
- src/app/shared/ui/confirm-action.ts (optional contextual labels, defaults preserved)
- src/platform-ui.css
- tools/check-button-presentation.cjs (recognizes semantic Back and conditional icon selection)
- docs/review-delivery-local-handoff.md

The follow-up adds compatible context, audience-inspection and submission-status responses in the existing composer service. Backend source is in E:\GiveAnywhere\Platform\PlatformCRMAPI; shared audience metadata is in E:\GiveAnywhere\Platform\PlatformLibrary. No database migration or new delivery architecture.

## Compatibility and backend assessment

Inspected SendEmailDraftService, ScheduledAudience, ScheduleCreation, CRMManager.ValidateScheduledEmailAsync, MarketingEmailComposer.ScheduleUtc, ProcessEmail, ProcessTrigger and EmailDocumentResources. Existing snapshots, tenant checks, suppression/deduplication, UTC conversion, DST rejection, future-date validation, resource validation, quota checks and idempotent delivery remain unchanged. Fixed snapshots continue to revalidate eligibility. Dynamic audiences use approved criteria, not unrelated contacts. Existing quota failures are preserved; no truncation policy was introduced.

The context response now exposes organization-scoped delivery capabilities and remaining email allowance. Capabilities reflect the existing CanAccessCRM policy; no new pricing policy was invented. Excluded-contact pages provide actual eligibility/suppression reasons, with anonymous unavailable entries protecting inaccessible contacts and cursors bound to the inspection view. Older backend responses remain supported.

Accepted submissions show an inline receipt. Uncertain network outcomes block repeat submission until the existing draft lifecycle or automation configuration is checked. API business rejections restore normal review. Existing idempotent delivery identifiers remain unchanged.

## Actual validation

235 tests passed across 11 email/CRM suites. Coverage includes existing editor/template/draft/recipient flows plus fixed default, dynamic disclosure eligibility, supported fundraising detection, DST gap/overlap, missing time zone, past schedule, duplicate confirmation prevention and state changes while confirmation is open. Button, platform UI and component-file audits passed; git diff --check passed; local Angular rebuild succeeded.

Browser verification used a separate localhost tab with real DEV authentication and an existing draft. Entering review saved it through the normal flow without changing its content or recipients. Inspected desktop review/scheduling and mobile cards, advanced audience controls and sticky footer. At 390x844, document width and scrollWidth both measured 375px. Screenshots were inspected in the browser tool. The restored draft's dynamic policy remained selected. Temporary schedule selection was not saved; the verification tab was closed and viewport reset. No test/live email was sent, no schedule persisted and no automation activated.

## Final follow-up validation and limits

- 235 frontend tests passed in 11 suites; button and platform UI audits passed. Local Angular development compilation succeeded.
- Backend: 19 individual audience checks and 42 draft checks passed without network/email delivery. Release Lambda build completed with zero errors (existing warnings remain).
- A fresh local page rendered without the stale compile overlay seen in an older tab. The earlier desktop/mobile review checks above remain the visual evidence; backend-dependent additions were verified locally through source tests/build, not through a deployed integration.
- No test/live email, schedule execution or automation activation was performed. No cloud deployment, push or production changes.
- The screenshot companion is external to the inspected CRM source; existing footer spacing is retained.

## Build and deployment handoff

Local server: http://127.0.0.1:4318. Frontend changes remain in this local checkout.

Backend source: E:\GiveAnywhere\Platform\PlatformCRMAPI. PlatformLibrary source: E:\GiveAnywhere\Platform\PlatformLibrary (CRMModel/CRMOperation.Recipients.cs). Both main repositories contain the backend changes.

Explicit Lambda build/deploy list:

| Function | Target alias | Region | Last verified deployed version |
| --- | --- | --- | --- |
| scanpay_send_group_emails | gany_dev (DEV) | us-east-1 | 85 |

Rebuild PlatformLibrary CRMModel and CRMAPIService through project references, then package CRMAPISendGroupEmails/SendGroupEmails.csproj. Deploy this Lambda to DEV when ready. No other Lambda is required for this follow-up. Nothing was deployed by this work; exclusion reasons, capabilities/allowance and lightweight submission-status require that backend deployment to be available through DEV.

No database migration. Preserve earlier local communications changes when reverting individual files.
