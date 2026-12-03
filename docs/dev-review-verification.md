# DEV verification — 29 November 2026

Verified through local app http://127.0.0.1:4318 against DEV.

## Deployment

Read-only AWS alias check: scanpay_send_group_emails / gany_dev / us-east-1 points to version 86. No deployment performed in this verification pass.

## Verified in browser

- Existing draft restores and saves successfully; existing designed editor and common review remain in use.
- Group picker loads 15 groups; small test group resolves to four eligible contacts; eligible inspection returns four records.
- All-contact review resolves 32 eligible contacts, 1,086 exclusions and one duplicate, from 1,119 contacts.
- New backend allowance appears (4,889 at time of verification).
- Excluded-contact inspection returns actual not-subscribed reasons, anonymous unavailable contacts, and successive 50-row pages.
- Send-now/schedule switch updates delivery summary; organization time zone displayed; missing schedule date validation shown; advanced audience selection retains legacy dynamic setting.
- Test panel opens with empty recipient and disabled Send test email; no test sent.
- Mobile 390x844 viewport: document clientWidth and scrollWidth both 375; compact step indicator, advanced controls, test panel and footer visually inspected. Viewport override reset.
- Verification draft saved with AI Test Group (four contacts), send-now mode. No send/schedule/automation submitted. Temporary verification tabs closed; existing user tabs left intact.

## Local fixes discovered during verification

- Recipient step now preserves the correct eligible/excluded list label and exclusion reason when returning from review; Inspect recipients explicitly requests eligible results.
- Audience mode change sets the selected form value before reloading groups, avoiding a Syncfusion event-ordering race that could show an empty group list after switching from All contacts.

Files: src/app/features/crm/crm-edit.page.ts, crm-edit.page.html, crm-template-editor.spec.ts.

Validation: focused CRM suite 115 tests passed, including new audience event-order regression. Angular development compilation succeeded. Shared button/platform UI audits and git diff --check passed.

## Boundaries

No actual email was sent and no schedule or automation activated. Successful-send receipts, uncertain-submission reconciliation, timeout recovery, restricted-plan states and eventual inbox delivery were not exercised end-to-end against DEV; their previous automated coverage remains the evidence. This report does not claim those live outcomes were verified.

Lambda build/deploy list for this verification pass: NONE. The two fixes are frontend-only and remain local. No backend source changes or production changes.
