# Prioritized Implementation Backlog

GiveAnywhere · Phase 1 · December 12, 2026

Decide packages separately. Start D, then A–C and E–F before wider rollout. Run J before committing to G at scale. Rehearse K–O before roadmap work. S means a focused change or check, M crosses multiple components, L requires cross-service or policy work. Estimates include investigation. No blanket authorization.

Paths start at Web2.0/src/app/features unless marked shared or core under src/app. I and W mean Intake2.0 and WhiteLabel2.0 under src/app. Backend names abbreviate Platform{name} under GiveAnywhere/Platform. Specs are relative to their feature or shared area. Checks are project names under the appropriate API tests directory. Adjacent tests indicate a starting point, not proof of coverage.

For every package the listed system boundaries define scope. Exclude production, deployment, migrations, live messages and money. P0 and P1 default to fixtures and observations with no schema or infrastructure change. Only D has an evidenced correction. P2 outputs are designs and fixture results only. Require owner approval before implementation, security review for authorization or personal data, finance approval for F and architecture and cost approval for new storage, queues or indexes. Always run the isolation and role matrix in 06. Each numbered check below is required for acceptance. A failed check needs a redacted trace before assigning cause.
## A · Draft and intake integrity · P0 · M

Protect unpublished work and donor responses. Dependencies include QR settings persistence and cache.

- Files and interfaces — campaign/campaign-edit.page.ts:838,1321 and .html:384–462, shared/registration-additional-info/show-toggle.integration.spec.ts, I/shared/additional-information.ts:63–92 · QRCodeAPI/QRCodeAPIService/QRCodeManager/QRCodeMaker.cs:844,1069 and QRCodeAPIUpdateIntakeSettings
- Model under review — ShowCampaign, additional_information version and fields
- Regression starting points — campaign-remediation.spec.ts, I/shared/additional-information.spec.ts
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 5.1 | Show test covers enabled and required. Intake helper returned 1/0/1/0/1 visible fields. | Toggle twice through save and fresh read. Verify cached and fresh checkout agree, hidden required fields never block and past responses survive. |
| 5.5 | New form defaults false. Expert visibility switch is edit-only. QRCodeMaker defaults false on create and preserves omitted values on update. | Save new guided and expert drafts, reload anonymously, explicitly publish and edit. Check one ID and unchanged commitments. |

## B · Upload recovery · P0 · M

Keep onboarding usable after failures. Dependencies include Storage permissions, CORS and CDN.

- Files and interfaces — personalization/personalization.page.ts, campaign/campaign-image-readiness.ts · FileAPI/FileAPIUploadLogoImage/Function.cs:37–54 and FileAPIUploadImage
- Model under review — UploadImageRequest, ImageFileAttributes
- Regression starting points — campaign-image-readiness.spec.ts covers readiness only
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 5.2 | Logo Lambda delegates to UploadImageAsync. Imported email assets have separate delivery evidence. | Fail replacement mid-upload across all surfaces. Bound spinner, preserve old image and verify cache refresh after retry. |

## C · Navigation destinations · P0 · S

Keep donors on the intended organization. Dependencies include Public host configuration.

- Files and interfaces — campaign/campaign-list.page.ts:201–209 and .html:19, W/app-routing.module.ts:16–21 · campaign.service.ts getQRCodeURL, GivingAPI/GivingAPIGetCampaign
- Model under review — organizationid and qrcode_id
- Regression starting points — campaign-downloads.spec.ts, campaign-context.spec.ts
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 5.3 | Home and campaign are distinct routes. Root redirects to campaign. | Deep link into each channel and General Fund on mobile. Return home with the same organization and no lost branding. |
| 5.4 | List builds /home with encoded organization ID. QR URL has a separate service call. | Compare organization home, individual campaign, edit, QR, poster and share destinations. Confirm no view action opens an artifact. |

## D · CSV preflight parity · P0 · S

Unblock valid donor lists. Dependencies include CSV contract, storage and plan limits.

- Files and interfaces — crm/crm-management.page.ts:1000, crm-contact-csv.ts:26–63 · CRMAPI/CRMAPIImportContact/DonorContactRecord.cs:16–41, CRMAPIUploadContactFile
- Model under review — DonorContact, opt-ins and import status
- Regression starting points — crm-contact-csv.spec.ts, crm-import-status.spec.ts, ContactImportChecks
- Cause and fix — exact-case index lookup precedes upload. Normalize trimmed header keys only and reject empty or duplicate names case-insensitively. Preserve original bytes and server consent rules. Exclude merge and export changes.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 5.6 | Validator uses exact Email before upload. API accepts mixed case and rejects duplicate headers. Browser helper accepts duplicate Email. | Align preflight with API. Repeat 18 and 21 column imports with case variants, duplicate headers and correction files. |

## E · Active session expiry · P0 · M

Avoid losing work during long edits. Dependencies include Cognito policy and gateway.

- Files and interfaces — core/auth/auth-session.service.ts:73–84,217 and auth-token.interceptor.ts:31 · Login and authenticated API interceptor, renewal contract unknown
- Model under review — AuthSession timeIssue, expiresIn, refreshToken
- Regression starting points — auth-session.service.spec.ts, auth-token.interceptor.spec.ts
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 5.7 | Expiry timer and authenticated 401 clear session. Refresh token parsed but no consumer located in Web TS. | Observe active and idle sessions past actual token expiry. Check restoration, concurrent requests and intended Cognito policy. |

## F · Routing and fee reconciliation · P0 · L

Avoid misdirected proceeds and incorrect totals. Dependencies include Finance, processor test doubles and authorization chain.

- Files and interfaces — shared/ui/intake-bank-account.component.ts:48, campaign/campaign.service.ts:371–381 · ProcessorAPI/ProcessorAPIGetExternalBankAccounts/Function.cs, ProcessorAPIPayoutAccount, PaymentAPI/PaymentAPISetChannelFees
- Model under review — ExternalBankAccount, connected account and fee policy
- Regression starting points — bank-setup.component.spec.ts adjacent only
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 5.8 | Admin intake loads external accounts. Handler validates account ID then calls processor. Upstream authorization and effective destination unverified. | Trace authorized organization to connected account and destination in mocks. Deny staff and foreign IDs before processor access. |
| 8.8 | Channel fee handler exists. Effective processor terms and reconciliation unobserved. | Reconcile payer total, covered fees, promotion, processor fees, net, receipt, refund and reporting per method. |

## G · CRM workspace and export · P1 · M

Reduce list errors and manual cleanup. Dependencies include Projection, access policy and J.

- Files and interfaces — crm/crm-management.page.ts:1078–1131, crm-contact-paging.ts:5–57, crm-contact-csv.ts:4 · CRMAPI/CRMAPIGetContacts/Function.cs:43–59, CRMAPIAddContactsToGroup
- Model under review — PlatformLibrary/DataModel/CRM/DonorContact.cs:90 and ContactPageQuery
- Regression starting points — ContactPageChecks, crm-contact-actions.spec.ts
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 6.1 | Management uses Syncfusion and cursor pages with search and group state. | Check empty, busy, sort, paging, detail, bulk controls and visible columns at phone and desktop sizes. |
| 6.2 | ContactPageQuery has search, group IDs, sort and cursor. No native giving or eligibility ranges there. | Test beyond first page. Start with date and group, cost last gift, lifetime, recurrence, lifecycle, eligibility, activity and custom predicates separately. |
| 6.3 | Nullable CreateDate exists. Management query lacks creation range. | Expose real dates after verifying projection. Sort before paging and show unknown for missing legacy dates. |
| 6.4 | Selected group filters and recipient selection exist. Neither proves all matching contact membership writes. | Contrast page and filtered set across three pages. Verify count, clear, exclusions and idempotent add. |
| 6.7 | 18 export headers omit Company, LinkedIn Url and Group from 21-field import. Normal export accumulates rows in a browser Map. Support uses grid export. | Compare full, filtered, support and group files with source IDs and opt-ins. Approve export fields before widening access. |

## H · Group and identity rules · P2 · L

Prevent duplicate outreach and history loss. Dependencies include Identity policy and G.

- Files and interfaces — crm/crm-edit.page.ts:2401,3871 · CRMAPI/CRMAPIService/ProcessTrigger.cs:326, CRMAPIImportContact, CRMAPIAddContact
- Model under review — DonorContactGroup.cs:38 SelectionCriteria and contact IDs
- Regression starting points — GroupSummaryChecks, ContactImportChecks
- Decision — validate the proposed model in 05 against existing contracts. No new runtime resources.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 6.5 | Group holds SelectionCriteria. Trigger criteria lookup does not establish continuously updated membership. | Change a qualifying gift and inspect membership. Keep manual membership stable and label refresh time. |
| 6.6 | Import handoff describes organization email matching and ambiguous duplicate reporting. General merge unproven. | Compare manual and imported email and phone variants. Require preview preserving history, memberships, restrictive consent and audit. |

## I · Activity history · P2 · L

Explain donor relationships without double counting. Dependencies include Cross-channel source ownership.

- Files and interfaces — crm/crm-contact-activity.page.ts, crm-contact-activity.ts · CRMAPI/CRMAPIGetContacts/ContactActivityReader.cs:45
- Model under review — ContactID and source reference
- Regression starting points — ContactActivityChecks, crm-contact-activity.spec.ts
- Decision — validate the proposed model in 05 against existing contracts. No new runtime resources.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 6.8 | ContactActivityReader queries activity. A complete cross-channel sequence is unverified. | Join synthetic gifts, recurrence, registrations, sponsorship, purchases, bids, raffle, group, program, email and SMS by stable source reference. |

## J · Scale baseline · P1 · M

Qualify larger customer migrations. Dependencies include Synthetic DynamoDB equivalent and agreed budgets.

- Files and interfaces — crm/crm-contact-paging.ts:30, crm-management.page.ts:1090 · CRMAPI/CRMAPIService/ContactPageService.cs:162–166,221, CRMAPIContactSearchIndex
- Model under review — Cursor, group membership, Runway
- Regression starting points — ContactPageChecks, LargeDispatchChecks
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 6.9 | ContactPageService bounds query chunks to 25 or 10 with groups. Browser continuation and export memory remain material. | Profile indexed and fallback reads at each size. Capture cost, cancellation and browser heap before proposing indexes. |

## K · Outreach and design verification · P1 · M

Let staff compose once and trust previews. Dependencies include Signed-in fixture and artifact isolation.

- Files and interfaces — crm/crm-edit.page.html:977, shared/email-builder · CRMAPI/docs/crm-draft-html-import.md, CRMAPICreateEmailTemplateHtml
- Model under review — Designed draft, artifact and schedule
- Regression starting points — EmailBuilderChecks, EmailPreviewChecks, MarketingComposerChecks
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 7.1 | Stage d3637d1 keeps Social within Operations CRM. b7743e8 opens Overview. | Switch Email, SMS, Social, templates and engagement in both roles. Preserve activity context, title and breadcrumb. |
| 7.2 | CRM draft workflow reused by Marketing. Existing draft accepts direct HTML. | Start blank Classic and Designed drafts, template and AI variants. Preview, select, test, schedule and cancel in isolation. |
| 7.4 | EmailPreviewChecks and stage HTML acquisition previews exist. | Compare desktop and mobile previews to isolated Gmail and Outlook renders with links, fallback text and unsubscribe. |
| 7.5 | CRM c8c2f95 records stage Lambda paste, file, ZIP and HTTPS, preserved schedule, independent template and surviving image. | Retest signed-in editor, sanitation, old templates and actual rendering. Verified scope is draft import only. |

## L · SMS and social status · P1 · M

Avoid missed opt-outs and false success. Dependencies include Provider simulators and test connections.

- Files and interfaces — crm/sms-campaigns.component.ts, sms-campaign.model.ts:67 · TextMessagingAPI/TextMessagingAPIProcessDeliveryEvents, TextMessagingAPIRecordTextMessageOptOut, SocialPostAPI/SocialPostAPICreateSocialPost
- Model under review — Message ID, delivery event and connection
- Regression starting points — sms-insights.component.spec.ts, crm-social-regression.spec.ts
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 7.3 | Campaign, sender and trigger components plus schedule and opt-out handlers exist. | Check Unicode segment counts, exclusions, delayed send, STOP before dispatch and failure feedback. |
| 7.8 | Delivery, link click, opt-out and webhook handlers exist. | Replay status callbacks and compare unique messages, failures, opt-outs, inbound replies and link clicks. Omit open rates. |
| 7.9 | Connection and post handlers plus Journey scheduling commit 856e266. | Expire test connection, schedule and simulate success and failure. Display only available platform metrics and measured clicks. |

## M · Mail reliability and measurement · P1 · M

Protect consent and sender reputation. Dependencies include Sender evidence and simulated feedback queue.

- Files and interfaces — crm/crm-edit.page.ts, CRMAPI/docs/email-deliverability-audit.md · NotificationAPI/ProcessEmailMessage, CRMAPI/CRMAPIProcessGroupEmails
- Model under review — Provider message ID, suppression and IsTest
- Regression starting points — EmailDeliverabilityChecks, EmailTrackingChecks
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 7.6 | Audit records conditional submission claims and suppression checks. Queue template was undeployed at audit. | Verify current sender authentication, quota, feedback, retry and per-tenant controls. Recheck consent at dispatch. |
| 7.7 | Tracking checks and provider ID correlation documented. Ambiguous feedback can remain unresolved. | Reconcile sent, delivery, failure, bounce, complaint, unique opens and clicks, unsubscribe and authorized recipient detail. Exclude speculative replies. |

## N · Giving parity · P1 · M

Preserve intended donor choices. Dependencies include Legacy fixtures, A and F.

- Files and interfaces — shared/intake-editor/donation-intervals.ts:1–106, campaign/campaign-giving-policy.ts · QRCodeAPI/QRCodeAPIUpdateIntakeSettings, GivingAPI/GivingAPIGetCampaignInfo
- Model under review — DonationIntervalConfiguration and amount IDs
- Regression starting points — intake-editor.intervals.spec.ts, I/core/donation-intervals.spec.ts, giving-frequency-link.spec.ts
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 8.1 | Six editor choices and separate default, recommendation, description and custom flag. | Round-trip every enabled interval and legacy amounts. Verify defaults and descriptions after published edit. |
| 8.2 | Shared intake form and AI campaign checks exist. Equivalent serialized outputs unproven. | Diff Expert, guided, Assistant, edit and General Fund fixtures through public rendering. |
| 8.3 | Local comparator ignored array permutation and detected changed display_order for 75 then 20. | Verify visual order, default, recommendation and impact copy on checkout. No forced ascending sort. |
| 8.4 | Intake stage be38ccb separates frequency preferences. Payment options depend on additional configuration. | Intersect organization, campaign and processor settings. Check invalid links, legacy fallback and checkout acceptance. |

## O · First fundraiser walkthrough · P1 · M

Reduce abandoned setup. Dependencies include B, C, F and entitled accounts.

- Files and interfaces — auth/account-onboarding.component.ts, stripe-verification.component.ts, personalization/personalization.page.ts, src/platform-ui.css · campaign-list.page.ts organizationCampaignUrl, onboarding service boundaries to trace
- Model under review — Profile, theme, role and plan
- Regression starting points — signup-onboarding.spec.ts, home-page-parity.spec.ts
- Cause remains open. Isolate UI, API, entitlement and environment using the same fixture. Change only a proven failing boundary.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 8.5 | Shared platform styles and UI checks exist. | Inspect hover, focus, accessible names, keyboard activation and disabled actions in both shells. |
| 8.6 | Campaign page shortcut requires some visible campaign. | Try General Fund only and first-time account. Locate alternate entry before adding a link. |
| 8.7 | Personalization page and theme initialization change 4d74207 exist. | Compare entitled and basic roles on mobile across logo, banners, colors and channels. Preserve disclosures. |
| 8.9 | Signup, onboarding and Stripe verification components exist. | Time signup through plan, identity, bank simulation, General Fund, AI draft, public QR/share and first test donation. |

## P · Shared editorial placements · P2 · M

Publish approved content once. Dependencies include Editorial rights, CDN and B.

- Files and interfaces — core/resource-center/resource-publishing.service.ts · ResourceCenterAPI/ResourceCenterAPISaveContentItem, ResourceCenterAPIGetTestimonials
- Model under review — Content item, category and asset reference
- Regression starting points — resource-publishing.service.spec.ts
- Decision — validate the proposed model in 05 against existing contracts. No new runtime resources.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 9.1 | Resource publishing, categories, spotlight and testimonial APIs exist. Placement compatibility unverified. | Inventory video, image, PDF and HTML rights, storage, version and visibility before extending Stories. |
| 9.2 | Content item save and read operations offer a reuse point. | Decide supported article, link, flyer, report, newsletter, testimonial and media types with lifecycle rules. |
| 9.3 | Separate presentation needs can reference shared items. | Preview one approved story in multiple placements. Withdraw it and verify all public references. |

## Q · Context and review · P2 · L

Make drafts relevant and safe. Dependencies include Approved content, queue and usage limits.

- Files and interfaces — ai-assistant/campaign-published.component.ts · AIAPI/AIAPIProcessChat, AIAPIProcessRecommendation, AIAPIProcessRecommendationImage
- Model under review — Chat session, journey and recommendation
- Regression starting points — JourneyChatModelChecks, CampaignEditChecks, EventJourneyFlowChecks, OutreachEligibilityChecks
- Decision — validate the proposed model in 05 against existing contracts. No new runtime resources.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 10.1 | Chat status, processing, recommendations and image workers plus journey checks exist. | Trace campaign and event discovery through draft, image retry, outreach review and explicit publication. |
| 10.2 | Journey orchestration exists. Consistent approved source selection across prompts unproven. | Compare two organizations with distinct missions, programs, voice, goals, terms, prior work and approved stories. |
| 10.3 | Onboarding and Assistant are independent entry points. | Compare minimal profile with optional mature brand guidance. Never block first draft for missing optional context. |
| 10.4 | OutreachEligibilityChecks exists. End-to-end human approval and isolation evidence incomplete. | Test untrusted content, redaction, tenant scope, entitlements, cost limits and audit before any consequential action. |

## R · Engagement execution design · P2 · L

Prevent duplicate or unwanted follow-up. Dependencies include H, L, M and event contracts.

- Files and interfaces — crm/sms-triggers.component.ts, crm/crm-edit.page.ts · CRMAPI/CRMAPIService/ProcessTrigger.cs, NotificationAPI/ProcessEmailMessage, TextMessagingAPI/TextMessagingAPIProcessScheduledTextMessages
- Model under review — Trigger, schedule, recipient and delivery claim
- Regression starting points — OutreachScheduleChecks, OutreachEmailChecks, LargeDispatchChecks
- Decision — validate the proposed model in 05 against existing contracts. No new runtime resources.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 11.1 | Scheduled delivery, CRM triggers and AI outreach coexist. | Map immediate, scheduled, event and conditional entry to one eligibility and dispatch boundary. |
| 11.2 | Birthday, anniversary and lapsed processors appear in import release record. | Replay contact, first gift, later gift, recurrence, event, milestone, end, inactivity, segment and calendar events. |
| 11.3 | Existing automations do not establish versioned journeys across channels. | Model welcome and stewardship first. Simulate delay, branch, exit, pause, resume and cancellation. |
| 11.4 | Sender claims and feedback retry controls cover part of delivery. | Replay duplicate and late events, ambiguous send, revoked consent and recovery. Require one audited outcome. |
| 11.5 | Existing delivery and trigger assets support a staged design. | Review section 5 document for model, cost, ownership, scheduling and support decisions. |

## S · Measurement and advice · P2 · L

Explain retention and contribution without overstating attribution. Dependencies include I, M, finance definitions and volume.

- Files and interfaces — reporting/reporting.service.ts, crm/sms-insights.model.ts · DonationOptimizationAPI/README.md, MeasurementRegistration, PolicyDecision, PolicyExposure
- Model under review — Measurement, decision, exposure and gift reference
- Regression starting points — tools/PolicyAdministrationChecks, MonthlyReportingChecks
- Decision — validate the proposed model in 05 against existing contracts. No new runtime resources.

| Scope | Evidence and gap | Proposed check and acceptance |
|---|---|---|
| 12.1 | Contact history and reporting checks provide inputs. | Define exclusive lifecycle states, independent recurring flag and cohort denominators. Reconcile reversals. |
| 12.2 | Tracking and SMS link events exist. Unified conversion lineage unverified. | Join eligible exposure, click, visit and settled gift. Keep unknown sources and delayed refunds visible. |
| 12.3 | Measurement and policy projects exist. README describes three policy handlers as undeployed. | Validate event completeness, consent and exposure attribution before any experiments. |
| 12.4 | Recommendation workers exist. Donor prediction quality unmeasured. | Show supporting facts, uncertainty and next action. Require staff review and frequency checks. |
