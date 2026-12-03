# PRE-LOGIN WEBSITE REVIEW

## 1. Executive Summary

GiveAnywhere has the necessary public pages and a credible product story, but the pre-login experience currently presents several competing explanations of the product. The highest-impact correction is to establish one positioning statement and one six-step operating model across Home, Platform, About, Pricing, Resources, and account creation.

**Recommended primary position:** GiveAnywhere is an **AI-native fundraising platform for nonprofits**. It helps a nonprofit set a goal, understand its context, choose a path, review and launch the work, measure results, and improve the next campaign. The nonprofit remains in control of every approval and publication decision.

**Canonical workflow:** `SET GOAL -> UNDERSTAND CONTEXT -> RECOMMEND PATH -> LAUNCH -> MEASURE -> IMPROVE`

The first implementation pass should fix inconsistent claims and broken journeys before adding new visual treatments. Existing public URLs, referral and promotion query parameters, API contracts, analytics, SEO metadata, accessibility, and authenticated modules must remain intact.

### Priority Summary

| Priority | Meaning                                            | Work                                                                                                                                              |
| -------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| P0       | Blocks a coherent or trustworthy public experience | Canonical positioning and workflow; nonprofit approval/control language; About positioning correction; preserve routing and attribution contracts |
| P1       | Material conversion or task failure                | Home hierarchy; signup clarity and field order; pricing simplification; resource IA and FAQ; repair dead/misdirected CTAs                         |
| P2       | Quality, consistency, and maintainability          | Shared marketing components, visual tokens, CTA vocabulary, accessibility and responsive QA                                                       |
| P3       | Enhancement after the core journey works           | Controlled hero message rotation, deeper personalization, experiment framework                                                                    |

## 2. Current Site Inventory

### Core Acquisition Journey

| Route                                               | Current purpose and primary CTA                              | Current issue                                                                                                                                                 | Recommendation                                                                                                                                                         | Priority |
| --------------------------------------------------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `/home`                                             | Broad product introduction; Start Free / See How It Works    | Mixed positioning and three different process models; stage labels describe organization size rather than fundraising maturity; pricing preview feels partial | Rebuild the narrative in a progressive order: what, who, why, how, capabilities, differentiation, pricing, start. Use the canonical six-step model and maturity stages | P0/P1    |
| `/solutions`                                        | Platform capabilities and AI workflow; Start Free            | Closest page to the intended story, but approval and nonprofit control are not explicit enough                                                                | Make this the canonical product explanation. Keep six steps and add clear review/approval language before launch                                                       | P0       |
| `/pricing`                                          | Start/Grow/Impact comparison; Start Free Today / Get Started | Dense matrix, excessive plan colors, inconsistent CTA labels, and size-based plan language                                                                    | Use restrained brand styling, concise decision criteria, consistent Start Free/Create Account journey, and progressive disclosure for details                          | P1       |
| `/register`                                         | Account-type selection                                       | Organization and individual paths visually compete; account intent is not immediately obvious                                                                 | Lead with the nonprofit path, explain the individual path, and retain all incoming attribution parameters                                                              | P1       |
| `/signup/organizationsignup`, `/organizationsignup` | Organization registration                                    | Username appears before email; EIN requirement is unexplained; long CTA; no safe abandoned-signup mechanism exists                                            | Order email first, then organization/EIN, then credentials; explain EIN; use `Create Account`; preserve aliases and query parameters                                   | P1       |
| `/signup/individualsignup`, `/individualsignup`     | Individual registration                                      | Shares a page designed mainly around the nonprofit conversion journey                                                                                         | Keep the path but clearly identify donor/supporter use and avoid competing with the main nonprofit CTA                                                                 | P1       |
| `/login`, `/auth/login`                             | Existing-user login                                          | Separate aliases are valid but styling and return URL behavior must stay consistent                                                                           | Keep both routes; align public shell and preserve `returnUrl`                                                                                                          | P2       |

### Supporting Marketing Pages

| Route                                           | Purpose                                                                                                | Current issue                                                                                                                 | Recommendation                                                                                                                     | Priority |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------- |
| `/resources`                                    | Resource discovery                                                                                     | Root-page `All Resources` is a no-op; guides and resources are weakly distinguished; useful content appears too low           | Put featured/useful content first, distinguish browse actions, add a true FAQ experience, retain API-backed filters and deep links | P1       |
| `/resources/read/:articleid/:slug`              | Resource detail                                                                                        | Must retain stable deep links and SEO behavior                                                                                | Preserve route and data contract; improve shared content presentation only                                                         | P2       |
| `/resources/{collection}`                       | Collection views for articles, guides, newsletters, tips, AI, updates, webinars, cases, partners, FAQs | All collections use one generic listing treatment                                                                             | Keep route family and give each collection a clear heading, intent, and relevant empty state                                       | P2       |
| `/articles`, `/blog`, `/newsletters`, `/guides` | Legacy/public resource entry points                                                                    | Overlapping taxonomy can confuse users and search engines                                                                     | Keep URLs for compatibility; define canonical destinations and consistent labels                                                   | P1       |
| `/partners`, `/partners/:slug`                  | Partner program and partner detail                                                                     | Generally coherent; needs canonical positioning alignment                                                                     | Retain structure and partner attribution behavior; update only shared language and CTA conventions                                 | P2       |
| `/about`                                        | Company mission and differentiation                                                                    | Calls GiveAnywhere a “learning platform,” conflicting with fundraising-platform positioning; introduces another process model | Position company around accessible, effective nonprofit fundraising and the AI-native platform; remove the competing workflow      | P0       |
| `/contact`                                      | Sales/support inquiry                                                                                  | `Submit Inquiry` is a `type="button"` with no observed submission action                                                      | Connect it to an existing approved endpoint or provide a valid mail/scheduling path with success/error states                      | P1       |
| `/nonprofit-spotlight`                          | Nonprofit stories                                                                                      | `Donate Now` and `Learn More` both route to Contact, which does not match user intent                                         | Route each action to the real organization/campaign/detail destination; do not publish placeholder actions                         | P1       |

### Public Operational, Recovery, and Legal Pages

| Routes                                                                                                  | Recommendation                                                                                          | Priority    |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ----------- |
| `/auth/forgotpassword`, `/auth/forgotusername`, `/auth/updatepassword`                                  | Keep behavior unchanged; allow only shared visual/accessibility improvements                            | P2          |
| `/ticket`, `/admission`, `/schedulepayment`, `/team/member/invite`, `/team/captain/:teamid/:campaignid` | Keep operational contracts and route behavior unchanged; these are not marketing redesign targets       | P0 preserve |
| `/privacy-policy`, `/data-deletion-policy`, `/termsofservice`                                           | Keep legal text and URLs unchanged unless legal counsel supplies revisions                              | P0 preserve |
| `/resources/manage` -> `/operations/resources`                                                          | Current redirect correctly sends publishing to an authenticated route guarded by `authGuard`; retain it | P0 preserve |

Authenticated workspace, dashboard, CRM, reporting, community, operations, account, and individual-console pages are out of scope for this pre-login initiative.

## 3. Team Feedback to Current Implementation Mapping

| Team feedback                                       | Current implementation                                                                                    | Closure                                                                                                              |
| --------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Pricing is busy and uses too many colors            | Plan-specific green, purple, and orange treatments plus a large comparison matrix                         | Simplify the first view and use one brand-led selection state; move detailed comparison lower                        |
| Homepage has mixed messages                         | Hero, journey diagram, walkthrough, and Platform page all describe different workflows                    | Replace all public process explanations with one canonical six-step model                                            |
| Use the Platform six-step model                     | Platform already contains Set Goal, Read Context, Recommend Path, Launch Work, Measure Lift, Improve Next | Normalize wording and add explicit human review/approval before launch                                               |
| Consider a hero carousel                            | Current hero is static                                                                                    | Defer until core copy is stable; use controlled manual rotation only if it improves comprehension                    |
| Start Free account type is unclear                  | Signup begins with equal nonprofit and individual choices                                                 | Make nonprofit creation primary and explain the supporter option                                                     |
| Put email first and capture abandonment             | Current form starts with username; no consented lead-capture endpoint was found                           | Reorder fields now; do not store partial email until consent, retention, security, and API requirements are approved |
| Explain EIN and simplify CTA                        | EIN has one short sentence; CTA is account-type-specific and long                                         | Add concise why/how guidance and use `Create Account`                                                                |
| “Built for every stage” should describe maturity    | Current model uses New/Growing/Established nonprofit and small-team language                              | Use Getting Started, Growing Fundraising, Scaling Operations                                                         |
| Homepage pricing is incomplete                      | Three-card preview exposes selected details but not a complete decision model                             | Make it intentionally concise with a clear full-pricing handoff, or remove it                                        |
| Resource features should appear higher; restore FAQ | Filters/taxonomy dominate; FAQ is a collection listing                                                    | Lead with featured/helpful material and add accessible FAQ accordions                                                |
| About should not say learning platform              | About contains the exact phrase                                                                           | Replace with AI-native fundraising platform language                                                                 |

## 4. Messaging and Positioning Problems

1. The product category changes between fundraising platform, AI fundraising engine, and learning platform.
2. Public pages describe at least four processes: Home journey, Home walkthrough, Platform loop, and About learning loop.
3. “AI-native” is not consistently paired with human authority. Users need to know the platform recommends and creates while the nonprofit reviews, approves, and publishes.
4. Stage and plan copy conflates fundraising maturity with organization size.
5. CTA language varies among Start Free, Start Free Today, Get Started, and long account-specific labels without a deliberate funnel vocabulary.

## 5. UX Problems

1. The homepage asks users to reconcile duplicate process sections instead of progressively answering their questions.
2. Signup presents account taxonomy before clearly explaining the primary nonprofit task.
3. Signup field order does not capture the most useful contact identifier first and gives little EIN guidance.
4. Resource taxonomy has overlapping entry points and a root-page action that points back to itself.
5. Spotlight and Contact include actions that do not complete the promised task.
6. Pricing requires too much scanning before a user can identify an appropriate starting plan.

## 6. Visual Consistency Problems

1. Pricing uses more plan colors than the rest of the public brand system.
2. Similar concepts are presented with different diagrams, labels, card styles, and section rhythms.
3. CTA hierarchy is inconsistent across public pages.
4. Stage, plan, capability, and resource cards need shared typography, spacing, border, and state tokens.
5. Marketing pages should avoid nested card layouts and reserve cards for discrete repeatable content.

## 7. Conversion and Friction Problems

1. The user cannot immediately determine whether Start Free is for a nonprofit or an individual.
2. The value proposition is diluted by multiple process stories.
3. Pricing does not provide a fast “which plan is for me?” decision path.
4. The contact form appears actionable but has no observed submission behavior.
5. Resource actions can loop or route to generic pages.
6. Capturing abandoned signup email would create privacy and operational obligations; it must not be implemented as an implicit side effect.

## 8. Recommended Canonical GiveAnywhere Story

**Category:** AI-native fundraising platform for nonprofits.

**Promise:** GiveAnywhere connects fundraising strategy, supporter context, campaign creation, outreach, giving activity, and results so nonprofits can make better decisions and launch effective work faster.

**Control model:** AI recommends and assists. The nonprofit reviews, approves, and decides what is published.

**Workflow:**

1. **Set Goal** - Define the outcome and constraints.
2. **Understand Context** - Bring supporter, campaign, event, outreach, and giving context together.
3. **Recommend Path** - Receive a practical, data-informed fundraising approach.
4. **Launch** - Review, approve, create, and publish the work.
5. **Measure** - See giving, engagement, and campaign results together.
6. **Improve** - Apply what was learned to the next action.

Use this model everywhere. Individual pages may emphasize a subset but should not invent a competing sequence.

## 9. Recommended Homepage Structure

1. **Hero:** “AI-native fundraising for nonprofits” with concise outcome copy and `Start Free` / `See How It Works`.
2. **Audience and problem:** fragmented tools and missing shared context.
3. **Canonical six-step loop:** one compact visual with nonprofit control called out at Launch.
4. **Platform capabilities:** campaigns, outreach/CRM, giving, events/commerce, insights, and AI assistance.
5. **Why the complete platform matters:** retain the current “AI cannot optimize what it cannot see” concept and reinforce it with one supporting paragraph.
6. **Fundraising maturity:** Getting Started, Growing Fundraising, Scaling Operations.
7. **Proof:** customer/partner evidence and measurable outcomes.
8. **Pricing preview:** intentionally concise Start/Grow/Impact decision cards with `View Pricing`.
9. **Resources:** selected practical guides, not a duplicate taxonomy browser.
10. **Final CTA:** Start Free with a clear nonprofit-first path.

## 10. Recommended Navigation

Primary navigation should remain compact:

- Platform (`/solutions`)
- Pricing (`/pricing`)
- Partners (`/partners`)
- Resources (`/resources`)
- About (`/about`)

Actions:

- Login (`/login`)
- Start Free (`/register` with all current query parameters preserved)

Keep existing URLs. Correct the legacy `how-it-works` semantic destination to Platform after redirect and analytics impact are verified; it currently points to Nonprofit Spotlight.

## 11. Recommended Pricing Approach

- Retain Start, Grow, and Impact and all existing price calculations until business owners approve changes.
- Use a single neutral card system with one selected/recommended accent instead of one dominant color per plan.
- Lead with the decision: who the plan serves, the primary constraint it removes, price, and CTA.
- Move exhaustive feature comparison and add-ons below the initial decision area.
- Replace organization-size labels with fundraising maturity and operational need.
- Use `Start Free` for acquisition. On registration completion use `Create Account`.
- Preserve `subscription`, `plan`, `billing_frequency`, promotion, referral, and partner parameters.

## 12. Recommended Start-Free Flow

1. `/register`: explain that the primary path is for nonprofit fundraising; present individual donor access as a secondary option.
2. Organization form order: Email, organization/EIN, username and password, optional promotion/referral.
3. Explain that EIN identifies the nonprofit and state what happens if the organization is pending or cannot find it.
4. Group username and password under a credentials heading.
5. Use `Create Account` as the submit label and preserve loading, validation, success, and error states.
6. Preserve every inbound attribution and plan parameter through submission and subsequent navigation.

**Abandoned signup email:** do not implement until there is an approved consent statement, backend endpoint, retention policy, access policy, unsubscribe/suppression behavior, and analytics owner. Reordering email first does not itself authorize persistence before form submission.

## 13. Recommended Resource Center Structure

1. Search and clear resource-center heading.
2. Featured/current resources.
3. Browse by practical need and content type.
4. Guides and playbooks with a clearly distinct action.
5. Latest articles, updates, webinars, cases, and partner resources.
6. FAQ accordion with keyboard support and indexable content.

Keep ResourceCenterService, article IDs/slugs, collection routes, filters, and deep links. Remove the root-page `All Resources` no-op and define canonical labels for legacy `/articles`, `/blog`, `/newsletters`, and `/guides` routes.

## 14. Recommended About-Us Positioning

About should explain why GiveAnywhere exists, who it serves, and why an integrated platform matters. Replace “GiveAnywhere is a learning platform” with the canonical product category. Company values and learning can remain supporting ideas, but they should not redefine the product. Do not add a separate process diagram; link to Platform for the operating model.

## 15. Shared Components That Should Be Refactored

| Component or model                   | Refactor                                                                                                             |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------- |
| Site header and navigation model     | Centralize public route labels, active state, mobile behavior, and query preservation                                |
| Site footer                          | Align resource/legal taxonomy and preserve attribution on conversion links                                           |
| Marketing CTA                        | Standardize variants and vocabulary: Start Free, Create Account, See How It Works, Explore Resources                 |
| Canonical workflow                   | Store the six steps and shared copy in one model consumed by Home and Platform                                       |
| Maturity-stage model                 | Replace organization-size stages with fundraising-maturity stages                                                    |
| Plan card and pricing comparison     | Use shared neutral tokens and accessible selected/recommended states                                                 |
| Resource card/filter/empty state     | Reuse consistent API-backed components across collections                                                            |
| Public page hero and section heading | Standardize hierarchy, width, spacing, and responsive behavior without forcing every page into identical composition |

## 16. Pages Requiring Changes

- **P0:** Home, Platform, About, shared positioning/workflow data.
- **P1:** Pricing, Register/Signup, Resources and FAQ, Contact submission, Nonprofit Spotlight actions, legacy How It Works redirect.
- **P2:** Partners and partner detail copy alignment, Login/recovery visual alignment, public header/footer, resource collection presentation.
- **P3:** Optional controlled hero rotation and personalization experiments.

## 17. Pages That Should Remain Unchanged

- Authenticated dashboards and modules, including CRM, Reporting, Community, Operations, account management, and individual console.
- Public transactional routes for ticket status, admission, scheduled-payment cancellation, team invitation, and team fundraising, except shared accessibility fixes proven not to alter contracts.
- Legal policy content and URLs without legal approval.
- Existing authentication, registration, resource, pricing-selection, referral, promotion, and partner API contracts.
- Existing route aliases and externally shared deep links.

## 18. Risks and Backward Compatibility Considerations

1. **Attribution loss:** referral, promotion, plan, billing, partner, and campaign query parameters must survive all public navigation and signup steps.
2. **Route breakage:** legacy aliases and resource deep links may be embedded in email, partner sites, and search results.
3. **SEO drift:** title, canonical, structured data, social metadata, headings, and indexability require regression checks after copy/IA changes.
4. **Analytics discontinuity:** CTA renames and route changes require event-map migration, not silent replacement.
5. **Pricing mismatch:** UI copy must not imply unapproved price, entitlement, or billing changes.
6. **Privacy exposure:** partial email capture is prohibited until consent and data handling are formally defined.
7. **AI trust:** copy must not imply autonomous publication or unsupported optimization outcomes.
8. **Responsive regression:** diagrams, comparisons, navigation, and forms require mobile-first verification.
9. **Accessibility regression:** carousel motion, tabs, accordions, forms, focus order, status messages, and contrast require keyboard and screen-reader validation.

## 19. Implementation Plan

### Phase 1 - P0: Establish the Source of Truth

- Add shared canonical positioning and workflow content.
- Update Home, Platform, and About to consume the same story.
- Make nonprofit review/approval authority explicit.
- Add route/query/analytics preservation tests before structural work.

**Acceptance:** one category statement, one six-step model, no “learning platform” category conflict, and no altered authenticated behavior.

### Phase 2 - P1: Repair Acquisition Journeys

- Restructure Home in the recommended progressive sequence.
- Replace size-based maturity language.
- Simplify Pricing while retaining approved values and parameters.
- Clarify `/register`, reorder signup fields, explain EIN, and standardize the submit CTA.
- Restructure Resources, restore FAQ behavior, and remove no-op actions.
- Repair Contact and Spotlight CTAs with real destinations/actions.

**Acceptance:** every primary CTA has a valid destination or action, signup preserves attribution, and a user can choose a plan/account path without reconciling competing labels.

### Phase 3 - P2: Consolidate the Public Design System

- Refactor shared hero, CTA, workflow, maturity, pricing, and resource patterns.
- Normalize spacing, typography, color, controls, error/success states, and mobile behavior.
- Complete keyboard, screen-reader, contrast, reduced-motion, and responsive QA.
- Verify SEO metadata, resource deep links, redirects, analytics, and social sharing.

**Acceptance:** desktop/mobile visual regression coverage passes and all public journeys retain existing contracts.

### Phase 4 - P3: Controlled Enhancements

- Evaluate a manual, accessible hero message rotation for speed, cost, technology, and promotions.
- Add only after content measurement shows that rotation improves comprehension or conversion.
- Prevent automatic high-frequency motion, cumulative layout shift, inaccessible controls, and mobile overflow.

**Acceptance:** enhancements are measurable, optional, accessible, and do not obscure the primary category statement or CTA.

### Validation Matrix

- Angular production build and focused unit tests.
- Route and alias checks, including direct-load and refresh.
- Query-parameter preservation for promo, referral, plan, billing, partner, campaign, and return URL.
- Desktop and mobile screenshots for every changed public page.
- Keyboard-only and reduced-motion checks.
- Form validation, loading, success, error, and network-failure states.
- SEO title/canonical/social metadata and structured-data checks.
- Analytics event comparison against the existing event map.
- Explicit check that authenticated module screenshots and routes are unchanged.
