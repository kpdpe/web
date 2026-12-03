# Unified email creation and draft management follow-up

This follows `unified-email-local-iteration.md`. Continue using the existing design, components, API routes and delivery pipeline. Deployment remains local only at http://127.0.0.1:4318; source is in this isolated frontend checkout.

Implemented in this follow-up:

- Creation starting points for template, blank composition, existing AI assistance and previous-send reuse. New backend-dependent choices are capability-gated so the old DEV backend continues working.
- Blank composition opens the existing simple rich-text editor. AI opens the existing guided assistant, applies only an explicitly accepted proposal to the same communication document, rejects stale proposals and supports undo. Undo preserves later manual edits rather than discarding them. No audience is selected and no send is triggered by AI acceptance.
- Reuse selects only previous emails with preserved send snapshots. The backend rechecks ownership/environment and copies content into a new draft without recipients, dates or delivery identifiers.
- Draft resume and duplication use the existing communications grid and composer. New bounded draft listing supports Load More; legacy backend listing remains compatible. Drafts remain scoped to the authenticated actor within the organization.
- Scheduled, Sent and Automatic Emails have separate views on the existing management page. Existing trigger records/activation state and routes are preserved.
- Existing initialization gains optional idempotency and original-source preservation. Backend files are in the main local repository for owner check-in/rebuild; see `E:/GiveAnywhere/Platform/PlatformCRMAPI/docs/unified-email-draft-handoff.md`.

No new Angular components, state frameworks, database tables, queues, schedulers, or Lambda projects were introduced. The backend change is limited to the existing send-email Lambda's compose service.

Remaining scope still includes a unified organization-wide communications/status index, complete status counters and date filtering, lifecycle reconciliation between saved drafts and sent/scheduled records, cancelled-email reuse, safe scheduled pause/edit/cancel races, missed-schedule policy and notifications, larger delivery runs, final recipient reconfirmation policies, attribution/refunds and complete live security/reliability/email-client acceptance. The Drafts view represents saved composition files; those files are not yet reconciled away after successful sends. It must not be used as a count of all unsent communications.

The existing API returns previous send records without paging. The reuse picker preserves that API rather than introducing a second service; server paging remains a performance gap for large histories. Source snapshots and recipient eligibility protections remain authoritative.

Local frontend uses real DEV authentication/API. There is no synthetic proxy or fabricated production data. New backend-dependent actions will become available only after the owner deploys the required backend version. Build/automated checks do not establish authenticated visual acceptance.

Validation: 156 frontend tests passed across seven files, with a single threaded Vitest worker. A process-based worker failed to initialize; the final threaded run passed. The local development build, HTTP 200 health check, button/workflow/platform/component audits and diff whitespace checks passed. The main backend repository's full Release Lambda build and all 20 in-memory draft contract checks passed. No live emails, schedules or trigger activations were created, and no stage/production deployment was performed. Existing backend package-advisory/compiler warnings remain outside this change.
