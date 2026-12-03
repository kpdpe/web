# Listed component reuse and Angular control flow audit

Completed locally on 1 October 2026. Web reference: `GoGiveAnywhere.Web` at `origin/develop`. This is a consolidation of existing Web2.0 workflows, not certification of complete Web migration parity.

## Requested components

| Web selector | Web2.0 implementation and consumers |
| --- | --- |
| `app-newui-managecampaignupdates` | One shared `campaign-updates/campaign-updates.component`, used by Campaign and Home Page. Search, descending date sorting, pagination and edit/delete outputs retained. |
| `app-newui-updates-addedit` | One shared `campaign-updates/update-editor.component`, rendered by the shared updates component. Caller-owned form, edit state, saving state, submit and cancel retained. |
| `app-setup-intake-page-customize` | Existing shared `intake-editor/intake-editor.component` and intake form helpers, used by Campaign and Home Page. No second intake implementation introduced. |
| `app-newui-downloads` | One shared `downloads/downloads.component` for Campaign/Home Page. General-fund-only cards remain conditional. All cards use `downloads/download-card.component`, also used by Store and Auction. Existing download service and snippet dialog remain shared. |
| `app-add-outside-contribution` | One shared `outside-contribution/outside-contribution.component`, used by Campaign and Home Page. Each owner supplies its existing source values/field mapping and API submission. |
| `app-teams` | One shared `teams/teams.component`, used by Campaign and Home Page. Shared list, search, editor tabs and member host; API ownership remains with the page. |
| `app-teams-general-information` | Shared `teams/team-editor.component` renders the organization and external captain fields. Existing external `TeamsGeneralInformationComponent` retains its context validation and API controller; identity is displayed read-only and organization-only controls are absent. |
| `app-teams-manage-members` | Existing `IndividualTeamCaptainComponent` is already reused in embedded mode by organization pages and sponsorship tracking, and as the external captain page. No copied member form/grid added. |
| `app-teams-accept-invitation` | Existing `IndividualTeamInviteComponent` is the single public invitation implementation. Public route, query context and API workflow are unchanged. |
| `app-promo-codes` | Existing shared `promo-code-grid/promo-code-grid.component` and promo list helpers serve Event, Class, Raffle and Store. |
| `app-add-edit-promo-code` | Existing shared `promo-codes/promo-code-editor.component` and form helper serve Event, Class, Raffle and Store. |

Shared `teams/campaign-admin-forms.ts` owns update/contribution/team validators, team goal enable/disable rules and the team request envelope. Actor and staff owner IDs stay distinct. Pages retain their existing loading, stale-response handling, confirmations, messages and domain services. No route or backend contract was changed.

## Deprecated directives

All application TypeScript and HTML sources now use built-in `@if`/`@for` control flow rather than `NgIf`/`NgFor` imports and structural directive syntax. Angular's installed official migration was used. Its duplicate-template-name limitation was handled by temporarily distinguishing Syncfusion slot names during migration and restoring the original names afterward. Production slot names were not renamed.

`node tools/check-control-flow.cjs` checks 523 source files and reports zero deprecated directives. `AGENTS.md` now requires built-in control flow and this check. Generated JavaScript artifacts are not maintained as application source.

## Verification

- Complete Angular development build passed after the application-wide control flow migration.
- Final combined run: 16 files / 125 tests passed. Existing focused suite: 15 files / 118 tests passed, covering intake, promo codes, API helpers, Campaign/Home Page workflows, Store, downloads, member management, invitations and team host contracts.
- New shared component suite: 7 tests passed with real Syncfusion controls, covering download context/availability, captain read-only fields, team validation/staff ownership, contribution controls and update editor/grid wiring.
- Component file check: 200 components, zero errors.
- Exact reuse audit: 728 TS/HTML/CSS sources, zero duplicate full components or template blocks at the audit threshold. This is not a semantic proof that every small helper or similar domain operation is identical.
- Isolated browser fixture at port 4348 verified shared updates/team controls, descending dates and pagination, mobile download actions, the last contribution source option and captain identity restrictions. Desktop/mobile screenshots are stored in the task's `listed-evidence` directory. No backend records, invitations, contributions or downloads were submitted to DEV.
- Mobile team tab overflow found during verification was corrected in global CSS. Verified 375px document/client/scroll width; team grid retained 610px scroll width inside a 373px viewport and reached its Open Team action at scrollLeft 202px.
- Platform UI check still reports the two pre-existing centered numeric columns in `shared/sponsorship/sponsorship-packages.component.html` (`included_admissions`, `display_order`). No claim of an entirely green repository-wide style audit is made.

## Remaining Web parity differences

Web's downloads component has additional Event/Class/Raffle and conditional Campaign block workflows which are not present in the currently implemented Web2.0 download pages. This refactor preserves existing actions; it does not invent the missing API/availability workflows. Store and Auction retain their existing different download contracts through the shared card's event and URL inputs.

Public and authenticated API behavior is covered by existing mocked regression tests, not real persistence verification. The browser fixture verifies shared rendering independently from authentication and page context loading. Full visual verification of every page touched by Angular's mechanical control-flow migration was not performed.

No commit, push, deployment, backend change or external communication was performed.
