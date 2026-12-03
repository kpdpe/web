# Web → Web2.0 synchronization status — 23 September 2026

## Status

**IN PROGRESS — not approved as the replacement development baseline.** The critical CRM/social and Event sponsorship implementation changes are ported and automated contract regressions pass. Live dev persistence and the full application parity audit remain incomplete. This document deliberately does not equate a passing build with full migration completion.

Source: E:/GiveAnywhere/WebApps/GoGiveAnywhere.Web, develop 048167e21ca7974ac6eee7fdea175782ec2ac93d. Read-only remote verification matched origin/develop; source working tree remains clean. Target: E:/GiveAnywhere/WebApps/Web2.0, main cb85021 with substantial pre-existing uncommitted changes. Those changes were backed up before edits and retained. No commit, push, merge, or deployment was performed.

## Ported and merged

- Event sponsorship package list, create, get, edit, update, delete and order controls, with organization/event association and event-type filtering. Name, label, description, icon, price, inventory, availability, included admissions, benefits, collection flags and display order use the source contract. Syncfusion forms and a horizontally scrollable grid preserve target architecture.
- Optional sponsorship configuration in Event create/edit, including save-before-configure. Ordinary Event creation does not call package APIs. Existing sponsorship list/add/edit URLs are supported by lazy SPA routes.
- Event request fields and date/time handling reconciled with source, including UTC conversion, recurrence and required fields. End-before-start validation prevents invalid one-time events.
- CRM outreach social post normalization, persisted-post editing, status and analytics, schedule validation, resource/outreach metadata, error state and duplicate-action guards. Failed publish/schedule retains the saved draft ID.
- Social callback handling uses the current session organization, decodes source callback state variants, handles provider errors, and preserves legacy account/social routes and CRM channel/tab navigation.
- CRM contact social handles, donor_contact payloads, address/opt-in mapping, duplicate-email checks, staff/owner context and contact group changes. Existing false opt-outs survive editing.
- CRM document metadata plus actual presigned file upload; public unsubscribe route and source opt-in endpoint.
- Latest password recovery response statuses and staff recovery operation; shared speech input in campaign AI prompts; AI Event date/location validation; September pricing/SMS wording.
- Deferred organization header loading fixes the production initial-bundle error without raising production budgets. Shared confirmation imports and test mocks were reconciled with the installed Syncfusion packages.

## CRM social changes reviewed

Source commits include 1ac7cc83 (move social functionality into CRM), d435bf55 (subsequent UI work), and c81423c2 (social changes). Source supports Facebook, Instagram and LinkedIn; no Threads implementation was found to port. The comparison followed UI, services, response shapes, callbacks and contact social_handle validation rather than treating the existing CRM page as complete.

## Event sponsorship changes reviewed

Source changes include 9957142e, a0fdb502, 993e3a11, abe19132 and c6eb4647 (latest icons/order work). Existing EventService was extended instead of creating a parallel API service. The package model retains event_type for reuse; no equivalent package editor dependency in Raffle/Auction was found that justified creating another implementation.

## Preserved

Standalone Angular SPA bootstrap, lazy routing, existing guards/interceptors, current environment configuration, Syncfusion components/theme, existing account/workspace shell, newer target AI lifecycle behavior, individual features and pre-existing uncommitted work. Source NgModules/SSR bootstrap were not copied over the target. No mock production endpoint or disabled validation was introduced.

## API contracts

- Sponsorship: GET/POST organization/{org}/sponsorship/packages; GET/PUT/DELETE organization/{org}/sponsorship/packages/{id}; GET utility/images/sponsorship-package. Create/update envelopes retain account_id, sponsorship_package and source outer event/package identifiers.
- Social: organization/{org}/social/connections and callback; organization/{org}/social/posts, individual post, publish, schedule, cancel, status and analytics. Organization query/body values match the source operations.
- Contacts: existing contact endpoints now carry donor_contact and actor/owner context; group membership uses add/remove operations. Documents perform the presigned PUT after metadata creation. Email preference uses source OptIn operation.
- Staff recovery: POST login/username/forgot with organization_id and staff_account_id.

## Validation evidence

- Full regression command: node node_modules/@angular/cli/bin/ng.js test --watch=false. **43 test files / 206 tests passed**, audit/tests-pass6.log.
- Production command: node node_modules/@angular/cli/bin/ng.js build --configuration production. **PASSED (exit 0)**; audit/build-final.log. Existing initial-bundle warning and CommonJS optimization warnings remain; the production error budget was not raised.
- Event HTTP tests exercise create → API response → reload → edit → update → reload, admissions/pricing retention, invalid forms, request failures, filtering, ordering and deletion. Separate tests exercise ordinary Event creation and save-before-configure.
- CRM HTTP tests exercise contact/social handle save/reload/update, duplicates, canonical payloads, draft creation/editing, scheduling rejection, post status/analytics and callback normalization.
- These are mocked HTTP contract tests, not proof of persistence in the deployed dev backend. Social OAuth, actual posting, staff recovery delivery, microphone permission, presigned uploads and browser interaction/responsiveness have not been fully tested live.

## Three-pass record and gap inventory

Pass 1 inventoried source/target and migration snapshot differences, then ported the critical recent changes. Pass 2 re-compared source code and routes and exposed older gaps. Pass 3 inspected recent source commits and relevant dependencies, including recovery, pricing, profile, AI and sponsorship changes. **The three-pass completeness requirement is not yet satisfied**, because remaining gaps below are unresolved.

| Area | Classification / current disposition |
|---|---|
| CRM Social Media Support | WEB NEWER / PARTIAL PORT reconciled in code; automated tests pass; live verification pending |
| Create Event Sponsorship Packages | MISSING/PARTIAL PORT implemented; automated tests pass; live verification pending |
| Contact/document contracts | CONFLICT reconciled to source envelopes while preserving target pages; live uploads/groups pending |
| Pricing, recovery, microphone, AI required fields | WEB NEWER incorporated; further browser verification needed |
| Existing target SPA, account and individual improvements | WEB2.0 NEWER preserved; broad end-to-end parity not certified |
| Billing plan changes | MISSING/PARTIAL PORT: target reads/cancels subscription, but source billing plan-update workflow is not yet ported |
| Payment confirmation deep link | MISSING: source confirmpayment/:intentid/:intentsecretkey workflow needs Stripe action and give/confirm/payment integration |
| Signup onboarding | MISSING/PARTIAL PORT: email verification, EIN conflict recovery, Stripe onboarding/privacy/verification, nonprofit info and determination-letter paths need reconciliation |
| Public sponsor and white-label recurring/pledge signup | Unresolved route/workflow parity; do not treat generic fallback pages as equivalent |
| Legacy marketing/downloads and individual/campaign aliases | Route candidates identified; manual reconciliation still needed, including dynamic-route false positives |
| Remaining organization/individual modules | Existing pages are not sufficient evidence of COMPLETE; exhaustive UI/API parity remains outstanding |

The route analyzer found 239 source leaf routes and 205 explicit target routes. This is a candidate inventory, not a missing-feature count: generated routes and mapped aliases require manual resolution. In particular the three new sponsorship routes are generated and therefore remain false positives in the static candidate list.

## Remaining risks and deferred work

No remaining feature is intentionally waived. The gaps above remain required work. The user subsequently required LOCAL CHANGES ONLY, superseding the earlier dev selection. The dev sign-in request is withdrawn and the preview tab has been closed. Remote persistence and OAuth verification are documentation-only follow-ups; do not execute them under this task. No real social posts, bulk messages or staff recovery emails were sent during validation.

Additional known limitations: a contact saved before a membership failure requires reload before retry; a document metadata record can remain after an upload failure. These error messages are explicit, but recovery/idempotency deserves further verification. The unsubscribe page currently does not load the source organization's display name. Campaign closed-state download behavior still needs reconciliation. Production bundle warning and existing CommonJS warnings should be assessed independently from build success.

## Changed files in this migration

- src/app/features/event/sponsorship-package.model.ts
- src/app/features/event/event.service.ts
- src/app/features/event/sponsorship-packages.component.ts
- src/app/features/event/sponsorship-packages.component.html
- src/app/features/event/event-edit.page.ts
- src/app/features/event/sponsorship-packages.page.ts
- src/app/app.routes.ts
- src/app/features/crm/social-post.model.ts
- src/app/features/crm/crm-outreach.service.ts
- src/app/features/crm/crm-outreach.page.ts
- src/app/features/crm/crm-edit.page.ts
- src/app/features/event/event-management.page.ts
- src/app/app.html
- src/app/features/auth/account-recovery.page.ts
- src/app/data/pricing.model.ts
- src/app/features/event/event-datetime.ts
- src/app/features/event/sponsorship-packages.component.spec.ts
- src/app/features/crm/crm-social-regression.spec.ts
- src/app/features/event/event-create-regression.spec.ts
- src/app/features/crm/crm.service.ts
- src/app/features/crm/unsubscribe.page.ts
- src/app/features/operations/operations.page.spec.ts
- src/app/app.spec.ts
- src/app/data/pricing.model.spec.ts
- src/app/features/crm/crm-contact-regression.spec.ts
- src/app/shared/ui/speech-to-text.component.ts
- src/app/features/campaign/campaign-edit.page.ts
- src/app/features/ai-assistant/ai-assistant.page.ts
- src/app/features/staff-member/staff-member.service.ts
- src/app/features/staff-member/staff-member-management.page.ts
- src/app/shared/ui/confirm-action.ts
- src/app/shared/ui/syncfusion-controls.spec.ts
- src/app/features/resources/resource-editor.page.spec.ts
- src/app/features/ai-assistant/event-edits.spec.ts

Whitespace check: git diff --check still reports pre-existing trailing whitespace in home-page-configuration, operations, personalization and post-login-module. Migration-owned trailing whitespace was removed; unrelated files were preserved.

## Reproducible audit artifacts

Working audit folder: C:/Users/Joe/Documents/ChatGPT/Sync Web to Web2.0/audit. Contains source/target tracked inventories, recent commit history, normalized snapshot deltas, route candidate comparison, test and build logs. The baseline folder preserves the pre-existing target diff and untracked files. stage-manifest.json tracks hashes for reviewed files; deployment refuses unexpected concurrent file changes.

## Local-only constraint and requested review summary

All subsequent analysis, edits, builds and tests must stay local. No commits, pushes, PRs, deployments, remote infrastructure changes or remote data writes are authorized. Do not run combined build/deployment scripts. Leave changes in the local working tree.

1. **Local files modified:** The changed-file list above records 34 source/test files, plus this report. Audit scripts, logs, staging and backups are in the local task workspace. Existing target changes are preserved.
2. **Root causes:** Existing target pages did not include all later source functionality. Package CRUD/configuration was incomplete; CRM request/response contracts and contact/group persistence differed from source; newer source validation and recovery status handling were absent. The initial production bundle exceeded the existing error budget due to eager organization-header dependencies. These are distinct issues, not one proven backend defect.
3. **Organization/account mappings corrected:** Event saves distinguish acting session.accountId from owner_account_id and organization_id. CRM contact/group saves distinguish acting account from organization ownership. Social requests and callbacks use the authenticated session organization; callback state cannot select another organization. Sponsorship account_id intentionally carries the organization ID, matching that endpoint's source contract, while event_id/event_type identify the associated event. Document account/owner mapping retains the source organization-based contract. These are local payload mappings, not edits to remote identities or records. They do not prove server-side authorization.
4. **Modules audited:** Detailed recent-change review covered CRM/social/contacts/documents, Event/sponsorship, campaign speech input, staff recovery, authentication recovery, pricing, AI Event editing, routing and shared controls. Billing, onboarding, public/individual aliases and other modules have identified gaps; the full inventory above remains incomplete.
5. **Local builds/tests performed:** Direct Angular production build and local unit/HTTP-mock regression suite; source/target route and code comparison; local git whitespace/status checks. No deployment script is required for these checks.
6. **Results:** Production build passed, 3.07 MB initial bundle under the unchanged 3.10 MB error budget. 43 suites / 206 tests passed. Size/CommonJS warnings and unrelated pre-existing whitespace remain. No code changed in this constraint-update step, so the passing checks were not rerun.
7. **Cannot verify locally with current setup:** Actual backend persistence, tenant authorization, OAuth provider callbacks, social delivery, staff recovery delivery, presigned upload acceptance and external Stripe workflows. Full application feature parity also remains unfinished local work, independently of remote verification.
8. **Recommended later remote verification — NOT EXECUTED:** With separate authorization, use disposable test organizations A/B and an organization staff account; verify CRM contact/social draft save/reload/update and group changes; Event with and without packages, package CRUD/order/admissions; confirm A's session cannot read or mutate B's records; test source callback URLs and OAuth failures; verify upload and recovery delivery in controlled test destinations. Do not publish real social posts, send mail, modify cloud resources or run these remote checks as part of the current local-only task.
