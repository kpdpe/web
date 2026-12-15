# Production Readiness Test Plan

GiveAnywhere · Phase 1 · December 12, 2026

## Evidence from this review

Source inspection and isolated Node checks only. No browser session, cloud configuration inspection, load test, payment or send. Local Web2.0 stage 660a08e, CRM c8c2f95, Intake stage be38ccb and WhiteLabel stage 8af6d9c are reference points. Intake helper and WhiteLabel routing files matched stage when compared to local checkouts. Other service evidence comes from local source including AI e4870d4, Payment 88c195b and Notification 204487a. References do not certify a deployed bundle. Existing tests listed in 04 were located, not run.

The following read-only probe ran in PowerShell from the Web2.0 stage checkout with local TypeScript. Angular dependencies are stubbed. This exercises pure functions only.

```powershell
@'
const ts=require('E:/GiveAnywhere/WebApps/Web2.0/node_modules/typescript'),fs=require('fs');
function read(path){const e={};new Function('exports','require',ts.transpile(fs.readFileSync(path,'utf8'),{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}))(e,()=>({}));return e}
const csv=read('src/app/features/crm/crm-contact-csv.ts');
for(const h of ['Email','email','EMAIL','Email,Email']){try{csv.validateContactCsv(h+'\na@example.invalid');console.log(h,'accepted')}catch(e){console.log(h,e.message)}}
console.log(csv.CONTACT_EXPORT_COLUMNS.length);
const q=read('E:/GiveAnywhere/WebApps/Intake2.0/src/app/shared/additional-information.ts');
console.log([true,false,true,false,true].map(enabled=>q.activeQuestions({enabled:true,version:'1',fields:[{enabled,datafield_id:'q',type:'Text',label:'Test',required:true,display_order:0}]}).length));
const d=read('src/app/shared/intake-editor/donation-intervals.ts');
let a={interval:'monthly',amounts:[75,20].map((amount,i)=>({id:String(i),amount,display_order:i,description:'test'})),default_amount_id:'1',recommended_amount_id:'0',allow_custom_amount:true};
console.log(d.givingFrequencies.length,d.intervalConfigurationsMatch([a],[{...a,amounts:[...a.amounts].reverse()}]),d.intervalConfigurationsMatch([a],[{...a,amounts:a.amounts.map(x=>({...x,display_order:1-x.display_order}))}]))
'@ | node
```

Observed Email accepted, email and EMAIL rejected as missing, duplicate Email accepted by helper, export count 18. The API reader uses OrdinalIgnoreCase and rejects duplicate headers by inspection. Visibility counts 1,0,1,0,1. Six choices, comparison true on reversed array and false on changed display order. These results do not establish the original CSV contents, API execution, visual order, persistence or payment success.

## Proposed execution after approval

Use existing Angular specs and .NET check projects in 04. For every section in 02 capture build, environment, actor, plan, fixture, expected and observed output, redacted request reference, timing, screenshot where useful and owner. Start fresh and repeat with restored state. A missing prerequisite means blocked. Require repeatable pass, no unapproved side effects and triage of every discrepancy.

1. **Isolation and authorization.** Two synthetic organizations with similar labels, separate environments, admin, restricted staff, Operations with and without elevated support, public visitor and expired session. Exercise own and foreign contacts, donations, templates, assets, AI context, reporting, processor configuration and programs through supported test clients. Denials must return no protected data or writes. Repeat after role and plan changes and context switches. Include cache, cursor and export boundaries.
2. **A–C and N–O.** Compare UI state, serialized request, persisted read, fresh public view and cached view for each change. Test required and optional questions including amount conditions. Exercise profile, campaign, event, store, auction, raffle, workshop, Stories, Community and Resources uploads with valid, oversized, unsupported, interrupted, expired and denied fixtures. Check signed URL only where used, CORS, object ownership, progress, failure recovery and CDN replacement. Walk home, General Fund and all published channels in both directions. Include direct links. Inspect keyboard focus, mobile layout and branding. Run shared UI and component checks on later UI changes.
3. **Fundraising regression.** Compare old and new drafts, published edits, AI journeys, General Fund, store checkout, event sponsorship quantities, auction, raffle and workshop registration. Use WhiteLabel pages/shop/new-checkout and pages/event/new-event-checkout specs, sponsorship-dedup.spec.ts and class, raffle and auction checkout specs. Reconcile items, totals, recurring schedule and duplicate submission prevention. Check one-time and each recurring setting, nonascending amounts, invalid defaults and custom amounts.
4. **D, G–J.** Exercise UTF-8 BOM, whitespace, quoted commas and newlines, duplicate and blank headers, missing email, malformed rows, partial failure, duplicate organization email, ambiguous match, limit overflow and retry. Reconcile added, updated, rejected and skipped totals against unique identities. Check correction file privacy, status recovery, blank consent, explicit false, existing suppression and absent legacy environment labels. Validate identical filtered IDs across pages, group changes and export. Check restricted support export separately.
5. **E.** Record redacted issue and expiry times, idle policy and clock skew. Work actively past ten minutes and token lifetime, compare idle tab, reload and simultaneous requests. Verify stale failures cannot clear a newer session. Revoked sessions must expire. Never extend configured policy to pass.
6. **F.** Use mocked processor records first, then separately authorized test mode only. Keep donor choice, fund ledger, organization connected account and payout destination distinct. Trace each supported processor including Stripe Connect using fixture identifiers. No real bank changes or money movement. Compare effective dated contract and promo overrides with checkout, receipt, reporting and ledger in minor units. Test coverage on/off, rounding boundaries, retries, partial and full refund and recurring renewal. Reconcile gross less actual fees, reversals and adjustments to net. Require zero unexplained variance.
7. **K–M and R.** Start with disabled egress and simulators. Use only approved isolated recipients later. Check sender identity, SPF, DKIM, DMARC, quotas, reputation, retry, bounce, complaint and unsubscribe. Reject unsafe HTML, out-of-policy URL fetches and unsafe archives using approved fixtures. Verify artifact ownership and deletion, Gmail and Outlook, mobile, tracking images, rewritten links, scheduled edits, cancellation, duplicate callbacks, SMS STOP and expired social connection. Reconcile delivery IDs. Exclude tests from reputation. Never imply arbitrary HTML converts to editable blocks.
8. **P–S.** Replay revoked content, cross-tenant context, unapproved AI output and duplicate engagement events. Confirm explicit approval, budget enforcement, version history, late reversals and attribution denominators.

## Performance protocol

On isolated representative infrastructure seed 2,500, 10,000, 50,000 and 100,000 contacts per tenant, then a larger agreed tier. Include sparse legacy rows, overlap and skewed groups. Compare indexed and fallback paths, common and rare searches, last page, filters, import, bulk membership, recipient selection and export. Warm up and repeat 30 reads per shape at single and agreed concurrent load. Repeat writes on restored fixtures. Record p50/p95, records per second, errors, throttles, requests and examined per result, capacity, cost, browser heap and time to interactive. Check cancellation and complete results against seed manifest. Agree customer-facing budgets before testing. No observed performance figures are available.
