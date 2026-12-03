# Platform icon consistency audit — local changes

## Status and scope
Local implementation and static platform audit completed; full authenticated page-by-page visual and interaction verification remains pending DEV sign-in. No deployment, commit, push, backend, API, authentication, authorization, or route changes were made for this task. LOCAL means the frontend at localhost:4200 uses the existing DEV API. The separate icon catalog has no API calls or simulated authentication.

Web was read-only; HEAD and origin/develop both remain 048167e21ca7974ac6eee7fdea175782ec2ac93d, with a clean working tree. Existing Web2.0 work was preserved.

## Inventory
Scanned 167 application TS/HTML/CSS files. The line-level inventory contains 1013 icon-bearing records, source menu mappings, and identical-asset groups. This is a static inventory, not proof every runtime state has been rendered.

Feature directories covered: about, ai-assistant, auction, auth, campaign, class, community, contact, crm, email-redirect, event, home, home-page-configuration, individual, legal, management, my-account, operations, partners, personalization, platform, post-login-module, pricing, raffle, reporting, resources, spotlight, staff-member, store. Individual includes Find & Give, recurring/pledge donations, tracking, wallet, sponsorship, referrals and rewards; Class includes transportation/providers/pickups; CRM includes contacts, email/social/SMS; shared layout and UI are included. Source-driven dynamic/user-uploaded images are retained.

Vocabulary includes business/navigation concepts (campaign, events, ticket types/orders, sponsorship packages, stores/items, promo codes, raffles/prizes/drawing/winners, classes/enrollment, transport, contacts/groups/notes/pledges/documents, email/templates/social/SMS, subscriptions/payments/referrals, community/members/media, branding/content/notifications, reporting/operations/transactions/disputes), action glyphs (edit/delete/open/copy/download/search/refresh/send/sidebar controls), and framework/status/illustration icons. Distinct business meanings were not collapsed.

## Root cause and corrections
Pages independently selected generic management-console images, CSS-drawn shapes, Unicode characters and alternative glyphs during the migration.

- Added source-backed PLATFORM_ICONS with 78 named menu mappings; menu arrays reuse it. Static templates use the same canonical asset URLs.
- Restored source menu assets across Campaign, Event/Sponsorship, Store, Raffle, Auction, Classes, CRM, Community, Personalization, My Account, Reporting, Operations and fallback module navigation.
- Replaced CSS-drawn edit/delete icons and alternate pencil/trash variants with Web's bi-pencil-square / bi-trash2. Source bulk-delete filled variants remain contextual.
- Corrected Resource Center's misleading checkmark Edit glyph and custom trash SVG. Preserved Promote as a distinct action.
- Replaced missing bi-copy with source bi-files.
- Replaced social platform initials and Unicode social/SMS placeholders with source images and Bootstrap glyphs; CRM Syncfusion tabs use source envelope-fill/share-fill/chat-dots-fill.
- Restored reporting donation card glyphs, campaign menu image, AI microphone/sidebar/send glyphs, class attendee pencil, and action images for auction items/raffle prizes.
- Removed ASCII pager overrides so installed Syncfusion theme icons render normally. No control configuration or pagination behavior changed.
- Menu icons keep aspect ratio and a consistent leading edge; long labels wrap. Corrected icon-only click anchors use existing Syncfusion buttons for native keyboard activation. Existing click expressions, router targets, disabled conditions, and business handlers remain in place.

## Source evidence
- src/app/shared/sub-menu/sub-menu.component.html: semantic menu image/label pairs.
- src/app/pages/components/operations/operations.component.html: operational, financial, individual and CRM navigation.
- src/app/pages/components/account/socialplatforms/socialplatforms.component.html and .ts: social/SMS/channel/brand glyphs.
- src/app/shared/crm-channel-tabs/crm-channel-tabs.component.html: filled email/social/SMS glyphs.
- src/app/pages/components/reports/newui-reports/newui-reports.component.html: donation-card glyphs.
- src/app/pages/components/campaign/newui-campaignlist/newui-campaignlist.component.html and newui-campaign/newui-campaign.component.html: edit/delete/copy.
- src/app/pages/components/ai-assistant/ai-assistant.component.html: microphone, sidebar, send.
- src/app/pages/components/class/class-enrollment/class-enrollment.component.html: attendee action.

## Changed files
- src/app/features/ai-assistant/ai-assistant.page.ts
- src/app/features/auction/auction-edit.page.ts
- src/app/features/auction/auction-item-edit.page.ts
- src/app/features/auction/auction-management.page.ts
- src/app/features/campaign/campaign-edit.page.ts
- src/app/features/campaign/campaign-list.page.ts
- src/app/features/class/class-edit.page.ts
- src/app/features/class/class-management.page.ts
- src/app/features/community/community.page.ts
- src/app/features/crm/crm-contact-activity.page.ts
- src/app/features/crm/crm-edit.page.ts
- src/app/features/crm/crm-management.page.ts
- src/app/features/event/event-auxiliary-edit.page.ts
- src/app/features/event/event-edit.page.ts
- src/app/features/event/event-management.page.ts
- src/app/features/event/event-order-navigation.component.ts
- src/app/features/event/event-promo-code-edit.page.ts
- src/app/features/event/event-ticket-type-edit.page.ts
- src/app/features/event/sponsorship-packages.page.ts
- src/app/features/home-page-configuration/home-page-configuration.page.ts
- src/app/features/my-account/my-account.page.ts
- src/app/features/operations/operations.page.ts
- src/app/features/personalization/personalization.page.ts
- src/app/features/post-login-module/post-login-module.page.ts
- src/app/features/raffle/raffle-edit.page.ts
- src/app/features/raffle/raffle-management.page.ts
- src/app/features/raffle/raffle-prize-edit.page.ts
- src/app/features/raffle/raffle-promo-code-edit.page.ts
- src/app/features/raffle/raffle-winner-detail.page.ts
- src/app/features/reporting/reporting.page.ts
- src/app/features/store/store-attribute-edit.page.ts
- src/app/features/store/store-edit.page.ts
- src/app/features/store/store-item-edit.page.ts
- src/app/features/store/store-management.page.ts
- src/app/features/crm/crm-outreach.page.ts
- src\app\features\community\community.page.ts
- src/styles.css
- src/app/features/resources/resource-editor.page.ts
- src/app/features/ai-assistant/campaign-published.component.html
- src/app/shared/ui/platform-icons.ts
- tools/audit-icons.mjs, tools/validate-icons.mjs, tools/icon-gallery.mjs, tools/serve-icon-gallery.mjs
- docs/icon-audit/* and this report

## Assets ported (45)
All copied from matching Web src paths into Web2.0 public. SHA-256 validation confirms every new asset matches its source.
- public/assets/images/new-ui-image/general-information.png
- public/assets/images/new-ui-image/items.png
- public/assets/images/new-ui-image/winners.png
- public/assets/images/new-ui-image/downloads-buttons.png
- public/assets/images/new-ui-image/event-sideimage.png
- public/assets/images/new-ui-image/web-intake.png
- public/assets/images/new-ui-image/add-outsider-contributor.png
- public/assets/images/new-ui-image/services-slider/services-inner-images/team-funding.png
- public/assets/images/new-ui-image/campaign.png
- public/assets/images/new-ui-image/videos-media.png
- public/assets/images/new-ui-image/images.png
- public/assets/images/new-ui-image/pledges.png
- public/assets/images/new-ui-image/ticket-attr-image.png
- public/assets/images/new-ui-image/price-cat-image.png
- public/assets/images/new-ui-image/sponsorship.png
- public/assets/images/new-ui-image/ticket-types.png
- public/assets/images/new-ui-image/icons-crm-op/channel-activity.png
- public/assets/images/new-ui-image/profile-editing.png
- public/assets/images/new-ui-image/subscribe-sidebar-image.png
- public/assets/images/new-ui-image/payments-activity.png
- public/assets/images/new-ui-image/referral-program.png
- public/assets/images/new-ui-image/showmsg.png
- public/assets/images/new-ui-image/lock.png
- public/assets/images/new-ui-image/icons-crm-op/revenue-impact.png
- public/assets/images/new-ui-image/icons-crm-op/donor-activity.png
- public/assets/images/new-ui-image/icons-crm-op/segmentation.png
- public/assets/images/new-ui-image/icons-crm-op/disputes.png
- public/assets/images/new-ui-image/icons-crm-op/transactions.png
- public/assets/images/new-ui-image/icons-crm-op/email-review.png
- public/assets/images/new-ui-image/icons-crm-op/engagement.png
- public/assets/images/new-ui-image/icons-crm-op/manage-refferal.png
- public/assets/images/new-ui-image/icons-crm-op/spotlights.png
- public/assets/images/new-ui-image/services-slider/services-inner-images/wallet.png
- public/assets/images/new-ui-image/default-page-theme.png
- public/assets/images/new-ui-image/custom-hosted-pages.png
- public/assets/images/new-ui-image/content-blocks.png
- public/assets/images/new-ui-image/notification.png
- public/assets/images/new-ui-image/trophy.png
- public/assets/images/new-ui-image/drawing.png
- public/assets/images/new-ui-image/services-slider/auction.webp
- public/assets/images/new-ui-image/tranf-service-2.png
- public/assets/images/new-ui-image/features/inner-sder/sideImg-raffle.png
- public/assets/images/new-ui-image/connect-account-1.png
- public/assets/images/new-ui-image/new-post.png
- public/assets/images/new-ui-image/letters.png

## Duplication and exceptions
Removed duplicate CSS edit/delete/pager drawings, CRM channel SVG masks, AI microphone/sidebar/send SVGs, resource edit/delete SVGs, and reused canonical menu mappings. Existing physical asset copies were not deleted: some are still referenced by headers, dynamic path roots or content, and deleting them would add unnecessary risk. Identical groups are in inventory.json.

Web itself uses contextual differences: bitmap business icons in menus versus compact Bootstrap glyphs in content; filled bulk-delete versus outline row-delete; order versus ticket-type versus sponsorship imagery. These are preserved. The installed Material Syncfusion theme is retained rather than switching the whole SPA to Web's Fabric theme. Text-only buttons remain text-only where established; icon cleanup does not add an icon indiscriminately.

Existing inline SVGs remain in organization/individual activity summaries, account header, resource attachment and Promote controls. Their exact replacement was not established from the supplied source; replacing them arbitrarily would violate the source-of-truth constraint. Exact legacy Font Awesome sponsorship availability glyphs remain unavailable in the supplied assets; availability remains explicit text. These are outstanding parity exceptions, not a claim of complete graphical parity.

## Validation
- Angular production build passed; existing bundle/style/CommonJS warnings remain (3.07 MB initial; under 3.1 MB error budget). Budgets were not loosened.
- Local full regression suite: 47 files / 235 tests passed, including the final accessibility refinement (tests.log).
- Static asset validation: zero missing literal local image paths; zero missing referenced Bootstrap glyphs; 45/45 source asset hashes match. Dynamic remote content images cannot be validated without data.
- git diff --check passed (only Git line-ending warnings).
- Browser catalog: desktop 1440x1000, tablet 768x1024, mobile 390x844; glyph font resolved, zero broken images, no document overflow. After wrapping correction, tablet/mobile had zero clipped labels. Catalog is an asset/shared-style check, not a substitute for actual authenticated screens.
- Accessible labels preserved; new decorative icons are aria-hidden and images have empty alt. Icon-only click anchors corrected to keyboard-capable buttons. Native Syncfusion control handlers retained.
- No remote write actions were clicked. Authenticated menus/grids/dialog states, focus/hover on every actual page, remote image URLs and all real workflow actions still require review after DEV sign-in. No claim of full platform runtime verification.

## Reproduce locally
Run node tools/audit-icons.mjs, node tools/validate-icons.mjs, and the ordinary Angular build/test commands. Icon catalog: node tools/icon-gallery.mjs after building, then node tools/serve-icon-gallery.mjs; open http://127.0.0.1:4334/docs/icon-audit/gallery.html. This catalog reads local files only. Use localhost:4200 for the actual DEV-connected application.

## Separate unresolved task
The earlier DEV campaigns 504 remains unresolved; it was not changed or hidden by icon work. The read-only CloudWatch request was blocked by automatic approval review pending explicit permission. This icon task does not authorize deployment or backend changes.
