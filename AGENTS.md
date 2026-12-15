# Web2.0 UI rules

- Use the shared light purple background (#F0E9FB) for content section headers, including sidebar group headings. Keep active navigation states distinct.

## Approved shared UI batch — 27 September 2026

- Shared rendering lives in `src/platform-ui.css`, loaded after legacy styles. Do not create page-local variants for tabs, toolbars or grids.
- Group sidebar tabs into labeled lavender section cards. Horizontal tabs use icons with visible text and a white selected tab with a purple top edge; preserve keyboard operation and disabled states.
- Search/action rows use a white, light-gray outlined search control, a leading magnifier, clear/reset behavior, and an adjacent purple button. Both are 44px high, 6px radius, with a 12px gap. Stack at full width on mobile.
- Grid text and dates align left; numeric amounts/counts align right; compact actions and checkboxes center. Header alignment matches cells. Preserve horizontal scrolling inside the grid, all exports, filters and pagination.
- Date grids use an explicitly selected relevant date descending by default. Sort timestamps, not lexical display strings; missing/invalid dates last, stable ties, before pagination. Preserve subsequent user sorting. Use `compareGridDates` with local Syncfusion date columns; remote paging requires backend sorting, not a client-side current-page workaround.
- Reuse the established green `bi-pencil-square` Edit icon and red `bi-trash2` Delete icon, retaining accessible names, permissions, confirmations and action semantics.
- Workspace Reporting and Community pages include the shared account navigation. Preserve public invitation/acceptance shells. Banner illustrations are module-specific assets from Web `origin/develop`; do not replace them with a generic icon or duplicate them through CSS pseudo-elements.
- Run `node tools/check-platform-ui.cjs` and `node tools/check-component-files.cjs` alongside relevant behavioral tests. Static checks do not certify visual parity; record desktop/mobile evidence and any remaining limitations.

## Consistent page rendering through global CSS — mandatory

- Edit controls must never show nested/double boxes. Remove decorative borders on Angular control hosts and duplicate borders on inner Syncfusion inputs; retain one control frame and the existing focus/error indicators. Apply this globally to single-line and multiline editors without removing borders from independent controls, toolbars, or dropdown popups.

- Application workspace pages use the global `.platform-page` shell and `--platform-page-background` (#f5f7fb). Use `.platform-panel` / `--platform-panel-background` (white) for content surfaces. Preserve intentional source hero images, brand bands and public marketing designs; do not use page-specific neutral background colors.
- Single-line and multiline edit controls use one thin, solid light-gray outer border: 1px solid #d9dfe9, 4px radius. No dark resting border, double box or decorative shadow. Use global CSS and frame only the Syncfusion control wrapper; inner inputs and Angular hosts must not add another box. Preserve existing focus, validation, disabled/read-only behavior and page-background rules.

- Use global CSS for page rendering. `src/styles.css` and shared CSS files loaded globally are the source of truth for layout, typography, colors, spacing, page headers, panels, forms, buttons, tables, responsive rules, and interaction states.
- Reuse existing global classes and design tokens before adding styles. Do not duplicate shared styles in component CSS or introduce page-specific visual variants for the same UI responsibility. Keep the Web repository's design and style authoritative, subject to the user's explicit UI rules.
- Scope genuinely page-specific rendering rules under a descriptive page class in global CSS so they do not leak into unrelated pages. Keep common Syncfusion styling global and consistent, including four-sided edit-control borders, focus/error/disabled states, and usable grid scrollbars.
- Preserve separate `.ts`, `.html`, and `.css` files for every Angular component, with `templateUrl` and singular `styleUrl`. Component CSS files may remain empty when global CSS supplies the styling. Do not use inline templates or inline styles to bypass this rule.
- When consolidating existing styles, preserve behavior and verify affected pages on desktop and mobile, including meaningful states. Do not claim all existing pages comply until audited; this rule does not itself establish repository-wide visual parity.

- The latest light-gray single-frame rule supersedes earlier conflicting edit-border rules. Preserve textarea resizing and meaningful focus/error indicators; do not interpret the resting light-gray style as permission to hide validation or keyboard focus.

- Use Syncfusion controls consistently for interactive application UI: grids, tabs, text inputs, dropdowns, multi-selects, switches, checkboxes, date/time pickers, uploaders, and buttons where an applicable Syncfusion control exists.
- Reuse the project's installed Syncfusion Angular components and theme. Do not substitute native form controls or introduce a competing control library for these functions.
- Use the original `web` repository as the source of truth for design, styling, icons, and layout. Its local checkout is `E:/GiveAnywhere/WebApps/GoGiveAnywhere.Web`; the application reference is `origin/develop`. Read that reference without changing its checkout. A reference snapshot also exists under `migration/web-origin-develop`.
- Reuse shared Web2.0 components rather than copying headers or inventing replacement icons. Preserve accessibility, validation, permissions, and responsive behavior.
- This is a port of the Web repo. Web is the source of truth for functionality and available UI elements, not only appearance. Preserve all actions, fields, controls, validation, and workflows in the area being ported. Do not omit or simplify them unless the user explicitly requests it. Compare the source implementation before making changes; report any remaining gaps rather than claiming full parity.
- Apply these rules to new UI and UI being modified. Do not claim repository-wide compliance without an audit.

- Tables and grids whose columns exceed the available width must display a usable horizontal scrollbar. Never clip off data or action icons without horizontal scrolling. Keep the scrollbar reachable, preserve header/body alignment, and avoid outer overflow or height rules that hide it. Verify this at narrow viewport widths as well as desktop.

- Apply the global platform table style to every Syncfusion ejs-grid. New grids must inherit the shared header, typography, row, and pager conventions; do not use a separate default-looking table. Preserve internal horizontal scrolling and accessible controls.

## Migration architecture contract

- This is a Web migration, not a greenfield rewrite. Follow docs/migration-contract/architecture-review.md and the structural/router maps.
- Before modifying a workflow, trace its complete Web page/template, router, navigation callers, services, models, API requests/responses, guards, tenant context, validation, loading/error states and deep links.
- Preserve module names and ownership, domain terminology, module-owned routers, public URLs and parameter spellings. Use module-local standalone route arrays for the current SPA; do not centralize domain routes again.
- Preserve existing working Web2.0 implementations. Document required/justified/optional/unnecessary structural drift before correcting it; choose the smallest safe correction.
- Search both repositories before introducing helpers or services. Do not add architectural layers, state frameworks, duplicate wrappers or parallel service patterns.
- Cover organization, individual and staff workflows. A rendered page, matching URL, build or mocked test is not proof of complete migration parity.

## Human-readable code — mandatory

- When porting from Web to Web2.0 or generating any new code, always make it human-friendly and readable. Optimize for the existing development team's ability to understand and safely maintain it.
- Use descriptive names, conventional formatting, and straightforward control flow. Avoid compressed one-line implementations, cryptic abbreviations, clever shortcuts, and unnecessary abstractions.
- Keep functions and components focused, and make validation, business rules, API interactions, and error handling easy to follow. Use comments to explain non-obvious intent or necessary differences from Web.
- Preserve recognizable Web terminology and ownership. Prefer clarity over fewer lines; readability changes must preserve functionality and API contracts.

## Localhost backend preference

- User requires localhost to use the DEV backend and real DEV authentication by default. Use the Angular development configuration, whose API base is https://api.gogiveanywhere.com/dev.
- Do not start the synthetic video-local configuration or fixture proxy for the user's localhost session unless explicitly requested. Keep automated mocked tests isolated.
- Current local URL is http://127.0.0.1:4317. Start with `node node_modules/@angular/cli/bin/ng.js serve --configuration development --host 127.0.0.1 --port 4317` without the synthetic proxy.
- Local UI writes affect DEV records. This preference does not authorize production access, payments, outreach or deployments. Never store login credentials in source/configuration files.

## Organization date and time rule

- Across every channel, interpret, display, and schedule dates/times using the organization's configured time zone. Never substitute browser, server, staff-member, or device time zones. Store instants in UTC and preserve the organization zone for recurring wall-clock schedules. Missing organization time zone must be surfaced before scheduling; do not silently guess.

## Image delete placement — mandatory

- Every image control with a delete/remove action must use a red `bi-trash2` icon button in the upper-right corner of the image preview. Use the shared `platform-image-delete` class and a positioned `platform-image-control` wrapper when needed; styling belongs in `src/platform-ui.css`.
- Do not use a full-width delete bar, an X, or a separate text-only Remove button for an image delete action. Preserve accessible labels, keyboard focus, disabled states, confirmations, permissions, and existing deletion semantics. Stop event propagation so deleting does not open the image picker. Do not nest a delete button inside an upload button.
- Apply this rule to new and modified image controls throughout the platform. A reset/revert action that restores a saved image is not a delete action and must retain its distinct meaning.

## GO BACK buttons — mandatory

- All GO BACK buttons and links use the shared `ga-back-button` class, GiveAnywhere purple (`#542488`) background, and white text, including visited/focus states. Keep visible keyboard focus and existing navigation behavior.
- When a banner appears above the back action, leave at least 24px of visible space between the banner and button. Use shared rules in `src/platform-ui.css`; do not place GO BACK flush against or overlapping the banner.

## Dropdown readability and reachability — mandatory

- Apply dropdown presentation through shared global CSS across platform pages, including grid page-size menus, single-select, multi-select, searchable lists, and hierarchical selectors.
- Every available option must be reachable. Show short lists in full when space permits; constrain long lists to the viewport and provide a visible, usable scrollbar, retaining keyboard navigation and any existing search/filter controls. Never remove options to make a list fit.
- Option labels must remain legible: sufficient width, padding, contrast, and row height; no clipped digits or text caused by theme indentation. Wrap long labels where supported. Hierarchical or virtualized lists that require fixed rows must offer sufficient width or horizontal scrolling to read the full label.
- Keep menus inside the viewport and preserve disabled states, selection, focus, filtering, and form behavior. Verify small pager menus and long lists on desktop and narrow mobile viewports, including reaching and selecting the last option.

## Information-group typography — mandatory

- Media & Visibility and channel Details groups use upright (non-italic) section headings and form labels across all platform pages, including Campaign, Event, Class, Raffle, Auction, Store, and Home Page settings.
- Apply this through the shared `.platform-information-section` rules in global CSS. New information groups must reuse that shared class; do not restore page-specific italic UI labels.

## Post-login section label typography

- All post-login section labels use the shared 16px upright label style in src/platform-ui.css under #main-content.platform-page. Reuse --platform-section-label-size instead of page-specific smaller label fonts.
- Section helper text uses the shared 14px note size. Preserve wrapping and responsive layouts; do not apply these rules to public marketing pages or override icon fonts.

## Shared post-login section framing

- Use the global unframed panel treatment and purple section title bars matching Record Offline Donations. Avoid nested decorative white outer cards; preserve white controls, grid surfaces, preview content, and meaningful form grouping. Reuse tab-section-heading or platform-section-title-bar instead of page-specific title styles.

## UI and code logic reuse — mandatory

- Always check the nonprofit version and existing shared implementations for every feature or fix. Reuse and share UI and logic wherever possible, even when the request does not explicitly mention reuse. Preserve permissions and account boundaries.

- Every request to "refactor for reuse" applies to both UI and implementation logic. Moving duplicated markup into a shared component alone does not complete a reuse refactor.
- When duplicates are identified, extract repeated UI into shared components and repeated logic into the existing shared library structure: shared functions, utilities, form helpers, or services as appropriate. Update every affected caller to use the shared implementation and remove the superseded copies.
- Reuse includes business rules, validation, data transformations, request/response handling, and common workflow behavior. Preserve module-specific differences through explicit inputs or configuration without copying the common implementation or weakening account, tenant, permission, or API boundaries.
- Search existing shared implementations and Web origin/develop before extracting logic. Extend the established shared library rather than introducing a parallel library, unnecessary package, or wrapper that leaves the duplicated logic in place. Web remains the source of truth for behavior.
- Verify both UI and logic reuse during review. Check affected callers and behavioral tests, and report any intentionally retained differences; a template-only duplicate scan is not sufficient to establish code-logic reuse.

- Do not duplicate copies of code. Always reuse or share existing components, functions, response normalization, and common behavior when possible. Keep module-specific API contracts, account context, permissions, and validation at their owning boundary.

- Do not duplicate components or reusable UI inside page templates. Extract repeated page sections into a shared component and use it from every relevant page.
- Search existing shared components and the Web origin/develop implementation before adding UI. Web remains the source of truth when behavior or ownership is unclear.
- Promo-code editors and lists are shared across Event, Class, Raffle, and Store. Campaign and Home Page intake settings use the shared intake editor and form helpers. Extend those implementations instead of creating module copies.
- Keep module-specific service contracts, tenant context, permissions, navigation and defaults at their owning boundary. Reuse does not authorize dropping fields or workflows.
- Keep shared rendering in global CSS; preserve separate component TS, HTML and CSS files. Recheck embedded-page duplication after adding or moving UI.

## Angular control flow — mandatory

- Use Angular built-in @if and @for blocks across platform pages and shared components. Do not reintroduce deprecated NgIf, NgFor, or their structural directive syntax/imports.
- Preserve conditional branches, template aliases, loop tracking and Syncfusion template slot names during conversion.
- Run node tools/check-control-flow.cjs with the component and platform UI checks.

## Control value readability — mandatory

- Every displayed control must show its item information clearly and legibly across Individual, Staff, Organization, and Platform Operations accounts.
- Size controls for their actual content, including currency symbols, separators, decimals, dates, and selected option labels. Reserve space for arrows, steppers, clear buttons, and other embedded actions so they do not squeeze or overlap the value.
- Do not clip or ellipsize essential values such as amounts and dates. Use responsive widths, wrapping where supported, or an appropriate expanded view for long content; do not shrink text to an unreadable size or rely solely on hover tooltips.
- Apply corrections through shared components and global CSS. Verify representative long values on desktop and narrow mobile layouts while preserving keyboard access, editing, validation, and control behavior.
## Channel download availability — mandatory

- All channel Downloads pages must use the shared channel-download notice. Explain that saved materials remain downloadable before opening and after closing, while donations, purchases, registrations, ticket sales, or bids require the channel to be open.
- Apply the notice to every download link on the page, including QR codes, posters, buttons, and iframe blocks. Do not disable existing downloads solely because a channel is closed or not yet open.
- Preserve missing-record/file, permissions, loading and error safeguards. Use channel-specific transaction wording and saved status where available; never infer that an unknown status is open.

## Single download action — mandatory

- Show one Download action per file or artifact across all download pages. Never add a second Open Download File or fallback-link button.
- Direct-download recovery must run from the original action through the shared asset-download helper. An informational note may explain browser saving; it must not introduce another action.
- Preserve URL validation, tenant/context cancellation, file types, and HTML copy/preview behavior.

## AI Assistant journey editing � mandatory

- Across all channels, Edit in recommendations, draft review, outreach recommendations, and outreach drafts opens a Syncfusion modal popup with bordered controls. Do not render inline edit forms.
- Stage edits separately: Update validates and applies changes; Cancel, close, and Escape discard unsaved changes. Preserve existing permission, loading, completed-state and submission safeguards.

## Toggle switch colors - mandatory

- Every toggle switch in its checked/on state must use GiveAnywhere green, with a white handle. This applies across all channels, pages, and modal popups, including overlays mounted outside page containers.
- Maintain this rule once in src/platform-ui.css. Cover Syncfusion's active inner track and nested .e-switch-on element; do not rely only on the wrapper background or introduce page-specific copies.
- Keep off states neutral and preserve disabled styling, focus indicators, keyboard operation, and accessible checked-state semantics.


## Asynchronous channel images - mandatory

- Across AI Guided create pages and AI Assistant journeys, pending recommendation images must never block Publish or progression after confirmed creation. Show the default channel image while artwork generates, then attach/display the generated image when available.
- Preserve user-uploaded/replaced artwork. Keep publication availability and image completion independent; background attachment must not change channel visibility or recreate a channel.


## Requested image publication rule - supersedes asynchronous publication rule above

- Intermediate AI Guided and Assistant steps must advance as soon as their content is ready. Only Publish waits when a channel image was requested and is still generating/loading. Image generation errors or timeouts use the default channel image and allow Publish. No requested image means no image-related Publish block. Preserve user-uploaded artwork and existing Save/Undo behavior.

## Post-login Information surface alignment — mandatory

- Across all post-login pages, the content surface beneath a purple Information or equivalent section title bar must use a white background and align exactly with the title bar's left and right edges. Keep content padding inside that shared surface, with responsive widths and border-box sizing.
- Implement this consistently through shared components and global rules in src/platform-ui.css. Reuse --platform-panel-background; do not add page-local background or alignment copies.
- Latest user rule: Information tabs, including Details and Media & Visibility cards, use one continuous white section body below the purple bar, including spaces between setup, cards and save actions. Keep the title full-width and padding inside the body; this supersedes the earlier transparent card-container exception.
- Guided Information content uses one full-width white surface beneath its title bar. In Expert Mode, hidden AI content must not reserve empty height; the manual editor must follow the mode toggle without a large gap.
- Preserve the platform page background, individual card borders, control frames, focus/validation indicators, loading/error states, keyboard operation, and mobile layout. Apply the rule to new and modified post-login UI; do not claim existing-page compliance without checking the affected pages.

## Tab-to-content separation — mandatory

- Leave a visible gap between sidebar tabs and the purple title/content area. The shared spacing is 10px across all post-login pages, using --platform-tab-content-gap.
- Maintain the gap once in src/platform-ui.css. Remove legacy sidebar margins and content offsets that add to the gap. Preserve white content/title alignment, responsive stacking, grid scrolling, and existing tab behavior. Horizontal tabs use the same 10px separation above their content.

## Post-login content spacing — mandatory

- Use shared spacing tokens in `src/platform-ui.css`: 16px section-body padding, 16px between form fields, and 6px between labels and controls. Keep purple title bars full-width and the sidebar-to-content gap at 10px. Separate information cards use the same 16px internal padding. Avoid adding a second padded wrapper around an already padded section; preserve grid scrolling and public page styles.
- Downloads tabs must have exactly one purple title bar. Add one only when the owning page does not already provide it; disable the shared Downloads component heading when the parent supplies the band. Reuse the component's `showHeading` input rather than hiding duplicate headings with CSS.
## Post-login field order — mandatory

- If a form includes Campaign Association, place it first among editable fields, ahead of Name and other details. Preserve defaults, validation, tenant filtering and bindings. Apply this to shared/manual/guided editors.
- In media groups, image/logo controls appear before video link/URL controls when both exist. Keep video-only forms intact and do not create a video field where none exists. Reorder actual template markup for matching visual and keyboard order; do not use CSS ordering or duplicate controls.
- A purple section title replaces a repeated body heading for the same section. Render the section name once; keep distinct subsection/chart headings, navigation labels and hero titles. Preserve adjacent actions such as Export Excel when removing redundant heading markup.
- Tab items must remain within the owning control border. Use border-box sizing, bounded item widths, and wrapping labels in the shared global styles. Preserve visible focus, keyboard navigation, responsive stacking and Syncfusion overflow navigation; do not hide overflow to mask oversized items.
## Post-login Go Back placement
- Place page-level Go Back navigation in the shared .platform-page-actions row above the purple section title bar and channel tabs. Preserve its route/action. Keep wizard-step Back controls inside their steps. Do not duplicate the navigation button in the section body.
- Align sidebar tab controls with the top of the purple section title. Put page action rows above the workspace, so they do not push only the content column down. Horizontal tab controls share the title width with a 10px gap.
- Run node tools/audit-go-back.cjs for page navigation placement. The --write option refreshes docs/migration-contract/go-back-inventory.json. This is a structural audit; browser verification is still required for visual alignment.

## Duplicate action buttons across post-login pages — mandatory

- Across all post-login platform pages and shared components, when the same action for the same form, selection, or record is duplicated above and below its content, remove the upper button and retain the lower one. This includes Save/Update/Submit, selection actions, and other equivalent actions even when their labels differ.
- Remove duplicate template markup rather than hiding it with CSS. If the lower action is conditional, show the upper action only in states where no lower equivalent is available; do not remove the only available action.
- Preserve the retained action's handler, validation, permissions, disabled/loading states, confirmation behavior, keyboard access, and adjacent Cancel action. Keep distinct actions for separate forms, records, dialogs, steps, and mutually exclusive views. Context-specific navigation and field editors are not duplicates solely because they share a handler.
- Apply this rule to Organization, Staff, Individual, and Platform Operations pages and to shared components embedded in them. Prefer correcting the shared component once over page-specific copies.

## Spacing between sibling controls — mandatory

- Across all post-login platform pages, leave 16px between sibling field controls horizontally and vertically, using the shared --platform-field-gap token. Keep the label-to-control gap at 6px with --platform-label-gap.
- Implement this in src/platform-ui.css. Percentage-width form columns need gutters inside their widths and compensating row margins; do not add a flex column gap on top of two 50% columns, which forces unintended wrapping.
- Preserve responsive stacking, full-width fields, nested rows, focus/error borders, dropdowns, and horizontal grid scrolling. Do not apply form gutters to banners, navigation, table cells, or Syncfusion's internal control elements. Reuse shared spacing rather than adding page-local copies.

## Shared channel publish panels

- When a publish card has a purple sharing panel, its summary panel must use matching light-purple framing, a white content section, and equal height when side by side. Preserve responsive stacking. All channels and their AI Guided paths must reuse the shared publish component rather than duplicate its template or styles.

## Forward and stopping action colors

- Use green for forward movement (Next, Continue, and equivalent progression) and red for stopping (Cancel, Stop, and Close/discard actions).
- Reuse the global platform-action-forward and platform-action-stop classes for workflow buttons, including dialog footers. Preserve disabled states, keyboard focus, validation, and action handlers.

## Back, Cancel, and Generate Email actions — platform-wide

- Across every page, shared component, wizard, and dialog, Back/Go Back uses GiveAnywhere purple (#542488), white text, and the bi-arrow-left icon. Use platform-action-back; retain ga-back-button where page-level placement needs it.
- Cancel uses red (#c62828), white text, and the bi-x-lg icon. Use platform-action-stop, including links and programmatically created dialog Cancel buttons.
- Generate Email and Generate Emails use GiveAnywhere green (the shared --color-green token) with white text and the bi-stars icon. Use platform-action-forward.
- Reuse global src/platform-ui.css styles and Syncfusion iconCss (or an aria-hidden decorative icon for ordinary links). Keep visible labels and avoid duplicate icons. Dynamic buttons use these styles only while performing the corresponding action.
- Preserve navigation, handlers, disabled states, keyboard focus, confirmations, and page-versus-wizard Back placement. Run node tools/check-workflow-actions.cjs alongside the shared UI checks.

## All application action buttons

- Give each action button an appropriate installed Bootstrap icon using Syncfusion iconCss or an aria-hidden decorative icon. Preserve existing meaningful symbols; avoid duplicate icons. Content previews, alphabet filters, image controls, and invisible backdrops may use documented exemptions.
- Use shared platform-action-forward (GiveAnywhere green) for save, generate, submit, and forward actions; platform-action-stop (red) for cancel, close, and destructive actions; platform-action-back / platform-action-primary (purple) for back and primary navigation; platform-action-secondary (neutral) for secondary tools and toggles. Dynamic controls must reflect their current action.
- Maintain styles in src/platform-ui.css and preserve selection, disabled/loading states, focus, accessible names, handlers, and permissions. Apply this to all pages and programmatic dialogs. Run tools/check-button-presentation.cjs with the shared UI checks.
# Deployment rules

- User rule: before any production deployment, commit and push all intended release changes to the actual stage source branch (currently `stage`) and verify they are present remotely. Production-only commits or direct artifact uploads do not satisfy this rule. Preserve work unique to both stage and production when resolving differences; never overwrite either branch merely to synchronize them.

- Always update the actual deployment source branch with the intended changes before deploying to any environment, including stage/DEV and production. A direct artifact upload alone is not a completed deployment.
- Verify which repository and branch the environment's deployment pipeline uses. Preserve unrelated changes when integrating the release, and push the release commits to that branch before deploying.
- Prefer deploying through the configured pipeline. Verify the deployed release corresponds to the updated branch so a subsequent pipeline run cannot overwrite the work with older source.



## Organization reporting reuse

- Organization Reporting and Operations Management's organization Financial Overview, Operational Insights, and CRM Metrics must use the same reporting components and global styles. Apply reporting fixes to the shared implementation so both entry points receive them.
- Operations must use the explicitly selected, authorized organization. Never substitute the operator account when no organization is selected. Destroy the prior report and cancel pending requests when the organization changes or access is revoked.

## Icon-only action buttons — standing user rule

- All icon-only action buttons use a plain action-colored icon on a transparent background, with no surrounding colored box, resting border, or shadow. Trash/delete icons are red; preserve the established semantic colors for other actions.
- This rule applies across pages, shared components, grids, editors, and dialogs. It supersedes earlier filled-background button rules for icon-only actions. Buttons with visible text retain their existing action styles.
- Keep an accessible clickable area, descriptive accessible name or tooltip, visible keyboard focus, disabled states, permissions, confirmation behavior, and existing action handlers.
- Implement the pattern once in shared global styling and reuse it. Do not add page-specific boxed variants.

## Release authorization and stage integration — standing user rule

- Deploy to stage/DEV or production only when the user explicitly instructs deployment to that environment. Starting the local test server does not authorize a hosted deployment.
- Commit completed changes and merge them into the stage branch, preserving unrelated work. If a push to stage triggers deployment, keep the merge local until deployment is explicitly authorized; report this distinction.
- Before an authorized deployment, update and push the actual pipeline source branch and verify the deployed revision as required above.
