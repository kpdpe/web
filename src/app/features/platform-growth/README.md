# Platform Account Growth → Marketing

The Marketing tile on the Platform Account Management Console now opens `/growth/marketing`. The landing page now uses the Operations-style Content sidebar with only Marketing Emails and Resource Center. It embeds the existing MarketingEmailsPage and ResourceEditorPage directly; selecting an entry switches the active screen in place. Marketing Emails is selected by default. Existing Operations routes are retained. It introduces no email delivery or resource publishing business logic.

## Files added

Under `src/app/features/platform-growth/`:

- `marketing.page.ts`, `marketing.page.html`, `marketing.page.css`: standalone landing page, external template/style, existing workspace header, Operations hero classes and breadcrumb markup, and shared GuideDialogComponent.
- `growth.routes.ts`: module-owned route for `marketing`.
- `platform-growth.guard.ts`: current-session server-verified Platform Account designation guard.
- `platform-growth.guard.spec.ts`: persona, direct route, disabled access, and stale-session authorization checks.
- `marketing.page.spec.ts`: existing destination links, breadcrumbs, Guide Me, and revocation checks.
- `README.md`: this implementation report.

## Files modified for this request

- `src/app/app.routes.ts`: lazy mount for `growth`.
- `src/app/app.ts`: exact `/growth/marketing` URL uses the existing workspace shell. No existing URL behavior changed.
- `src/app/app.spec.ts`: includes the new URL in workspace-shell coverage.
- `src/app/features/management/management-console.page.html`: Platform-only Marketing tile now links to the landing page; Platform Growth gets a breadcrumb anchor.
- `src/platform-ui.css`: the landing page reuses the shared responsive Operations sidebar/content layout and hero styling. Earlier two-card layout rules were removed.

## Routes, components, and services reused

| Entry | Existing route | Existing implementation |
| --- | --- | --- |
| Marketing Email | `/operations/marketing` | OperationsPage selects `platformMarketing`, then renders MarketingEmailsPage; MarketingEmailsService retains `/operations/marketing` options, preview, test, submit, and status APIs. |
| Resource Center | `/operations/resources` | OperationsPage selects `resourcePublishing`, then renders ResourceEditorPage; ResourcePublishingService, ResourceCenterService, attachments, models, validations and APIs are unchanged. |

The source Web `origin/develop` Operations template/router was inspected for hero, breadcrumb, and routing conventions. The current Web2.0 Marketing Email and Resource Center additions were retained as required by the migration architecture contract. No matching Marketing Emails or Resource Center implementation was found in the source Web snapshot. Existing working Web2.0 implementations were not rebuilt.

## Permissions and persona isolation

No new permission/module identifier or persistence model was added. AuthGuard requires login; PlatformGrowthGuard refreshes OperationsAccessService and checks its current-session `allowed && (can_delegate || is_platform_operator)` designation, matching the existing Platform dashboard. The page repeats that reactive visibility check so an account switch/revocation clears its entry points. A generic delegated Operations grant without Platform designation does not expose the new page. Explicit platform operators retain access.

Existing destination route guards and server authorization remain intact. No privileges were added to Marketing Email or Resource Center. Organization/nonprofit and Individual navigation and workflows were not changed. Ordinary nonprofit staff do not receive the new module. No shared navigation menu was modified.

## Content / CONTEXT

The current Operations section is labeled Content in code. Both entries remain there; the Marketing page reuses their existing components directly. No Content/CONTEXT refactoring or removal was necessary, and unrelated Operations functionality is unchanged.

## Validation and remaining gaps

- Full development build passed.
- Final affected-suite regression run: 118 tests passed across 13 files, covering landing-page rendering and links, Guide Me, workspace shell, Platform Growth authorization, Management Console, Operations, Marketing Email, Resource Center, and existing Operations authorization.
- The additional broad legacy migration-router audit reports two existing contract failures, including the Individual pledge route title (current HEAD uses Edit Pledge Donation while the frozen baseline expects Pledge Donation Setup). The affected Individual route, frozen fixture, and audit test are unchanged. New landing-page, guard, and workspace-shell checks pass.
- Component-file validation passed for 184 components; modified-file whitespace checks passed.
- Global UI validator retains two pre-existing unrelated sponsorship-column alignment errors (`included_admissions`, `display_order`).
- Browser verified signed-out direct navigation redirects to `/login?returnUrl=%2Fgrowth%2Fmarketing`.
- No signed-in Platform Account session was available in the connected browser. Authenticated desktop/tablet/mobile visual verification and live end-to-end editor navigation remain unverified. No emails were sent or resources published during verification.
- No backend or production deployment was required or performed for this frontend-only request.
