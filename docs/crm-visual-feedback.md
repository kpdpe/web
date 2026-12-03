# CRM feedback review

## Changed
- Contact import: persistent pending/completion result, correction link, automatic refresh and guarded retries (see contact-import-status.md).
- Contacts, groups, email schedules/templates and sender lists: shared icon/text status notices, loading/deleting cues and deletion confirmation retained after refreshing records.
- Contact activity (notes, documents, pledges, payments and memberships): same status treatment and deletion feedback.
- CRM editors: visible loading/saving state; prevent saving an unloaded record; errors distinguish failed loading from empty data.
- Group contact selection: loading/error cues instead of a premature zero, available-versus-selected counts, preserved selections after lookup errors, retry available-contact loading and explicit apply-versus-save guidance.
- Social outreach: visible request-in-progress feedback; preserve existing platform-specific errors and publish status.
- SMS contact picker: expose initial loading. Existing send/schedule/consent, audience, error and success feedback was retained.

## Reviewed and retained
SMS campaigns, contact text history, SMS templates, social callback, TikTok/text-social composers and unsubscribe already have loading/busy/error/result feedback. No artificial completion states or percentage progress were added. No real outreach, contact mutations or production deployment was performed during validation.

Implementation reuses shared feedback presentation and the existing picker. No CRM routes or endpoint contracts were changed in this review. Import-worker correlation from the preceding change must be released before the import UI.
