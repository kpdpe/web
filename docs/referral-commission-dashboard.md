# Referral commission dashboard

The dashboard is available at `/operations/commissions`, and in Operations Management → Platform Management → Referral Commission Dashboard. It reuses the account header, module routing, Operations guard, shared global styles, and Syncfusion controls.

## Source and ownership

The Web `origin/develop` Operations page owns referral program management. Its commission endpoints are account-scoped (`/{accountid}/referral/commissions`). They cannot provide platform totals. The new read-only API belongs to PlatformReferralAPI, with its read service in the existing PlatformLibrary/ReferralModel library. This additive route is the required structural change; existing account APIs and referral editing remain intact.

Source tracing covered the Web Operations router/navigation, account referral API paths, Web2.0 Operations access service/guard and program service, and backend commission/redemption/payout-policy/account persistence models. The legacy commission reader performs record repairs; the platform dashboard deliberately uses a read-only implementation.

## API contract

`GET /operations/referral-commissions?cursor=<encoded continuation>` returns `commissions`, `policies`, `next_cursor`, `as_of`, `time_zone`, and `lookback_days: 180`.

- API Gateway uses the existing Cognito authorizer and Lambda proxy integration. Identity comes exclusively from `requestContext.authorizer.claims.sub` and verified groups.
- Platform operators and authorized staff/owners of designated platform organizations can read financial data. Content-editor group membership alone is insufficient.
- Every page rechecks access. Dynamo reads are restricted to the Lambda alias's runway, including joined metadata. No browser-supplied account or environment selects scope.
- Each request scans at most 250 commission records, then batch-loads only names, type, payout state, and linked policy fields. Every Dynamo continuation is returned, including empty filtered pages. Unprocessed batch keys are retried with bounded backoff.
- The client follows all pages, checks a consistent cutoff/time zone, and publishes totals only at completion. Repeated cursors, malformed responses, failed pages, and more than 500 continuation pages produce an error, never partial balances.
- The 180-day source window supports 30/60/90-day filters and an equally long previous earning period. The cutoff is stable across pages; this is not a transactional snapshot of status changes during a scan.
- This implementation uses the existing table without a new index. At high volume, add an environment/date reporting index or materialized aggregate rather than raising the client page bound indefinitely.
- Currency is explicit and filtered before aggregation. Reversed, cancelled, and unknown states do not contribute to earned balances. Other existing earning states remain visible in the ledger and lifecycle.
- Dates use the Operations organization/account's configured IANA zone. Missing/invalid configuration is surfaced; browser time zones are not substituted. Exported timestamps are explicitly UTC.
- Review Payouts shows commission allocations and failures, not an executable payment batch. Policy review shows policies linked to loaded records and links to existing referral program management. No payouts or policy writes are introduced.
- Sample preview is opt-in, labeled, and disconnected from mutations. CSV filenames and contents distinguish sample exports.

## Backend files and deployment

- `PlatformReferralAPI/ReferralAPIGetPlatformCommissions`: Lambda handler/project, deployment defaults and `platform-commissions.template.yaml`.
- `PlatformLibrary/ReferralModel/PlatformCommissionDashboard.cs`: scoped, paginated read implementation and DTOs.
- `PlatformLibrary/tests/PlatformCommissionChecks`: isolated backend checks; no AWS calls.

The infrastructure template attaches a new resource to the **existing** `/operations` resource and existing Cognito authorizer. It defines the Lambda, runway alias, invoke permission, CORS preflight, and a read-only role for the specific Dynamo tables. It takes the existing REST API/resource/authorizer IDs and a versioned Lambda package in S3. It does not deploy an API stage, replace the existing API, or change existing methods. After reviewing and applying the infrastructure change, publish the intended DEV API stage using the existing deployment process. The frontend's development configuration already targets DEV.


API Gateway resolves the Lambda qualifier through `${stageVariables.runwayAlias}`, matching the existing Resource Center API convention. The DEV stage must have `runwayAlias=gany_dev`; PROD must have `runwayAlias=gany_prod`. The same method definition serves both stages. The template creates the DEV alias and stage-scoped invoke permission. The optional `ProductionFunctionVersion` parameter pins `gany_prod` to an explicitly approved published version and creates its PROD-scoped invoke permission; its default is blank for initial DEV-only provisioning. Preserve the pinned version on later stack updates to retain the PROD alias and permission. A PROD frontend build alone does not move the production Lambda alias. Existing stages and variables are not overwritten by this template.
API Gateway was deployed on October 12, 2026 using the existing user-created Lambda aliases (both version 1). REST API 6op50ujgu6 now has resource 7q95pv; DEV deployment n2nu7x and PROD deployment v62ytt. GET uses the existing Cognito authorizer waut26 and the runwayAlias stage variable. Alias-scoped Lambda invocation permissions and OPTIONS CORS were added. Public DEV and PROD smoke checks returned OPTIONS 200 and unauthenticated GET 401. Authenticated financial-data retrieval remains unverified. No payments or production data were changed. This deployment used the AWS CLI against existing resources; the CloudFormation template was not applied and would require resource import/adaptation before future use.

## Verification

- Angular development build, dev-server compilation, and production build passed. Production initial assets total 3.04 MB, above the 2.50 MB warning threshold and below the 3.10 MB error threshold. Existing component-style and CommonJS warnings remain; no build budgets were relaxed.
- All 11 focused Angular tests passed, including the existing Operations request-lifecycle regression. The standalone 10-test dashboard suite also passed. Tests cover balances, distinct partners, combined filters, date boundaries, currency isolation, reversed money, safe CSV output, complete pagination, repeated cursors, changing cutoffs, malformed amounts, business failures, and missing time zones.
- Backend build and Release publish passed. Fourteen isolated checks cover authorization, environment isolation, cutoff/cursor behavior, mapping, independent attention flags, settled records, bounded pages, and metadata fallback.
- Required global UI/component/control-flow checks passed.
- The default Angular test compilation encountered existing sponsorship tests referencing a removed `eventId`; the unrelated sponsorship changes were not modified. A focused configuration is provided for the Operations tests.
- Browser visual verification is blocked: the available in-app browser crashed/timed out before navigation. Desktop/mobile visual parity, keyboard interaction, and scrollbar reachability therefore remain unverified. Responsive CSS and internally scrollable Syncfusion grids are implemented, but build/static checks are not visual evidence.

Commands:

```powershell
node node_modules/@angular/cli/bin/ng.js build --configuration development
node node_modules/vitest/vitest.mjs run src/app/features/operations/commission-dashboard.model.spec.ts src/app/features/operations/commission-dashboard.api.spec.ts --config vitest.commissions.config.mjs
node node_modules/@angular/cli/bin/ng.js test --watch=false --ts-config tsconfig.commissions.spec.json --include=src/app/features/operations/operations.page.spec.ts --include=src/app/features/operations/commission-dashboard.api.spec.ts --include=src/app/features/operations/commission-dashboard.model.spec.ts
node tools/check-platform-ui.cjs
node tools/check-component-files.cjs
node tools/check-control-flow.cjs
dotnet build E:/GiveAnywhere/Platform/PlatformReferralAPI/ReferralAPIGetPlatformCommissions/GetPlatformCommissions.csproj
dotnet run --project E:/GiveAnywhere/Platform/PlatformLibrary/tests/PlatformCommissionChecks/PlatformCommissionChecks.csproj
```



