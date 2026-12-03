# Campaign Spotlight — Web Give-2779 port

Source: GoGiveAnywhere.Web branch Give-2779, commit d48e00ad557f31bdc427225db582ef545c86bfe8 (tile styling introduced in aeafbd60).

Public route: /campaign-spotlight. Legacy /spotlight redirects here. The /nonprofit-spotlight testimonial page and its content remain unchanged. The community spotlight workflow remains unchanged.

The existing OperationsService.getSpotlights GET /give/spotlight is reused. SpotlightItem/SpotlightResponse now live in shared/spotlight/spotlight.model.ts and remain re-exported from operations.service.ts for existing callers. One shared SpotlightTileComponent renders Headlines, Causes, and Organizations; image/video state, trusted resource normalization, and progress bounds have one implementation. Global styles contain the source tile design. Existing Donate Now and Learn More URLs remain the API-provided action targets.

Required correction to source placeholders: Give-2779 hardcodes Community Services, Los Angeles, Community care campaign, 142 supporters, $18,420/$25,000 and 74% for headlines/causes. The port uses actual campaign response values across all groups, hides unavailable metadata/amounts, and respects has_target_goal. No sample fundraising values are shown as real data.

Verification: four focused behavioral tests pass (loading and category grouping, failure/retry and empty sections, duplicate request prevention, trusted video and bounded progress). Local development build passed. Browser read-only preview loaded a real DEV organization campaign with image, donation count, amount raised, and action URLs at desktop and mobile widths. Pending/error/empty states are covered by focused tests. Donation and external Learn More navigation were not submitted; no backend records were changed.

Required component and control-flow checks pass. Platform UI check reports two pre-existing centered numeric columns in sponsorship-packages.component.html (included_admissions and display_order). Standard test compilation is blocked by pre-existing sponsorship-orders.component.spec.ts references to removed eventId/events/eventType properties; the campaign tests were run with an isolated TypeScript include list.

Source changes are local on stage. No commit, push or deployment was performed.

## Nonprofit Spotlight and Testimonials naming update

Web origin/develop's newui-home template links its See How It Works action to /spotlight, which renders the same source SpotlightComponent ported above. The existing shared tile page is therefore reused as Nonprofit Spotlight, with /nonprofit-spotlight as its canonical route. /spotlight, /how-it-works, and /campaign-spotlight remain compatible redirects. No second tile page or API implementation was created.

The original stories/quotes landing component now renders at /testimonials with the Testimonials page title and heading. Its testimonial data, images, quotes and contact actions remain intact. Company footer contains distinct Nonprofit Spotlight and Testimonials links. Secondary navigation labels the source campaign page Nonprofit Spotlight.

Validation: final local development build and four focused navigation/footer tests pass. Browser preview confirmed Nonprofit Spotlight loads actual DEV campaign tiles and Company -> Testimonials opens the existing three stories under the new heading. Tests explicitly resolved current TypeScript sources to avoid stale generated JavaScript siblings. No deployment was performed.
