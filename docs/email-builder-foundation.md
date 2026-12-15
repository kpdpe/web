# Email builder discovery and implementation ledger

Active sources: `E:/GiveAnywhere/WebApps/Web2.0`, `E:/GiveAnywhere/Platform/PlatformLibrary`, `PlatformCRMAPI`, and `PlatformAIAPI`. This workspace originally contained repair artifacts only. No deployment or data migration is authorized.

## Existing foundation

- Angular 22.1 standalone components, lazy module-owned routes, signals, reactive forms, Syncfusion 34.2 controls. CRM already exposes contacts, groups, email templates, sender addresses and email scheduling. Preserve those URLs and account/staff/support context.
- `CrmManagementPage`, `CrmEditPage`, `CrmService`, `CrmOutreachService`, `BulkContactPickerComponent`, `FilePickerComponent`, `AccountWorkspaceHeaderComponent`, shared confirmation dialogs and `platform-ui.css` are reusable. The current template body uses Syncfusion RTE and an inert preview. Linked marketing newsletters use Resource Center S3 references; flyer templates have a distinct upload contract.
- `CrmApiClient` derives identity from gateway authorizer context, checks tenant membership/AccessCRM and recursively validates body/resource ownership. Service-level template update and deletion still need ownership defense in depth.
- .NET 10 independently packaged CRM Lambdas with a .NET 8 shared CRM model library delegate to `ScanPay.CRM.Model.CRMOperation`. The similarly named DataModel implementation is excluded from its project: do not edit the obsolete copy.
- `CRMEmailTemplateDb` uses EmailTemplateID as primary key and existing `OrganizationID-index` for organization listing. Global defaults belong to MASTER_ACCOUNT_ID. `DbCRUD.TryUpdateVersionedAsync` already supplies atomic compare-and-swap; reuse it.
- `ProcessEmail` retains existing custom/outreach/marketing/flyer routing, wrappers, actions, tracking and contact EmailOptIn handling. Platform marketing has snapshots, test fingerprints and tracking, but these cannot be assumed to protect every organization scheduling path.
- AI journey persistence uses ConversationDb, AIJourneyStateDb, recommendations and OutreachRecommendationJson/OutreachAssetsJson/OutreachDraftJson. `OutreachAssetsComponent` stages edits, preserves a recovery copy and forwards reviewed assets; `OutreachAssetReview` and `OutreachScheduleService` own server transitions. Do not replace serialized envelopes or change stage/status merely to edit content.

## Editor decision

GrapesJS newsletter preset offers table blocks and inline CSS export (https://github.com/GrapesJS/preset-newsletter). Its generic project model still requires a server-side sanitizer/renderer and an Angular wrapper. Installed Syncfusion RTE supports rich text and HTML sanitization (https://ej2.syncfusion.com/angular/documentation/api/rich-text-editor/), but is not a structured email layout engine. Neither browser output is a trusted production rendering contract.

Initial implementation: a constrained, versioned block document with Angular/Syncfusion controls and a deterministic .NET table renderer. Keep existing RTE for legacy HTML; never auto-convert it. This avoids a second hosted editor and unrestricted CSS/HTML. Tradeoff: custom block behavior and email-client qualification remain our responsibility. Reconsider GrapesJS as a UI adapter if advanced layout needs justify its integration; persisted content must remain renderer-owned.

## Sequence and compatibility

1. Add bounded document validation/rendering, shared editor, persisted optional fields and atomic draft revisions; test round trips and hostile input.
2. Extend current library lifecycle and immutable published revisions, then campaign snapshots; reuse organization index and existing storage conventions.
3. Add authorized resource blocks, existing media picker/upload integration and server-resolved links.
4. Add audience eligibility summaries, merge registry, snapshot scheduling and idempotency through existing sender.
5. Integrate reviewed structured AI proposals and journey editing without replacing legacy payloads.
6. Complete feature rollout, browser/client testing, security and regression suites.

Optional fields need no bulk migration. Existing HTML, IDs, action sections, S3 newsletters and scheduled records must remain intact. Reject oversized documents before DynamoDB limits; S3 document storage and any additional indexes require a separately reviewed infrastructure plan. Do not ship a silent fallback that strips editor JSON. Old clients must not overwrite structured content without a matching revision.

## Open acceptance items

Discovery is not certification of suppression, permission granularity, immutable scheduling or email-client compatibility. Each requires targeted implementation/tests. New editor integration must remain unavailable until both frontend and backend contracts are deployed together. No production email or infrastructure operation has been performed.


## Supplied Mailchimp reference and backward compatibility

`mailchimp.docx` describes custom header control as the immediate blocker, and shows a starting-point gallery, template gallery, content palette and separate section/style controls. Its alternative proposal to send through Mailchimp is reference material, not a change to the requested native GiveAnywhere architecture. The existing show-organization-header setting is preserved.

Explicit user requirement: do not break existing email functionality. The new guard rejects only documents with EditorJson, leaving legacy Sendable handling unchanged. Legacy HTML remains in the existing RTE; newsletter and flyer modes retain their contracts. No AI journey state schema, scheduling record, sender queue or historical delivery is migrated. New optional document fields default to null/zero. New UI requires an explicit organization allowlist and is disabled everywhere by default. Existing global ownership and tenant checks remain authoritative.


## Implemented increment — 10 November 2026

The original product acceptance checklist is not complete. Keep the organization allowlist empty until the remaining integrations and end-to-end checks are qualified.

- One shared Angular email builder: standard/fundraising palettes, inline plain-text editing, block insertion/reordering/duplication/deletion, bounded undo/redo, keyboard movement, desktop/mobile layout previews, typography and resource properties.
- One- through four-column layouts use the same content model. Blocks move between columns and the main body. Duplicate regenerates all child IDs. Reducing the column count moves content into the remaining column. Nested layouts are intentionally rejected; the entire document is limited to 100 blocks and 64,000 UTF-8 bytes.
- Six editable built-in starters: welcome, donation thank-you, campaign appeal, event invitation, workshop announcement and community newsletter. Fundraising starters require authorized resource selection; they contain no hardcoded campaign destinations or invented donor history. Category/source metadata is preserved.
- Existing template CRUD APIs persist versioned JSON, renderer-generated HTML and plain text. Organization-scoped listing uses the existing index. Draft updates use the existing atomic revision helper. Published versions are immutable transactionally written snapshots in the existing table; history reads verify organization, root lineage and published version. Restore creates an editable draft and keeps historical content intact.
- Library supports search, lifecycle filters, grid/list presentation, duplication, archive/unarchive, publish and viewing/restoring a selected published version. History preview uses stored content instead of refreshing resource data.
- Existing structured drafts have serialized, debounced autosave with acknowledged revision updates, visible failures and navigation protection. A new draft requires an explicit initial save. Existing structured drafts now have tab-local browser recovery; a richer conflict-comparison UI and recovery for never-saved templates remain outstanding.
- Server resource resolution reuses campaign/event/raffle/auction/workshop models and established URL generators. It verifies ownership and environment, bounds references, and applies organization time zone to event dates. Resolution also applies inside columns. Resource data refreshes on save/preview/publish; historical snapshots remain frozen.
- A fixed merge-field registry accepts explicitly typed context, bounded defaults, currency/date formatting and nonrecursive expansion. HTML rendering escapes values. Registry/UI insertion are implemented; authorized per-recipient context and delivery integration are not yet wired.
- New structured content is rejected before ad-hoc queueing and marketing tracking, and at shared sender boundaries. Legacy templates retain their existing sending behavior. The shared sender and existing queues are reused.

### Principal implementation files

Frontend `src/app/shared/email-builder/`: `email-builder.component.*`, `email-document.ts`, `email-draft-autosave.ts`, `email-builder-leave.guard.ts`, `email-template-library.component.*`, `email-template-presets.ts` and associated specs. Existing CRM edit/management pages, routes, environment interface and shared platform CSS integrate these components.

Backend `PlatformLibrary/CRMModel/`: `EmailDocument.cs`, `EmailDocumentResources.cs`, `EmailMergeFields.cs`, `EmailTemplateLifecycle.cs`, `CRMOperation.EmailDocument.cs` and extensions in `CRMOperation.cs`. Existing template API/DB models carry optional editor metadata. `PlatformCRMAPI/CRMAPIService/ProcessEmail.cs`, `PlatformMarketingTracking.cs` and existing group-email entry points enforce the structured-draft sending boundary. `tests/EmailBuilderChecks` exercises fake DynamoDB transport and pure rendering/authorization behavior.

### Remaining acceptance work

AI proposal generation/review, shared AI Journey editing and save/resume, image upload/asset selection, complete branding controls, actual template thumbnails, operator global-template management, immutable campaign/audience snapshots, recipient merge-context resolution, test-send and scheduling qualification, analytics linkage, broader permission granularity, browser visual testing and real Gmail/Outlook/Apple Mail qualification remain outstanding. Layout/unit tests do not establish email-client compatibility. No AI journey envelopes, production records or historical deliveries have been migrated.

### Deployment and rollback

The user owns backend build/deployment. No deployment is performed by this implementation. No new Lambda, API route, DynamoDB table/index, bucket or queue is required for this increment. Any future infrastructure changes must be presented for approval before execution. Published snapshots use transactions on the existing CRMEmailTemplate table; confirm the deployment role's existing write permissions before integration testing.

Build the updated shared PlatformLibrary with the Lambda projects. Deploy existing delivery guards first: CRMAPISendGroupEmails, CRMAPIProcessGroupEmails, CRMAPIProcessScheduledEmails, CRMAPIProcessTriggerEvent, CRMAPIPlatformMarketing and CRMAPIPlatformMarketingWorker. Then deploy CRMAPICreateEmailTemplate, CRMAPIUpdateEmailTemplate, CRMAPIGetEmailTemplate, CRMAPIGetEmailTemplates, CRMAPIRemoveEmailTemplate and CRMAPICreateEmailTemplateHtml. Keep existing handler names and environment aliases. The editor allowlist remains disabled.

Prefer a UI-only rollback by removing the allowlisted organization, while retaining the backward-compatible backend fields, concurrency checks and sender guards. Once structured records exist, do not blindly roll back to a backend that ignores editor metadata: older senders may not honor the new draft boundary and older updates may overwrite structured content. Preserve those guards or review a separate compatibility rollback. No destructive migration is needed or authorized.


## AI Journey shared editor increment — 10 November 2026

The existing outreach assets review now hosts the same lazy-loaded EmailBuilderComponent used by CRM, behind the same disabled-by-default organization allowlist. Resource selection uses a shared catalog service over the existing campaign, event, auction, raffle and workshop APIs. No second editor, renderer, sender or queue was introduced.

The existing edit_outreach_assets action accepts an explicit email_editor_save operation. Plain-text legacy conversion requires user confirmation and preserves the exact original body in legacy_body. Arbitrary HTML remains in the existing editor; unsupported structured schemas fail closed without falling back to destructive HTML editing. New optional asset fields are editor_json, editor_revision, legacy_body and plain_text.

Saving rechecks organization CRM access in both AppChat and the worker. A strongly read unscheduled ReviewApproval/WaitingForApproval journey is conditionally patched: only the selected asset and its linked task metadata change. Unknown asset/envelope properties, other emails, social posts, OutreachRecommendationJson, OutreachDraftJson, stage, status and conversation identifiers survive. The DynamoDB condition checks organization, stage/status and both original asset envelopes, including the legacy absent-envelope case. Concurrent saves fail without overwriting later changes. Editing invalidates the selected asset's approval. Scheduled assets/tasks cannot be edited.

The UI keeps a browser recovery copy while awaiting the server's new response card; it neither advances the acknowledged revision nor claims persistence before confirmation. Existing AI rewrite/regenerate operations cannot overwrite manually structured assets. Scheduling structured assets remains blocked at review and central scheduling boundaries pending immutable campaign snapshots, recipient personalization and delivery qualification. Existing legacy review, editing and scheduling remain available.

### Additional Lambda build/deployment list

- AIAPIAppChat/AppChat.csproj → scanpay_app_chat
- AIAPIProcessChat/ProcessChat.csproj → scanpay_process_chat

Build against the updated PlatformLibrary and AIAPIService. Keep the editor allowlist empty until DEV round-trip and security qualification. The CRM deployment list above is unchanged. Both AI projects have passed local builds; no deployments or real messages were performed.

### Infrastructure verification boundary

Before enabling the AI editing path, verify that the AppChat API route uses an authenticated Lambda proxy integration and supplies the authorizer claim at requestContext.authorizer.claims.sub from the gateway itself. The new operation deliberately rejects nonproxy actor hints and never accepts _crm_actor_id from the submitted body. Repository sources do not establish the deployed integration's trust boundary. A custom body-passthrough route must not be enabled for this operation: a caller-shaped proxy envelope is not proof of authentication. If gateway integration or mapping changes are necessary, prepare and obtain user approval for those exact changes first; none have been executed. The worker must remain invocable only through its existing trusted infrastructure.

Verify existing worker permissions for GetItem/UpdateItem on AIJourneyState and existing account/staff/resource reads. No new tables, indexes, buckets, queues, routes or Lambdas are created by this source increment. Any missing IAM permission requires a separately approved infrastructure change.

### Validation and remaining work

Local selected regression run: 144 frontend tests across ten files; 52 CRM email-builder checks using fake DynamoDB transport; 62 legacy outreach checks; 23 journey email checks with no AWS/AI calls. Angular development build, all three required UI audits and both AI Lambda builds passed. Additional recovery-path tests are recorded in the accompanying test log. Builds retain existing dependency and nullable warnings; these results do not constitute production qualification.

Live authenticated save/reload/resume remains unverified until gateway identity forwarding is confirmed and the updated Lambdas are deployed to DEV. Structured AI generation and proposed rewrite review, media upload, live personalized previews, authorized audience/campaign snapshots, test-send, scheduling, analytics and major email-client testing remain outstanding. Keep sending and feature gates in place. No production data or historical content was migrated.


Server rollout gate: the new AppChat structured-save branch also requires EMAIL_BUILDER_TRUSTED_PROXY=true. Its default is disabled; other actions are unaffected. Setting this Lambda environment variable is an infrastructure change requiring user approval after the authenticated proxy integration is verified. No environment variable has been changed. Disable it as an immediate AI-editor rollback while retaining structured draft scheduling guards.


## Structured CRM draft recovery — 10 November 2026

Existing structured CRM templates retain an unconfirmed recovery copy in sessionStorage, scoped by signed-in account, organization and template identifier. This intentionally survives reloads in the same browser tab, not closure of that tab. Only template fields are retained; recipient selection and authentication context are excluded. Serialized copies are capped at 160 KB. Storage failures are visible and do not prevent server saving or claim a successful local backup.

On reopening, recovery is explicit. A copy matching the server revision can be restored into the editor and resumes the normal validated, conditional autosave flow. A stale revision cannot be restored over newer content; users can download the recovery JSON for comparison or discard it. The recovery payload is never sent directly as an API request. It passes through the existing form, document validation and optimistic concurrency pipeline. Successful persistence clears the recovery copy only after acknowledgement; newer pending edits retain the new expected revision. Action-section edits now participate in the same debounced autosave.

Files: shared/email-builder/email-draft-recovery.ts and its specs, CRM edit page TS/HTML, and CRM template-editor integration specs. This increment changes no backend, API, data model, deployed configuration or infrastructure. Existing legacy rich-text workflows remain outside recovery/autosave. UI allowlists remain empty and the AI trusted-proxy server gate remains disabled pending gateway verification.

Limitations: recovery is for already-saved structured templates in the same tab. It is not a cloud backup or multi-device sync. No browser visual QA is claimed; functional unit/integration checks and Angular compilation are recorded in email-builder/recovery-tests.log and recovery-build.log in the working artifact directory.


The shared editor also supports Ctrl/Cmd+Z undo, Ctrl+Y or Ctrl/Cmd+Shift+Z redo, and Alt+Up/Down movement of focused blocks. Native undo remains available in text inputs and contenteditable fields; disabled editors reject keyboard mutations. These behaviors share the existing bounded history and apply to both CRM and AI Journey wrappers. Component tests cover shortcuts, input isolation, reordering and read-only behavior.


## AI proposals and existing-media selection — 10 November 2026

The shared editor now opens a Syncfusion proposal dialog for generate, rewrite, shorten, expand, tone and CTA copy. It submits only the supplied purpose, audience description, tone, approved facts and selected text. It never loads donor records or submits recipient selections. Generate returns editable heading/text blocks and preview text; a suggested subject is shown for manual copying. Proposals are previewed before Apply, support Regenerate/Cancel, and reject application if the document or authenticated organization changed. Applying uses bounded editor history, retaining undo. Rewrite operations preserve the selected block's styles, links and all unrelated blocks. A fresh generation replaces content only; it does not automatically insert destinations or invent campaign URLs.

EmailAiProposalService reuses the existing AppChat queue, ProcessChat worker and status polling. The new email_editor_proposal action requires the same default-off EMAIL_BUILDER_TRUSTED_PROXY ingress gate and CRM organization authorization, repeated by the worker. It requires a fresh isolated conversation and never edits an existing journey, template or campaign. It creates ordinary isolated chat/session records through the existing infrastructure. Inputs have explicit field/length limits; outputs accept plain-text fields only and construct schema-validated documents server-side. HTML, unsupported attributes, recipient lists and malformed JSON are rejected. Polling permits one request at a time, times out after two minutes, and stops when the dialog closes. The dialog allows three attempts per opening; this is a UX bound, not a distributed quota.

Before enabling, verify the trusted Gateway proxy boundary, status-read ownership, existing provider controls and deployed API throttling. A server-enforced per-organization AI budget remains a production qualification item. No production model call was made by validation. Do not enable merely because local checks pass.

Media selection uses existing organization-scoped campaign, event, raffle, auction and workshop APIs. The existing shared catalog now carries safe hosted image URLs from known resource fields. The same editor supports source selection, image selection, preview, retained alternative text and undoable image removal. No image is copied, deleted from storage, or re-uploaded when selected/removed from an email. Legacy uploads and image APIs are unchanged. No new table, index, bucket, API route or Lambda was introduced for these implemented paths.

### Build/deployment impact

Rebuild AIAPIAppChat/AppChat.csproj (scanpay_app_chat) and AIAPIProcessChat/ProcessChat.csproj (scanpay_process_chat) against the updated AIAPIService. The two existing AI Lambda source projects changed again for proposals. No additional CRM or File Lambda changes are included. Keep the UI allowlist empty and the trusted-proxy server flag unset/false until approved verification. Both AI projects compile; 34 backend checks pass without AWS/AI calls. Frontend validation: 155 tests across ten files, required UI audits and Angular development build pass. Browser visual and live authenticated AI round-trip verification are still outstanding.

### Media upload boundary and remaining scope

New file upload and a general organization asset library are NOT implemented in this increment. The existing generic File upload path checks only a nonempty account ID, accepts image bytes without the editor's required decoding/size constraints, and its image records do not consistently set Runway. Exposing it as the editor upload API would not meet the ownership and environment-isolation requirements. This is the technical reason for not wiring it directly.

A protected upload increment must reuse existing content storage while enforcing trusted identity, CRM permission, organization ownership, PNG/JPEG decoding and re-encoding, byte/pixel limits, fixed content types, server-generated keys and environment-specific metadata. Listing must use the existing AccountID image index with ownership/environment filters and bounded pagination. Historical assets must not be deleted from emails or campaigns. The exact route/handler and IAM changes must be prepared and approved before deployment; no infrastructure changes have been performed or requested on the assumption they already exist.

Remaining AI scope includes authorized campaign/event context selection, dedicated subject-line refinement, layout/fundraising-block proposals, suggested imagery, approved segment-level variants and enforceable server budgets. Generic suggestions must be reviewed for factual accuracy. This increment does not qualify structured sending or scheduling.


## Secure uploads and organization media library — 10 November 2026

Implemented behind an independent empty `emailMediaOrganizations` allowlist and default-off `EMAIL_MEDIA_ENABLED` server flag. The shared editor's library dialog supports PNG/JPEG upload, image naming, thumbnails, bounded paging, filtering the displayed page, selection, and archive confirmation. It reuses the platform ImageField/FilePicker controls. Requests and responses are scoped to the captured actor/organization; late responses after access changes are discarded. Failed uploads retain the selected file for retry. Selecting media inserts a complete block or updates the original selected image block using existing undo history. Existing campaign/event resource-image selection remains available separately.

Three new independent Lambda source projects live in PlatformCRMAPI: CRMAPIUploadEmailMedia, CRMAPIGetEmailMedia and CRMAPIArchiveEmailMedia. CRMEmailMediaService shares membership authorization, decoding, storage and pagination logic; it is not another Lambda. No existing Lambda handler or generic upload/delete API was changed by this increment. AI Lambdas do not need another rebuild for this media increment.

Server validation accepts static PNG/JPEG only, at most 3 MiB encoded-source bytes, 6000 pixels per side and 12 megapixels. Skia fully decodes the bitmap and accepts only successful decoding. It applies EXIF orientation, strips source metadata by fresh PNG encoding, bounds the longest side to 1600 pixels, and creates a 320-pixel thumbnail. Content-derived identifiers and object keys bind organization and runway. S3 writes set PNG MIME, encryption, immutable cache headers and If-None-Match; retries reuse existing immutable content. Metadata publication occurs after both objects upload. Archive is version-conditional, records actor/time, hides the asset and never deletes S3 content. Re-upload does not silently unarchive an identical image.

### Infrastructure decision superseding the earlier reuse assumption

The initial investigation considered reusing `Image`. Detailed review found that legacy generic APIs can replace or delete rows by ID without the new media authorization boundary. The implementation therefore uses a new `OrganizationMedia` table, retaining existing content storage and established PocoDynamo field conventions. This isolates new media without broadly modifying functioning legacy uploads. The table key is ImageID, with AccountID-index for organization queries. Listing reads at most 40 index candidates, rechecks each authoritative row for ownership/runway/active status and returns a context-bound cursor; there are no routine scans. This is a new protected media collection, not an automatic import of old assets with uncertain ownership/environment metadata.

Provisioning remains pending explicit user approval. The review packet is `PlatformCRMAPI/infrastructure/email-media/README.md`, `disabled-foundation.template.json`, and `content-bucket-policy-statements.json`. It describes the table, three scoped roles/functions, authenticated routes, and reserved S3 prefix protection. The template creates no API stage deployment and keeps all new server flags false. Bucket statements are merge-only fragments, not a replacement for the existing bucket policy. No CloudFormation, API Gateway, IAM, S3 policy, production-data or deployment changes have been executed.

Validation: 35 decoder/storage/authorization checks pass using fake AWS clients; 163 frontend/editor/legacy-workflow tests pass. All three new handlers have Linux x64 publish artifacts (about 50 MiB each, including native libSkiaSharp.so). Local infrastructure checks cover JSON, intrinsic references, disabled gates, stage-scoped permissions, and absence of stage deployment. AWS policy validation, an actual Lambda Linux smoke test, live authenticated round trips and visual browser QA remain unverified. The Angular build/audits are recorded in the working artifact logs.

Rollback: keep frontend media allowlist empty and new server flags false; retain the media table and immutable files after any images are referenced in emails. Do not remove prefix protection or historical content as a UI rollback. Existing email sends and legacy upload workflows remain unchanged. Known limits: images only (no arbitrary documents/SVG/GIF), no automatic legacy asset import, no permanent deletion/unarchive, page-local filtering, and no automatic orphan cleanup. Failed metadata writes can leave immutable objects that a retry can reuse. Keep gates closed until infrastructure and Gateway verification are approved and complete.


### DEV provisioning update — 2026-11-10 (supersedes pending-approval status above)

Stack `giveanywhere-email-media-dev` is CREATE_COMPLETE. Recovery removed the empty failed stack record and references the retained `OrganizationMedia` table externally; the table was neither recreated nor modified. Its AccountID-index is ACTIVE and point-in-time recovery is enabled. The table is not managed by the replacement stack.

Created separate scoped roles and Lambda functions `scanpay_upload_email_media`, `scanpay_get_email_media`, and `scanpay_archive_email_media`, each with version 1 and only a `gany_dev` alias. All three published versions have EMAIL_MEDIA_ENABLED=false. Frontend emailBuilderOrganizations/emailMediaOrganizations remain unconfigured. No AI flags were changed.

Added Cognito-protected proxy resource definitions for GET/POST /organization/{organizationid}/crm/email-media and POST /email-media/{mediaid}/archive, plus OPTIONS supporting X-Authorization-SP. Invoke permissions are restricted to the DEV stage. No API stage was deployed. Every existing resource/method and all stage configurations match the recovery preflight snapshots (dev deployment iarb8e, prod vrokob).

Merged only three deny statements into the existing content bucket policy, scoped to email-media/dev/*: upload-role-only writes, mandatory create-only writes, and retained historical objects. All prior statements were preserved. No existing upload prefixes or production prefix policies changed.

## Verification limitation / approval boundary

All three direct disabled-alias smoke invocations timed out after 29 seconds. Upload logs show platform logging/bootstrap attempting the private Memcached endpoint before the feature gate. No media operation or email send ran. Thus infrastructure provisioning succeeded, but runtime qualification did not. Native image decoding, authenticated Gateway round trips, and eligibility/security integration remain unverified. Keep all flags off.

The existing DEV CRM handler uses VPC vpc-00fad75af27709e11, subnets subnet-0c211233f4f47098b and subnet-00e95754ea47c10c5, security group sg-0ba456e8b803269a4. New media functions currently have no VPC configuration.

Prepared but NOT applied: network-proposal.template.json. It connects ONLY the three new functions to these existing subnets/security group, adds Lambda ENI permissions with a source-function deny for code, and read-only Query on AppConfig with LeadingKeys=gany for the existing bootstrap cache-miss path. It publishes new disabled versions and moves only gany_dev aliases. It creates no VPC/subnet/NAT/security group, edits no network rules, and deploys no API stage. Requires user approval before execution. Enabled-path bootstrap may reveal further missing permissions; review actual failures before expanding access.

## Rollback and next steps

Keep flags disabled and API stages unchanged. Preserve the retained table and DEV prefix protections; do not delete historical assets. Recovery source is recovery-existing-table.template.json, not the original table-creation template. Do not rerun table creation. After approval, review a networking update change set, run disabled smoke tests, then separately verify Gateway before any enablement. A future shared-table management/import plan is separate from this recovery.

AWS reference: https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html


## Approved DEV networking update — 2026-11-10

User approved the additional networking and bootstrap permissions. Stack giveanywhere-email-media-dev reached UPDATE_COMPLETE. Only scanpay_upload_email_media, scanpay_get_email_media and scanpay_archive_email_media were connected to the existing CRM VPC vpc-00fad75af27709e11, subnets subnet-0c211233f4f47098b and subnet-00e95754ea47c10c5, and security group sg-0ba456e8b803269a4. No VPC, subnet, security-group rule, NAT, or endpoint was created or changed.

Their dedicated roles now allow required Lambda ENI management, with an explicit deny preventing function code from using those permissions, and read-only AppConfig Query constrained to partition gany for shared bootstrap. No existing execution role was changed. Published version 2 is selected by each gany_dev alias; there are no gany_prod aliases. Every new version retains EMAIL_MEDIA_ENABLED=false. Frontend and AI flags were not changed.

Validation: all three direct DEV-alias smoke tests now return HTTP 403 while disabled, without Lambda FunctionError. This resolves the earlier cache bootstrap timeout. All API stage configurations and every API resource/method definition match the snapshots before this networking update. No Gateway stage was deployed. No media upload, archive, production data mutation, or email send was performed.

The retained OrganizationMedia table and DEV prefix protections remain in place. The authoritative deployed template is dev-network-disabled.template.json. network-proposal.template.json records the approved proposal; the earlier recovery template lacks the now-required networking and must not be used as a current deployment source. For rollback, keep gates off and preserve the retained table and asset protection. Do not undo network configuration by applying the older template without reviewing a change set.

Pending: API Gateway end-to-end verification and separate approval for stage publication/feature activation; actual native Linux image decoding and enabled upload/list/archive qualification. A successful disabled-handler smoke test does not qualify these enabled paths. No further infrastructure changes are implied by this update.
