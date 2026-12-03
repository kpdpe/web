# Campaign recommendation Step 2 — local update

Source: Web `origin/develop`, `src/app/pages/components/campaign/newui-campaign/newui-campaign.component.html` Step 2 and corresponding CSS.

Restored the two-column Campaign Information / Campaign Settings cards, source icon colors, editable headings, campaign image and video positioning, conditional goal/deadline editors, explanatory copy, and bottom Previous / Save / Publish actions. Cards stack on narrow screens. Expert Mode and existing campaign edit rendering remain unchanged.

Target integration retains the existing reactive form, AI polling, tenant identity, generated giving configuration, image handling, and create/update API methods. Previous preserves current values and is blocked during save/generation. Shared Syncfusion switches and uploader replace source native inputs; styling lives in `src/platform-ui.css`. Recent purpose-editor changes are preserved.

Intentional retained target behavior: pledge toggle remains available as before; source restricts its display to Religion and Faith-Based organizations. This update does not change existing eligibility or backend permissions. Syncfusion file picker preserves upload functionality rather than copying source native upload/crop markup.

Verification: component/global-UI static checks passed; local development compilation passed. Focused campaign regression suite covers generation, retained payload data, save deduplication, minimum length and Previous navigation. No live AI generation, save, publish, or remote deployment performed. Authenticated desktop/mobile visual verification remains outstanding; this change is not a claim of full campaign workflow parity.
