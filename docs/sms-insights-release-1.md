# SMS tracking insights — first release

## Epic status — updated November 9, 2026 (Pacific)

Implementation complete and deployed to DEV and PROD. Checkboxes distinguish
completed stories from remaining validation and future scope. These are descriptive
story labels, not external issue-tracker IDs.

### Completed user stories

- [x] Select a Campaign or General Fund tracking destination in SMS composers.
- [x] Preview the tracked body and SMS credit estimate before sending.
- [x] Preserve tracking metadata on ad-hoc, bulk and scheduled messages.
- [x] Preserve attribution when rescheduling, generating a new message link for the replacement.
- [x] Preserve idempotency keys and retry identity after uncertain responses.
- [x] Display click-through, conversion, click-to-conversion, coverage and attributed-donation metrics.
- [x] Filter by send dates, SMS campaign ID and batch ID.
- [x] Display per-message delivery, landings, clicks, conversions, donations and revenue.
- [x] Support paginated message results and complete CSV exports.
- [x] Handle organization time zones, separate currencies, untracked outcomes, empty/error/loading states and organization changes.
- [x] Capture Campaign/General Fund attribution and pass the SMS ID through checkout to payment.
- [x] Publish Web2.0 and Intake2.0 tracking updates to DEV and PROD.

### Completed live validation

- [x] Public DEV/PROD frontend release artifacts matched their tested builds.
- [x] DEV: a successful USD 10 General Fund payment was attributed to its SMS message.
- [x] PROD: Creating Justice LA message `a81ae353-fb41-42ba-80e5-da5292dff11e` recorded one landing, one successful donation and USD 1 revenue in the analytics API.
- [x] Authenticated DEV empty-state desktop/mobile layouts were inspected; automated coverage exercises populated reports.

PROD report location: `/crm/sms` → **Tracking insights**, in the Creating Justice LA
workspace. Filter SMS campaign ID `3b4dd4f3-9b12-4707-8873-b8b3e1e31074` and include
November 9, 2026 at 5:01 PM Pacific in the send interval. Backend verification does
not constitute a populated PROD browser visual certification.

### Remaining validation tasks — existing first-release behavior

- [ ] Visually verify populated DEV/PROD summary cards, message details and revenue against the known test transactions.
- [ ] Verify populated grids, horizontal scrolling, filters and dialogs on desktop/mobile.
- [ ] Exercise live pagination and complete CSV export with multiple pages, including retry/error handling and organization changes.
- [ ] Complete live composer tests for bulk sends, scheduled sends and rescheduling, including previews and unique replacement links.
- [ ] Exercise uncertain-send retry handling and remaining login/checkout handoff scenarios end to end.
- [ ] Verify UI updates for pending/failed payments, repeat gifts and full refunds using controlled test data.

### Future release — outside the completed first-release stories

- Campaign names in place of ID-based report filters, date comparisons and richer donation details (proposed enhancements).
- Bot filtering, configurable attribution windows and net partial-refund revenue, coordinated with backend changes.
- Cross-channel attribution, large asynchronous reports and descending remote pagination.

## Implementation details


- CRM SMS tracking insights with server-calculated cohort totals, actual send-period filters (90 days maximum), outreach campaign and batch filters, delivery/engagement details, and complete paginated CSV export.
- The summary, message pages and export share a server-provided outcome cutoff. Changing filters or authenticated organization clears report state and cancels obsolete requests. Failed next pages preserve their cursor for retry; failed exports do not download partial reports.
- Organization time zone is used for date input and display. Missing configuration is surfaced. Untracked outcomes remain distinct from measured zero, zero denominators show Not available, and currencies are kept separate.
- Shared Campaign/General Fund selection in the outreach and contact composers, backend tracking previews, original donation-link placeholders retained for submission, and tracking metadata on single, bulk and scheduled requests.
- Personalized All Contacts requests use recipient-specific bodies because the group send endpoint does not personalize placeholders. Multi-recipient schedules use the supported bulk outbox contract instead of issuing separate schedules.
- Rescheduling preserves campaign metadata and replaces the old message redirect with a placeholder so the replacement receives its own tracking ID. Tracking preview must succeed before cancelling the original.
- Durable hashed send fingerprints and random idempotency keys preserve retry identity after uncertain responses. Changed payloads are blocked while an operation is unconfirmed. No message body or phone number is stored by this helper. Reconciliation requires the original request; drafts are not persisted by this change.
- Existing donation attribution capture and checkout propagation are retained and covered by regression tests.

## Architecture and deliberate differences

Implementation stays in the CRM module and its existing CrmOutreachService. Components use separate files, Syncfusion controls, built-in Angular control flow and shared platform CSS. The original Web reference has no corresponding insights implementation; this is a new feature alongside the existing Web2.0 composer.

The backend cursor contract orders send timestamps ascending. The grid explicitly presents oldest first and does not sort only the current remote page. Descending order requires a backend contract extension. Platform support impersonation does not expose insights because the endpoint scopes by authenticated claims, not a target organization query parameter.

## API Gateway request mappings — resolved November 9, 2026

Read-only exports of REST API 6op50ujgu6 for both DEV and PROD on November 9, 2026 confirmed stale deployed integration templates:

- Single-send POST drops preview_only, resource_id, resource_type, text_message_campaign_id, destination_url and idempotency_key.
- Scheduled-send POST drops the same tracking and retry fields.
- Bulk POST forwards tracking and preview fields but drops idempotency_key.

Resolved: the sender mapping repair initially used deployment j6i410. DEV and PROD now use deployment bt025u, which additionally forwards sms_message_id on POST /give/onetime. Complete export comparisons verified that only the three request templates changed. Six preview-only gateway tests passed, including campaign and idempotency field forwarding. Stage settings were preserved. Lambda rebuilds alone do not update these mappings.

The single-message preview adapter deliberately strips every recipient, phone and nested send request. If an old gateway drops preview_only, normal send validation must reject the request instead of sending a preview to someone. Composer previews fail closed if the response is not explicitly tracked and preview-only.

## Earlier implementation verification evidence

- Focused SMS, outreach-service and attribution tests: 81 passing after final accessibility/query-hardening edits; run recorded in artifacts/sms-insights-tests.log.
- Required platform UI, component-file, control-flow and Go Back checks passed.
- Authenticated real DEV organization report loaded successfully on localhost. The organization time zone was America/New_York; the selected cohort had no accepted messages, and rates correctly displayed Not available.
- Desktop (1440 x 1000) and mobile (390 x 844) report layouts were inspected. Real populated message grids, pagination and revenue were not available in this empty DEV cohort; those behaviors have automated coverage, not populated-data visual certification.
- The real DEV composer also returned Internal server error for its existing SMS sender lookup. Campaign lookup subsequently loaded successfully; the last campaign option was selected and its tracking guidance appeared. Lookup is bounded to 15 seconds with retry. Resolved: the referenced scanpay_sms_senders function was missing. It was restored from current source as version 2 with gany_dev and DEV-scoped invocation permissions; the authenticated composer now loads senders successfully.
- Production build passed with dependency optimization warnings.
- At the initial implementation checkpoint, no real SMS, donation or frontend deployment had been performed. Subsequent authorized releases published both frontends and completed the DEV and PROD send/click/donation checks recorded above.

The controlled DEV and PROD single-message send/donation checks are complete. The remaining validation checklist above tracks unverified scenarios separately from future feature work.
