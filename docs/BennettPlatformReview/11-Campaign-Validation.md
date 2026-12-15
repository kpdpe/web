# Campaign investigation and controlled browser validation

December 12, 2026 · Web2.0 application revision 0a31f33. This updates the two campaign findings in [10](10-Controlled-P0-Validation.md). No application behavior changed in this investigation.

## December 12 follow-up · Frequency correction

This update supersedes the weekly reproduction below. The editor now separates one-time suggestions from all recurring intervals in the save payload, guided preview and recommendation display. The original source index remains available for editing. No payment, schedule or intake persistence change was made.

- 143 focused Angular checks passed across seven suites, including legacy daily and quarterly data. Those two values were not added to the frequency picker.
- The local Edge rehearsal passed for one-time, weekly, every two weeks, the 1st and 16th, monthly, annual and all six together. Two amounts per frequency retained their IDs, descriptions, amounts and order in the campaign update. The normal rehearsal also passed. The development build and shared UI and component checks passed.
- Run the browser command below with --frequencies for the full matrix or --weekly for the original case. The requests are intercepted. Hosted storage, public checkout, payment scheduling and existing commitments were not exercised.

## Original investigation

The two original failures came from test setup. The revised campaign remediation, campaign context and rendered question toggle suites passed 55 of 55 checks without the previous router errors. Shared UI and component checks passed. The browser suite passed twice with simulated services. A separate weekly amount diagnostic failed twice. Keep the weekly case open.

| Case | Evidence | Conclusion |
|---|---|---|
| Giving settings on edit | The old case used tiered and bare numeric amounts. PlatformLibrary ebb5710f AIModel/AIParameterExtractionService.cs lists one_time, recurring and both. DataModel/Business Objects/CampaignDetail.cs and DataModel/AI/Journey/DonationTier.cs describe structured tiers. QRCodeAPICreateCampaignQRCode/Function.cs at 44a2ca6 recognizes those three models. | Verify all three using structured amounts with order and description. A historical tiered input with no buttons still normalizes to null. No production records were inspected to establish whether such data exists. |
| Short link fallback | The first successful publish sets campaignId. Calling handleSaveSuccess again on that same instance runs the existing-record branch, which returns to management before looking up links. | Separate instances now test short and full URLs. A third case asserts update navigation and no new lookup. The test router recognizes the management route. |
| Weekly recurrence | With weekly as the sole enabled interval and a $35 suggestion, a name edit submitted giving_model recurring with donation_tiers empty. | Reproduced at the request boundary. Verify the intended update contract before changing the editor. |

## Browser coverage

A development build ran in headless Edge behind a loopback-only server. Playwright intercepted API requests, blocked external browser requests and used synthetic records. Real Angular controls, routing, HTTP serialization and displayed links ran against an in-memory responder.

- Desktop at 1440 × 1000. Expert Save Draft sent false. Two fresh publishes sent true and rendered the expected short link or fallback. Updating one record under all three supported giving models preserved the tested one-time and monthly tier objects and visibility.
- Mobile at 390 × 844. Edited a private draft, reopened it, checked the new name, then explicitly enabled web visibility. The update used the existing ID with no duplicate create.
- The CRM file input rejected duplicate headers without an import request. Legacy 18-column and current 21-column files reached the mock unchanged with lowercase and spaced uppercase email headers. The UI matched synthetic completion messages to the correct import reference.
- With a simulated one-hour session, the editor remained usable after 11 simulated minutes. Advancing to expiry cleared the session and redirected to login. This does not establish the actual Cognito lifetime or explain Bennett’s specific logout.

## Weekly finding and release gate

In campaign-edit.page.ts, restoreGivingFromIntake maps enabled interval amounts to tiers. activeDonationTiers treats only monthly as recurring. The guided card uses a similar predicate, and campaign-giving.component.html renders one-time and monthly groups. For the weekly probe, expected one weekly $35 tier in the outgoing PUT and observed an empty list. QRCodeAPIUpdateCampaignQRCode delegates to QRCodeMaker.UpdateCampaignQRCodeAsync. The reviewed maker showed no direct tier or intake settings write. A missing tier in the request does not establish a persisted loss.

Before changing runtime behavior, confirm which endpoint owns interval changes. Compare the intake read before and after an unrelated name edit and inspect public checkout in an isolated integrated environment. Include weekly, every two weeks, twice monthly, monthly, annual and mixed configurations. Preserve order, amount IDs, recommendations, descriptions and existing commitments. Do not replace the intake editor with a second interval manager.

## Repeat locally

Use Web2.0 with its installed dependencies, Playwright and Edge. Set PLAYWRIGHT_MODULE to the installed Playwright module path if it is outside normal module resolution. WEB_BUILD can point to an alternate development browser directory. Run from the repository root.

```powershell
node node_modules/@angular/cli/bin/ng.js build --configuration development --source-map=false
node verification/bennett-campaign-browser.cjs
node verification/bennett-campaign-browser.cjs --weekly
```

The last command reproduced the missing weekly amount before the correction and now passes. No hosted API, real storage, delivery, processor, payout, public checkout or production authentication was exercised. The remaining integrated gates from 10 are still open.
