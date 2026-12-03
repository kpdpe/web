# Email builder dependency and compatibility notes

The composition workflow remains owned by operations/marketing-emails.page and MarketingEmailsService. Content selection uses ResourcePublishingService and MarketingContentUploadComponent. Sender/signature options still come from authorized CRM addresses. Audience selection, recipient snapshots, test-send, scheduling, revisions, and delivery are unchanged.

The existing CRM editor (crm-edit.page and the original Web origin/develop CRM template editor) uses Syncfusion RichTextEditor. The new composition component reuses that library and crm-template-body sanitation. MarketingLinkPreviewComponent and EmailPreviewPipe remain available to review and other workflows; composition has one editor and no separate preview.

The backend previously generated every message from legacy fields or a trusted saved/uploaded design. The necessary additive contract is optional selection.edited_html and options.editor_html_supported. Render additionally returns editor_html before applying the signature. Existing fields and records remain intact. A draft without edited_html still uses its original generation path. The frontend disables editing against an old backend to prevent silent loss. Deploy CRMAPIPlatformMarketing with its updated CRMService dependency before enabling editing on the deployed frontend.

MarketingEditedHtml sanitizes optional editor bodies with HtmlSanitizer, checks protected blocks, and rebuilds button destinations and signatures on the server. Required footer/unsubscribe/tracking elements from trusted templates are restored at composition. Existing ProcessEmail token resolution and delivery tags remain in the sending pipeline. No new unsubscribe service or unrelated email template is introduced.

The HTML body is limited to 48 KB within the existing 64 KB draft envelope; hosted images are appropriate. Unedited legacy templates keep their original trusted HTML. Editing uses a sanitized body; original template head content is retained when composing. Rich desktop/web HTML may need email-safe inline styling.

Visual checks and live DEV delivery are separate from isolated automated tests. Never send real outreach as part of automated verification.

## Changed files

Web2.0:
- `src/app/features/operations/marketing-emails.page.ts` and `.html`: two-section composition, unified HTML state, save/reopen synchronization, preserved legacy styles, source flushing, and unsaved-change protection.
- `src/app/features/operations/marketing-emails.service.ts`: optional edited HTML and backend capability/render response fields.
- `src/app/features/operations/marketing-email-editor.component.ts`, `.html`, `.css`: existing Syncfusion editor integration, formatting/personalization toolbar, managed elements and source validation. Styling is shared globally.
- `src/app/features/operations/marketing-email-document.ts`: starter mapping, sanitization, managed metadata updates and legacy article synchronization.
- `src/app/features/operations/marketing-email-document.spec.ts`, `marketing-emails.page.spec.ts`, `operations.page.spec.ts`: editor round-trip, legacy behavior and test module compatibility coverage.
- `src/app/features/operations/operations.page.ts`, `operations.routes.ts`: reuse the existing confirmation helper to protect unsaved email changes on navigation.
- `src/platform-ui.css`, `src/styles.css`: responsive layout and the installed Syncfusion rich-text theme.
- This document records architecture, compatibility and verification.

PlatformCRMAPI:
- `CRMAPIService/MarketingEditedHtml.cs`: server sanitization and reconstruction of protected content from authorized selections and trusted templates.
- `CRMAPIService/MarketingEmailComposer.cs`: optional HTML validation and stable legacy article identifiers.
- `CRMAPIService/PlatformMarketingService.cs`: additive model/capability and edited-body composition before the existing delivery snapshot.
- `CRMAPIService/PlatformMarketingDrafts.cs`: sanitized draft persistence and editor render response.
- `CRMAPIService/CRMService.csproj`: HtmlSanitizer 9.2.1039 dependency.
- `tests/MarketingComposerChecks/ComposerChecks.cs`: sanitization, managed blocks, footer and persistence checks.

Existing backend changes in Function.cs and PlatformMarketingPolicy.cs were left intact; this task also preserved pre-existing edits in the touched backend files.

## Verification — October 22, 2026

- `node node_modules/@angular/cli/bin/ng.js build --configuration development`: passed.
- `node node_modules/vitest/vitest.mjs run --config vitest.account-support.config.mjs src/app/features/operations/marketing-email-document.spec.ts src/app/features/operations/marketing-emails.page.spec.ts src/app/features/operations/marketing-emails.service.spec.ts src/app/features/operations/operations.page.spec.ts src/app/features/crm/crm-template-editor.spec.ts`: 76 passed.
- `dotnet run --project tests/MarketingComposerChecks/ComposerChecks.csproj --no-restore`: 88 passed. Existing CrmApiClient CS0109 warning remains.
- `node tools/check-platform-ui.cjs`, `node tools/check-component-files.cjs`, `node tools/check-control-flow.cjs`: passed.
- Isolated Edge browser test against localhost: create, select content, edit headline, change CTA, save, return, reopen, edit source and save while source view is open; exactly two composition sections, no composition preview iframe; 1440px desktop, 820px tablet and 390px mobile layouts. No page errors or horizontal overflow in the final run. APIs and authentication were mocked only in that separate test browser context; the user's localhost configuration remains real DEV.
- No deployment, real email delivery, inbox/client rendering, or live backend draft writes were performed. Stage/production builds and the entire unrelated application test suite were not run.

## Limits

Deploy the updated marketing API before the frontend is used for live HTML editing. The capability guard disables editing against an old API instead of silently discarding edits. Unedited legacy designs retain their trusted generation path. Once explicitly edited, HTML is sanitized; scripts, unsafe URLs, and unsupported active markup are removed. Use hosted images within the existing draft-size limit. Selecting a different complete legacy design intentionally replaces that design, while ordinary metadata updates preserve edited content.

## Updated two-card design and official branding

The configuration section now contains equal Email content and Call to action cards; the full-width Syncfusion editor below uses a centered 708px maximum canvas. Destination buttons sit side by side on desktop, while cards and actions stack on small screens. Font family and size controls use the existing toolbar overflow. No separate composition preview is introduced.

Additional modified file: `src/app/core/config/branding.ts` records the approved public email logo URL. The existing document, editor, page, service, shared CSS, backend composer and tests listed above implement the corresponding branding and layout changes.

Exact delivered logo asset: `https://gany-content-145505076425.s3.amazonaws.com/00000000-0000-0000-0000-000000000000/logo/image/logo.png`.

The source of truth is `E:/GiveAnywhere/Platform/PlatformLibrary/DataModel/Settings/AppConfigSettings.cs`, `MASTER_BANNER_LOGO_URL`. The backend directly uses this existing constant; the frontend branding constant matches it. Both editor and composed HTML reference the absolute HTTPS image with alt text GiveAnywhere, width 200, max-width 100%, and automatic height. No image upload or new logo asset was created.

The editor makes the branding region read-only. Source validation rejects removal, and server composition reconstructs the official image instead of trusting submitted branding markup. Legacy text-logo headings migrate without losing body content; old edited bodies missing the region receive it once. Backend tests cover duplicate prevention and replacement of spoofed branding. Existing required footer, unsubscribe and tracking handling remains in place.

The additive API now reports `editor_version: 2`; editing requires both this version and `editor_html_supported`. Deploy the updated marketing API before using the redesigned editor with real drafts. Older APIs remain guarded against silently discarding edited content.

Final isolated Edge run verified the official public image loaded, two configuration cards, editing, CTA updates, saving/reopening, source editing via toolbar overflow, and desktop/tablet/mobile layouts without page errors or horizontal overflow. Final HTML assembly tests verify the same official URL and sizing. No actual email was sent; Outlook, Gmail and Apple Mail inbox rendering remains unverified. Images can be blocked by recipient settings.
