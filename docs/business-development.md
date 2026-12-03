# Business Development

Recommended scope: a platform sales workspace for prospective organizations and partnerships, from qualification through Account Management handoff.

UX: Overview → Pipeline → Follow-ups → Needs Attention → Opportunity Details. Pipeline is a sortable grid with stage filters; overview stage buttons filter that same grid. Shared green Search, compact purple Reset Filters, cards, drawer, dates, export, and page styles match Operations.

| Requirement                  | Existing implementation                                                               | Decision                                                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Layout/cards/filters         | operations-summary, operations-filter-bar, platform-ui.css                            | Reuse unchanged                                                                                                     |
| Loading/context/detail state | PlatformRecordsState                                                                  | Allow an absent organization ID for pre-account opportunities; existing account/channel validators still require it |
| Pagination/API               | readPlatformPages, OperationsService, ApiClientService                                | Reuse/extend                                                                                                        |
| Authorization                | platformGrowthGuard, OperationsAccessPolicy, Function.CanRead                         | Reuse designated platform gate; ordinary tenant users denied                                                        |
| Contacts                     | crm.service.ts, DonorContactDb, ProfessionalProfile                                   | Existing donor CRM is tenant-owned; do not repurpose donors as platform sales leads                                 |
| Marketing and referrals      | growth/marketing, growth/referrals                                                    | Reuse navigation; no new messaging or commission engine                                                             |
| Partner application          | become-partner.component.ts → user/contactus                                          | Retain current submission workflow; no assumption that email enquiries are a structured prospect feed               |
| Onboarding/handoff           | operations/accounts                                                                   | Link an explicitly selected, server-verified existing org; never silently create or impersonate an account          |
| Sales opportunities          | No opportunity/stage/follow-up model found in either UI repository or PlatformLibrary | New isolated platform record and versioned history; do not overload Support incidents or donor contact fields       |

New persistence is justified by missing opportunity lifecycle semantics. One new BusinessDevelopment DynamoDB table holds opportunities and their atomic change history, partitioned by environment. Existing tenant tables and APIs are untouched. No deployment, table creation, IAM change, outreach or live-record mutation is part of this implementation pass.

## Implemented workflow

- Overview: filtered open, due/overdue, won, and attention counts; click a stage to inspect that slice of the same pipeline.
- Pipeline: search name, organization, contact, email, source or record ID; filter stage, type, owner and created dates. Updated records sort first; pagination and Excel export reuse Syncfusion.
- Follow-ups: open opportunities with a scheduled next action; earliest calendar dates sort first. Due/overdue follows the explicitly selected prospective organization's time zone, never the device zone.
- Needs Attention: missing owner, next action, follow-up, contact details, or overdue work. Closed opportunities leave the queue.
- Opportunity Details: identity/context, contact, owner, next step, close reason, linked account and latest 50 change-history entries/internal notes. Quick View and full details reuse Operations presentation.
- Add/Edit: organization or partnership, stage, contact, source, owner, time zone, next action/date, close reason, existing account link, and internal note. Ownership supports assign to me, keep current, and unassigned. General staff reassignment is not included.

Stages are New, Qualified, Demo / Discovery, Proposal, Negotiation, Won, Lost, and Nurture. Won organization opportunities require an existing linked account. Won partnerships do not fabricate an organization. Lost requires a reason. Dated follow-ups require a next action. Links do not create, impersonate, or modify accounts; Account Management opens filtered to the chosen ID. Linked account identity/environment is revalidated on every save and its configured time zone overrides the prospect's selected zone.

No messages, emails, invitations, recurring reminders, account creation, or commission payments are sent by saving. Marketing and Referral Programs reuse their existing destinations. This is a sales-activity workspace; forecast revenue, automated lead ingestion, contact deduplication, arbitrary owner assignment, and a visual drag-and-drop Kanban are not implemented. Multiple opportunities for the same organization/contact are allowed.

## Implementation and isolation

Frontend files: `features/operations/business-development.page.ts/html/css`, `business-development.model.ts`, and `.spec.ts`. Extended OperationsService, Operations routes, PlatformRecordsState, the platform dashboard tile, and Account Management's optional `q` search. No new UI dependency or page-specific style system.

The `organization_id` property in shared record state is optional for pre-account opportunities. Account/channel/giving models still declare and validate it as required, and the shared detail comparison remains intact. Opportunity identities are GUIDs; their authorized scope is the backend environment partition, not a guessed tenant organization.

`BusinessDevelopmentFunction.cs` lives in the existing compiled Operations assembly but exposes a **separate Lambda handler**:

`ScanPay.Lambda.GetPlatformCampaigns::ScanPay.Lambda.GetPlatformCampaigns.BusinessDevelopmentFunction::FunctionHandler`

Existing GetPlatformCampaigns.Function remains GET-only and keeps its read-only role. The new handler uses real API Gateway claims and OperationsAccessPolicy plus the established `Function.CanRead` platform designation gate. Ordinary organizations, individual accounts, generic resource editors and ordinary delegated staff do not gain access. Owner assignment derives from the authenticated actor, not a submitted owner ID. Time zones, stages, field lengths, email, date validity, close reasons and handoff IDs are validated server-side.

Every write uses an expected integer version and a DynamoDB transaction combining the opportunity record with an immutable version-keyed activity entry. Conditional writes prevent stale overwrite and repeated-create duplication. Client-generated creation IDs remain stable during an editor session. Failed/uncertain saves retain input and require refreshing before retrying; no automatic retry creates duplicate opportunities. Actor/time/version are server supplied. Activity captures changed field names, stage, and the internal note; it is not a full before/after snapshot. Older activity is retained but UI exposes the latest 50 entries only.

## Deployment requirements (not performed)

1. Review `deployment/business-development-table.yaml` and provision the table in the existing account/region, retaining the table and backups. Keys are `Scope` (environment runway) and `RecordKey` (`opportunity#<GUID>` or `activity#<GUID>#<version>`). No indexes or scans are needed. This is additive storage; there is no tenant-data migration.
2. Publish the current Operations assembly as a separate Lambda using the handler above and the existing environment alias convention. Use a dedicated role with reads/transactional writes only to BusinessDevelopment plus the existing Account/OrganizationStaff reads required by OperationsAccessPolicy and handoff validation. Do not expand the original read-only Operations Lambda's permissions. Apply environment-partition restrictions in deployment policy.
3. Bind `GET /operations/business-development` and `POST /operations/business-development` to that handler with the existing Cognito authorizer/CORS configuration. GET accepts `cursor` or `record_id`; POST accepts the explicit OpportunitySave contract. Requests cannot choose tables or environments.
4. Deploy frontend together with the new endpoint. Lists use the shared complete-pagination helper; no partial pipeline is displayed after a page fails. Account-link lookup reuses `/operations/accounts`; its failure does not prevent editing an unlinked prospect.
5. Perform authenticated DEV create/edit/conflict/reload tests, ordinary-tenant denial tests, linked-account/time-zone checks and desktop/tablet/mobile visual verification before release. Do not use production prospects for tests.

## Verification

Development build and focused tests check route gates, pagination, response identity, organization-calendar deadlines, filters, details, required handoff/reason/next-action rules, note persistence requests, duplicate submissions, conflict input preservation, permission revocation and account-switch stale responses. Backend checks cover validation, protected-field allowlisting, environment cursors, atomic write composition and conditional versions alongside existing Operations checks. UI structural audits validate shared grid alignment, date sorting, component files, Angular control flow and Go Back placement. Final results are reported in the task response.

No cloud deployment or authenticated persistence/visual verification has been performed. A successful build or mocked unit test does not certify those release checks.
