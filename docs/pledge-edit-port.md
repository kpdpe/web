# Edit Pledge port

Source: Web `origin/develop`, `individual/white-label-support/individual-pledge-give-setup`.

The existing guarded `individual/pledgedonation/:campaignId/:schedulePaymentId` route now uses a dedicated, original-named standalone component. It reuses GivingSetupForm and IndividualService rather than duplicating payment/API logic. Add Pledge and Recurring retain their existing page component.

Restored campaign summary/image/funding/description; Contribution Information; manual versus automatic pledge payment choice; wallet table including unavailable sources; New Payment Source, Go Back and Save actions; and source help video. The saved campaign selection remains read-only to preserve the user's previously requested dropdown and prevent campaign reassignment. The wallet table uses Syncfusion instead of the source native table; all rendering rules are in platform-ui.css. Help uses an expandable panel rather than the source Bootstrap modal. The existing shared shell remains in place.

Saved email_link is restored as a boolean and sent on update. Existing payer identity, pledge ID, endpoint, authentication and error/save guards remain unchanged. Unavailable wallet rows are visible but excluded from eligible save sources. No pledge was submitted during implementation.

Scope is the authenticated dashboard edit route. Full public white-label redirect/tracking parity is not established by this change. The source's minimum-date code references a missing startDate control; that bug is not copied. Live backend campaign-info timeout remains unresolved, so successful edit persistence and responsive browser parity still require verification. This is not an end-to-end certification.
