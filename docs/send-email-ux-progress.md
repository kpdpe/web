# Send Email UX release verification

Production update: the user subsequently authorized deployment despite the remaining live stage checks. See [production release record](send-email-production-release.md) for the final scope, deployment identifiers, and verification limitations. The gates below describe the earlier stage plan.

Updated 26 November 2026. Actual local source: E:/GiveAnywhere/WebApps/Web2.0. Backend commits: CRM aa10d2c, Library 900b4bcf, Organization 50774d5. Twenty backend prerequisites are deployed to gany_dev; verified versions are in send-email-dev-versions.json and project names in send-email-stage-targets.json. Production promotion requires live stage acceptance for nonprofit and operator accounts.

## Implementation

Setup, Customize, and Review reuse the existing shared gallery, Classic rich-text editor, visual EmailBuilder, HTML editor, recipient eligibility checks, and delivery pipeline. The picker defaults to Designed, shows four cards initially, and supports search, category, paging, preview, and selection. Metadata-only listing avoids downloading full template bodies. Shared semantic button styles apply.

Private drafts are scoped to environment, organization, and authenticated actor. Conditional ETags protect concurrent edits. Autosave, explicit save, reload, and navigation guards preserve edits. Template selection creates a separate draft; Save as Template explicitly creates a reusable copy. Sends use immutable content snapshots and stable idempotency identities with the existing queues. Tests use sample personalization without campaign tracking.

Schedules use the organization's timezone and a stored UTC instant; legacy date-only schedules keep their original semantics. Supported date triggers are birthday, anniversary, and donation_lapsed. Trigger activation retains existing event conditions and does not immediately enqueue a bulk campaign. The existing backend does not support segmented audiences; the UI explains and blocks that option rather than inventing recipient counts.

## Localhost acceptance against real DEV

- Operator nonprofit and shared HTML: fresh upload, import, save, library preview, Edit, and reopen passed. Shared action catalog and selected action defaults load. Confirmed action removal works after the confirmation resolves.
- Nonprofit HurttDemo: uploaded and saved template d4980b9f-a891-129f-ba02-0db0e112c215. Preview and reopen retained name, subject, description, category, and HTML-STAGE-20261125.
- Nonprofit private HTML draft 80b0673dc8394de3a14910eb85612db2: changed subject/body, saved/reloaded, and rendered personalized preview. Reusable source remained unchanged.
- Classic draft e9f4293644b64bd88708d3405072db56: rich-text customization saved/reloaded and rendered SEND-UX-CLASSIC-20261126 with personalization and compliance footer.
- Designed draft 16b8a73f5cbf4b61ac352868fb35afbb: changed heading, bound an authorized campaign, corrected the starter button destination, saved/reloaded, and rendered content plus campaign totals. Mobile email body width equals scroll width (362px), without horizontal overflow. Save as Template explicitly created a separate reusable copy.
- Schedule draft restored 2026-12-15 14:30 America/New_York and reached Review. Trigger draft restored Birthday and reached Review with its existing-condition explanation. Neither was activated; no campaign audience was sent.
- Existing Classic and Designed templates preview correctly; a legacy date-only schedule opened with its original group and eligibility counts.
- Exactly one authorized operator test email to Jmah322@gmail.com was accepted for delivery. Inbox receipt is not independently confirmed. No additional test emails were sent.

Live checks found unstable sender options and TimePicker Date references. Both now remain stable across rendering. Safe review validation reports content/resource/destination problems rather than transport diagnostics. An imported template's unsupported or unsafe HTML/CSS may be sanitized as disclosed by the importer.

## Automated validation

108 focused frontend checks passed. Composer104, schedule36, and operator SupportActivity contract checks passed. Legacy omitted compose/metadata fields retain old behavior; old HTML without a preheader bypasses the new parser; date-only edits preserve or clear precise timing appropriately; legacy trigger clients retain overrides and sender behavior. Shared UI, components, control flow, workflow actions, button presentation, and Go Back audits passed. Stage build passed with existing bundle-size and CommonJS warnings. Final combined build after integrating upstream stage changes is recorded in the work log.

## Deployment and rollback

Stage pipeline Web2-0PipeLine, frontend AWS profile giveanywhere-preview-deploy, us-east-1, source scanpay-io/Web2.0 branch stage. Commit and push the actual source before pipeline deployment; verify the exact revision. Preserve upstream Event/My Account changes. Backend AWS account145505076425, us-east-1. API6op50ujgu6 dev deployment5c83wu includes compose/idempotency_key and metadata_only mappings; previous deploymentfroxtq and mapping rollback JSON are retained.

Remaining gate: deploy the combined frontend through its configured stage pipeline, verify the deployed commit, then repeat authenticated nonprofit and operator live checks on stage. Promote the verified Lambda packages to gany_prod only afterward. Retain environment configuration and record each production alias version and package hash. Production frontend deployment is not included. Rollback frontend through source/pipeline and backend through recorded previous aliases; retain drafts and snapshots.

## Production Lambda deployment — 26 November 2026

The user explicitly authorized proceeding after being told that both live stage role checks remained incomplete. This superseded the earlier production acceptance gate; no stage role was recorded as passed. All 20 existing tested DEV versions were promoted to gany_prod after fresh checks of configuration equality, package hashes, and alias revisions. Every production alias and package hash was verified. See send-email-prod-versions.json for function names, deployed versions, previous rollback versions, and hashes. Production frontend and API Gateway configuration were not changed. No additional emails were sent. Live stage nonprofit/operator authentication acceptance remains incomplete.
