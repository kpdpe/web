# Operations Management migration inventory

Status: initial repository analysis; source revision requires clarification before implementation.

## Source provenance

`E:/GiveAnywhere/Web` is checked out on `main`, with existing uncommitted changes. Its current application routes contain the older public website, not Operations Management. It has not been modified.

The locally available `Web` remote-tracking branch `origin/develop` contains Operations Management. `NewWeb/migration/web-origin-develop` also contains a reference snapshot. Findings below are provisional against that snapshot, not a claim that it includes the latest requested implementation.

No Resource Center files were found in the current Web checkout or in the path inventory of its local origin/develop ref. The Resource Center implemented earlier in this conversation is already in NewWeb. A current source branch/folder is needed to establish parity with the newly implemented Web Resource Center mentioned in the request.

## Discovered modules and initial matrix

| Module / section | Reference found | NewWeb present | Parity verified | Syncfusion in reference |
|---|---|---|---|---|
| Operations shell, Organization / Platform / Individual Insights | Yes | Yes | No | Various child controls |
| Finance: Dashboard, Revenue Overview, Channel Revenue | Yes | Partial | No | Chart, DateRangePicker |
| Operational: Donor Activity, Channel Activity, Segmentation | Yes | Partial | No | Chart, AccumulationChart, DropDownList, DateRangePicker |
| Operational: Subscription, Referrals, Disputes, Transactions | Yes | Partial | No | Chart, AccumulationChart, Grid |
| CRM: Email Overview, Engagement Activity, Revenue Impact, Contacts | Yes | Partial | No | Chart, AccumulationChart, DropDownList, DateRangePicker |
| Individual: Dashboard, Wallet Activity, Sponsor Activity, Donor Activity | Yes | Partial | No | Chart, DateRangePicker |
| Referral Program list | Yes | Yes | No | Grid |
| Referral Program add / edit | Yes | Yes | No | TextBox, DatePicker, NumericTextBox, DropDownList |
| Spotlight list | Yes | Yes | No | Grid |
| Spotlight add / edit | Yes | Yes | No | DropDownList, TextBox |
| Resource Center publishing / public pages | Not in located Web source | Yes, previous task | Web parity blocked | Unknown until source located |

The existing NewWeb insights implementation uses a generic grid where the reference contains numerous charts. This is a substantive parity gap, not a completed migration. NewWeb currently has no Syncfusion charts dependency in package.json. Referral discount controls also need comparison: reference percentages use TextBox while NewWeb uses NumericTextBox.

## Reference dependency paths

- `src/app/pages/components/operations/operations.component.{ts,html,css}`: insight tabs, filters, chart configuration, SQL queries, account context, community scope.
- `operations-routing.module.ts`, `operations.module.ts`: page routes and component dependencies.
- `refferral-programlist/`, `add-edit-refferral-program/`: referral workflows.
- `Spotlight/spotlightlist/`, `Spotlight/add-edit-spotlight/`: spotlight workflows.
- `src/app/guards/operations.guard.ts`: staff access requires access_operations or access_community; nonstaff redirect to individual dashboard.
- `src/app/services/refferal-program.service.ts`, `spotlight.service.ts`, `sql.service.ts`, `subscription.service.ts`, `community.service.ts`: backend dependencies.
- `src/app/common/api-path.ts`: endpoint builders; AuthenticationService and Account supply credentials and scope.
- Shared search, form validators, date modifier and navigation dependencies require full tracing against the confirmed revision.

## Confirmed endpoint mappings

Paths are relative to the configured API base URL.

| Page | Reference service → NewWeb service | Method | Endpoint |
|---|---|---|---|
| Referral list | RefferalProgramService → OperationsService | GET | /referral/program |
| Referral add | RefferalProgramService → OperationsService | POST | /referral/program |
| Referral edit | RefferalProgramService → OperationsService | PUT | /referral/program/{programId} |
| Referral delete | RefferalProgramService → OperationsService | DELETE | /referral/program/{programId} |
| Spotlight list | SpotlightService → OperationsService | GET | /give/spotlight |
| Spotlight add | SpotlightService → OperationsService | POST | /give/spotlight |
| Spotlight edit | SpotlightService → OperationsService | PUT | /give/spotlight/{spotlightId} |
| Spotlight delete | SpotlightService → OperationsService | DELETE | /give/spotlight/{spotlightId} |

Resource Center endpoints currently in NewWeb: GET /resources/manage, GET /resources/manage/{id}, POST /resources/assets, POST /resources/articles, PUT and DELETE /resources/articles/{id}, POST /resources/articles/{id}/publish and /unpublish. These are evidence of the existing NewWeb implementation, not a discovered Web implementation.

## Existing routes

- /operations
- /operations/add
- /operations/edit/:programId
- /operations/spotlight/add
- /operations/spotlight/edit/:spotlightId
- /operations/resources (NewWeb publishing)
- /resources/manage → /operations/resources (NewWeb alias)

## Verification status

No application code changed in this analysis pass. No backend or Web modifications. Builds and functional verification for the requested migration are pending; earlier Resource Center checks do not establish full Operations parity. Source selection must be resolved before claiming an authoritative complete inventory or implementing against it.
