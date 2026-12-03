# SMS Templates port

Source: GoGiveAnywhere.Web `origin/Give-2774`, SMS campaigns component and submenu.

The CRM-owned standalone SMS Templates component preserves the source's seven defaults, organization-scoped `sms-templates-{organizationId}` browser storage, name/body validation, personalization insertion, create/edit/cancel/delete confirmation, and use-in-composer action. The existing `/crm/sms?tab=templates` route retains Web2.0's channel layout. Source `/crm/sms-campaigns` is an alias retaining query parameters. No template backend endpoint exists in the source.

Required adaptations: Syncfusion controls and shared styles; reject malformed storage without overwriting it; show storage failures rather than claiming saves succeeded. The composer reuses existing CRM service calls, corrects the source-required single-send wrapper, requires explicit consent, personalizes tokens, and confirms before delivery. Organization name is entered explicitly because Web2.0's normalized auth session does not retain it. No live messages are sent as part of verification.

## SMS Donor Engagement follow-up

The Coming Soon panel is now replaced by the CRM-owned SmsCampaignsComponent. It provides Scheduled/Sent search and date-descending grids, create SMS, direct/group audience selection and de-duplication, explicit consent exclusions, consent actions with confirmation, token personalization, segment counts, source sender labels, reusable template selection, save-as-template, single/bulk send, multi-recipient scheduling, cancellation confirmation, edit/reschedule, delivery details, and contact SMS history. The obsolete hidden SMS implementation was removed from the social/channel shell.

All messaging and consent requests use existing DEV API service infrastructure and the source endpoint paths and payload casing. Sender labels are local-only, just as in the source: the source does not transmit the selected sender to the API. The organization display name is explicit because normalized Web2.0 sessions omit that source field. Partial scheduling failures report confirmed progress and uncertain delivery instead of automatically retrying; cancel-then-replace rescheduling warns if replacement fails. Backend enforcement and live delivery remain unverified.

Validation: development build passed; platform/component checks passed; 16 tests cover template persistence, identity isolation, malformed storage, recipient consent, de-duplication, payload aliases, dates, segments, navigation, confirmation cancellation and partial scheduling failure. Browser verification with the user-authorized organization test account confirmed Scheduled empty state, seven templates, and Use in Composer text transfer. Desktop and 390px mobile composer layouts inspected. No SMS send/schedule/cancel, consent mutation, or deployment was executed. Templates remain browser-local, not synchronized across domains or devices.
