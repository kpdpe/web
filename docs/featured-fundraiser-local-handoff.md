# Featured fundraiser selection — local implementation

## Existing architecture and scope

Inspected CrmEditPage, EmailBuilderComponent, EmailResourceCatalogService, EmailDocument/EmailDocumentResources, draft persistence, marketing composition and existing delivery handling. The structured renderer requires concrete resourceType/resourceId values on stable block IDs and rejects unknown document properties. The implementation therefore stores editing intent alongside editor_json in the existing draft, while materializing the effective IDs into the unchanged document contract. It does not add a renderer, queue or template architecture.

## Implemented UX

- One featured fundraiser selection assigns compatible unbound campaign sections. Primary changes update inherited sections and preserve explicit choices, even when an explicit ID matches the former primary.
- Friendly section labels, actual section summary, optional customization, per-section return to inheritance and confirmed reset.
- Search, status filtering and bounded next-page catalog; selected fundraiser card reuses actual name, image/fallback, status, currency, raised amount, optional goal and safe public URL. No goal/percentage is invented for open-ended campaigns.
- Donation/sponsorship mismatch warning and persisted acknowledgement. Unrelated independent appeals are not blocked.
- Final review lists effective section assignments; Edit returns to the existing editor.
- Required missing resources prevent progression; drafts remain saveable. Preview output is invalidated when assignments change; the existing server Preview email action renders updated content.
- Inheritance survives reorder, removal and duplication through stable IDs. A manually changed resource in the existing designer becomes an override. New compatible unbound blocks inherit.
- Shared mobile action wrapping and editor preview-text overflow correction.

## Modified frontend

- src/app/features/crm/crm-edit.page.ts and .html
- src/app/shared/email-builder/email-featured-resource.ts and .spec.ts
- src/app/shared/email-builder/email-fundraiser-summary.component.ts/.html/.css
- src/app/shared/email-builder/email-document.ts (optional catalog display fields only)
- src/app/features/crm/crm-template-editor.spec.ts
- src/platform-ui.css and tsconfig.email-hotfix.spec.json

Reused: existing Syncfusion controls, shared button styles, draft autosave, editor history, resource kind mapping, confirmation dialog, safe URL validation, campaign fallback image, currency formatting, loading spinner and preview/delivery pipeline.

## Backend/API

Main repo: E:/GiveAnywhere/Platform/PlatformCRMAPI.

- CRMAPIService/EmailFundraiserCatalog.cs: existing Campaign AccountID-index, at most 50 evaluated records per page, case-insensitive name search and status filter; consistent selected-record reads; organization/runway checks; cursor scope checks. Account currency is authoritative.
- CRMAPIService/SendEmailDraftService.cs: advertises fundraiser-catalog, handles compose action fundraiser-page, validates draft inheritance metadata and primary ownership.
- tests/IndividualAudienceChecks/FundraiserChecks.cs and Program.cs: network-free catalog/authorization/metadata coverage.

No PlatformLibrary source change in this pass. No new API Gateway mapping, database migration, index or IAM grant was created. Existing index projection was verified read-only as ALL.

Request: compose { action: 'fundraiser-page', search?, status?, cursor?, resource_id? }.
Response: resources plus next_cursor. A search page can contain no matches and still have a next cursor; the UI must not present that as an empty organization.

Draft field: featured_resource_configuration { featuredId, assignments: { [stableBlockId]: 'inherit'|'override' }, acknowledgedMismatch? }. Rendered and scheduled documents contain only existing effective resource IDs. Reusable template source records remain unchanged.

## Compatibility and security

Legacy identical complete assignments can be displayed as a primary but remain explicit; opening a draft does not rewrite it. Mixed and partially configured drafts retain effective IDs. Reset requires confirmation. Old clients ignore draft metadata; old delivery processors see the existing document schema. Invalid metadata cannot change an inherited effective resource, and featured ownership is checked on save; existing server rendering validates effective resources independently.

Campaign blocks support Campaign records, including ongoing/general-fund campaigns represented as Campaign records. Separate General Fund QR/offering resources are not substituted into campaign blocks. Existing classic tokens, event/raffle/auction/class selectors and action-backed buttons keep their existing contracts. Imported HTML is not scanned or rewritten. No new unsupported store/donation block type was introduced.

Tracking, links, snapshots and dynamic fundraising refresh are unchanged: materialized resource IDs continue through the existing pipeline. No production recipients, tracking IDs or source HTML are copied into the new metadata.

## Actual validation

- 245 frontend tests passed across 12 suites, including nine inheritance/compatibility tests.
- Final focused rerun after legacy restoration changes: 124 tests passed.
- Backend: 13 fundraiser catalog/metadata checks, 19 audience checks, 42 draft checks and 104 composer checks passed without AWS writes or emails.
- Release Lambda build: zero errors; pre-existing warnings remain.
- Button, workflow, platform UI, component-file and control-flow audits passed; relevant git diff --check passed.
- Browser inspected real existing DEV draft at desktop and 390px mobile; no draft content was edited or sent. Screenshots inspected in the browser tool. New populated catalog requires backend deployment, so no successful DEV catalog result is claimed.

## Limitations and product decisions

- No live send, test-email delivery, schedule execution or automation activation performed.
- New catalog responses and populated summary must be verified through DEV after deployment. Old service capability responses show a recoverable unavailable message rather than fetching the entire campaign collection.
- Search scans bounded indexed pages; no global result total or search index is fabricated. Users may need Next fundraisers for later matches.
- The separate General Fund QR representation and unsupported dynamic channel types remain outside campaign-block compatibility; supporting them requires a renderer contract change, not type substitution.
- No new Create fundraiser permission or routing flow was invented; the existing Change template and fundraiser management entry points remain available.
- Existing channel availability rules remain authoritative. This change does not introduce new campaign lifecycle restrictions that might block historical-results communications.
- External desktop companion placement is not controlled by CRM. Shared footer spacing and responsive controls are retained; the in-app AI Assistant remains accessible.

## Build/deploy and rollback

Explicit Lambda list: scanpay_send_group_emails -> DEV alias gany_dev, region us-east-1. Last verified deployed version before this work: 86. Rebuild CRMAPIService through CRMAPISendGroupEmails/SendGroupEmails.csproj and package/deploy that function when ready. No other Lambda needs rebuilding for this pass.

Everything remains local. No commit, push or deployment performed. Deploy the backend before using the new catalog UI against DEV. Roll back the listed frontend changes and composer additions together; no data migration is required and concrete resource assignments remain compatible.

Final responsive verification: at 390x844 the loaded document clientWidth/scrollWidth were both 375px; at desktop both were 1265px. The overflow correction was verified in the browser and temporary tabs/viewport overrides were removed.
