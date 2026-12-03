# Reviewed workflow contracts — September 26 continuation

These reviewed contracts supplement the regenerated API/action discovery tables. They are backed by source reads and mocked tests, not remote execution or complete application parity.

## Organization-home snippet copying and download response handling

Source NewuiDownloadsComponent copies donateButtonData/downloadIframeData with navigator.clipboard; target lacked those actions. Restored explicit Syncfusion Copy buttons, exact text preservation, empty guard, duplicate prevention and clipboard failure fallback. Mocked coverage also checks malformed/error responses, supported envelopes, stale campaign responses, executable URL rejection and source download type forwarding. No live API or clipboard action was performed.

Source poster uses a blob download named poster.pdf with window-open fallback; QR uses saveAs(...,'QrCode'). Target currently opens validated HTTP(S) URLs, so file-save/content-type parity remains incomplete. Source standalone /downloads has no input download_id; populated source hosts explicitly pass campaign QR IDs. No standalone target alias or fabricated ID added.

## Captain member actions

Source TeamsManageMembersComponent complete TS/HTML/CSS, TeamsService and ApiPath traced. Invitation POST `/campaign/{campaign}/teams/{team}/invite` body `{emails:string[]}`; member PUT `/campaign/{campaign}/teams/{team}/members/{member}` body `{team_member:{name,message}}`; DELETE same member URL. Response bodies are not consumed by source; HTTP success shows confirmation and edit/delete reload GET members. Target follows these contracts without fabricated fallback success. Source update requires signed-in account/token; target requires authenticated session. Source invite/delete are public-link operations; no backend authorization guarantee is inferred.

12 captain tests now cover the prior six loading cases plus invalid/normalized invitation lists and duplicate prevention, invitation failure retention and cancellation, authenticated/nonblank member update with reload, confirmed delete with reload, cancel/navigation during confirmation, and cross-team row rejection. Real backend authorization/persistence, rendered controls, responsive modal and source visual parity remain unverified. No live invitation or mutation was performed.

## EIN recovery and team-member loading

Final regression suite:63 files/345 tests passed. Seven EIN cases and six team-data cases added; signup handoff assertions updated. Production build and148-component structural scan passed. An earlier existing outreach case timed out, then passed isolated and full reruns without test weakening.

Source EincheckComponent.newEinModal repeats organization signup with ignore_ein:true; wrongEinModal returns to signup preserving plan query. Target reuses AuthService.registerOrganization, retaining its existing payload and adding ignore_ein:true only for explicit new-organization retry. Password-free memory draft replaces source localStorage credentials. The retry form requires password re-entry; valid account response advances to email verification. Failed-EIN/malformed/error/expired states cannot claim completion, and duplicate submits are blocked. Seven mocked recovery cases plus updated signup handoff cover these responsibilities.

Source TeamsManageMembersComponent and TeamsService use GET /campaign/{campaignId}/teams/{teamId}/members returning an array; grid uses name/member_email. Target captain page now uses that exact read contract, not teamMemberRows. Six mocked cases cover actual rows, empty/error/retry, route cancellation/encoded IDs, malformed response and missing IDs. The source captain page also hosts general information and management actions; those are not implemented by this read-only correction.

No live organization creation or team data mutation occurred. Billing shared page was investigated but not implemented; complete active template/price reconciliation before adding financial actions. Organization privacy contract remains unresolved.

## Email verification continuation

Source NewuiOtpComponent, AccountService.verifyCode/resendVerificationCode/pendingVerificationCode and ApiPath were traced. Target AuthService issues POST /{accountId}/email/verify with {account_id,code}; POST /{accountId}/email/sendcode; or POST /login/sendcode/{encodedUsername}. Resend uses an empty object instead of an undefined source body; server acceptance remains remotely unverified. No calls were executed live.

Signup handles valid returned account IDs, failed_ein and malformed responses distinctly. Successful response stores only account ID/type in sessionStorage, clears the form password and navigates to source verification URL. Verify failures retain context; duplicate clicks cannot issue another request; changed signup context cannot redirect an old response. Success clears only the pending verification key and requires login if no matching authenticated session exists. Source white-label/sponsor destination selection remains incomplete.

Eight verification and two signup-handoff tests added. Full suite61 files/332 tests passed. Production build passed. Local target-only desktop/mobile initial-state inspection found/fixed row wrapping and accessible-label issues; broader browser/provider parity remains pending.

## Latest onboarding continuation

Source files: newui-signup/stripe, stripe-verification and upload-determination-letter; services AuthenticationService, AccountService, WalletService; components/add-bank. Source reference: origin/develop. Target: auth signup-owned pages, MyAccountService and existing individual bank setup.

| Responsibility | Contract and states | Evidence |
|---|---|---|
| Onboarding status | GET /{organizationId or individual accountId}/onboarded; boolean, errors are not false | Mocked organization HTTP and incomplete category handoff |
| Hosted provider handoff | GET /{actorAccountId}/onboarding/{accountType}; secure URL string | Actor/tenant separation and unsafe-link rejection |
| Verification session | GET /{organizationId or individual accountId}/onboarding/session | Must run even with ps=true; failure cannot enable completion |
| Organization completion | POST /organization/onboarded with {account_id: actorAccountId} | Exact body, letter branch, metadata update and no duplicate request on session refresh |
| Individual completion | POST /individual/{accountId}/onboarded with {account_id,account_type:'individual'} | Exact body and individual dashboard return |
| Subscription/payment check | GET /organization/{organizationId}/subscription; current_subscription_info/default_payment_source; existing wallet service when needed | Start-plan and default-source branches mocked; full provider/payment persistence remains pending |
| Determination letter | POST /organization/{organizationId}/upload/determination-letter with {image: rawBase64} | Required JPG/PNG; raw-body assertion, error/retry retention, tenant-change clearing; source flow query controls continuation |
| Bank return | Existing Stripe-hosted collection/confirmation and wallet save | Onboarding success -> verification, cancellation -> fresh onboarding status, preserved signup/referral query; stale-account result cannot save |

Latest full suite: **60 files / 322 tests passed**. Production build passed with existing warnings and unchanged budgets; structural scan found146 components with no errors. Eleven new onboarding, three new bank and one cancellation test were added. The sponsorship test timing failure was reproduced, then its asynchronous confirmation mock was made explicitly controlled without weakening deletion/reload checks; all seven sponsorship cases pass in the full suite.

Source verification's embedded Stripe mount is commented out. No new Connect SDK was added. Public success query parameters and failed HTTP no longer bypass verification; these are intentional security differences. Organization Stripe privacy remains blocked on its page/service signature mismatch. Billing, white-label, sponsor/team and full signup still require independent implementation.

No remote mutations, provider execution or new browser visual verification occurred. Historical evidence below describes earlier batches.

## Nonprofit information

Source: newui-signup/nonprofit-info component, ProfileService, AccountService, ApiPath. Target: auth/nonprofit-info component and existing MyAccountService. Source reference remains origin/develop.

| Action | Contract | Verification |
|---|---|---|
| Load categories | GET /organization/{organizationId}/categories/available; array with category_id/name | Mocked HTTP; invalid/empty arrays do not enable submission |
| Continue, stage 1 | POST /organization/{organizationId}/generative/ai | Exact body assertion: account_id = organizationId; channel = organization; cause_statement; all nine source requested_fields; existing_values.organization_type; generate_images = true |
| Continue, stage 2 | PUT /organization/{organizationId}/profile | Body contains organization_id and organization_profile.types[{category_id,category_name}], ai_recommendation_id. Only called after a nonempty recommendation_id |
| Continue, stage 3 | GET /{actorAccountId}/onboarding/{accountType} | Only after successful profile update. Source distinguishes actor onboarding from tenant profile; target tenant normalization retained |
| Provider handoff | Navigate to response string | Absolute HTTPS without embedded credentials; navigation stubbed in tests, never performed against a provider |

Form fields: required organization type; required mission/purpose, 50–500 characters. Source defaults map from organization_type/cause_statement into optional normalized session fields. Success preserves current-session data and selected type/mission. Invalid category selections, duplicate submits, failed profile saves, malformed recommendation responses and unsafe provider URLs cannot advance the sequence. Switching account cancels pending work; synchronous late responses are also checked before later mutations/navigation.

The page now requires organization authentication. Source declared a public route but its services required a token. Staff access to financial onboarding is not assumed. No backend contracts changed. Missing upstream email/EIN/account-onboarding workflows remain missing; this page does not certify the complete signup journey.

## Community

- Source dashboard AuthenticationService.isCommunityIdThere(): stored communityId leads to organization-dashboard. Restored for organization accounts only; destination selects Community and consumes only the navigation hint. No membership POST occurs from the hint. Staff retain normal landing behavior.
- Source CommunityMemberAcceptComponent / CommunityService.saveCommunityMember(): POST /organization/{ownerId}/community/{communityId}/member with {account_id: ownerId, community_id: communityId, organization_id: memberId}. Target previously sent only organization_id; all source fields are restored.
- Existing target aliases communityId/ownerid/organizationid and explicit success/error screen remain. The older automatic source redirect is not imposed over that target behavior.
- Mocked tests cover payload, aliases, missing context, request failure, staff handling, one-time navigation and preservation of unrelated storage.

## Article archive confirmation

Existing ResourcePublishingService.archive already uses POST /resources/articles/{articleid}/archive, with encoded article ID and empty object body. Existing archive/editor behavior was retained; no live archive was executed.

## Evidence and limitations

- Tests: 59 files / 307 cases passed after this continuation; 19 cases added.
- Production build passed with unchanged budgets and existing warnings.
- Structural scanner: 143 production components, zero issues.
- Pre-edit full suite had one intermittent sponsorship deletion-test failure; isolated six-test rerun and final full suite passed. No sponsorship code/test changes were used to obtain the pass.
- No browser/source screenshot comparisons in this continuation; Syncfusion runtime rendering and real provider callbacks remain pending.
- No source edits, live AI generation, financial operations, messages, profile/membership mutations, commits, pushes or deployments.
