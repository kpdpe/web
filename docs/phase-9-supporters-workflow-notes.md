# Phase 9 Notes: Supporters / CRM Workflow Foundation

## Implemented

- Replaced `/dashboard/supporters` placeholder with a real lazy-loaded supporters page.
- Added read-only CRM visibility for:
  - supporter contact count
  - contact groups
  - email opt-in count
  - supporter name, email, phone, preference, status, and last contact date
- Added graceful empty states for accounts with no returned contacts or groups.
- Added responsive supporter group cards and horizontally scrollable contact table for mobile widths.
- Added typed CRM service methods:
  - `getDonorContacts`
  - `getDonorContact`
  - `getDonorContactGroups`
- Added centralized CRM endpoint keys:
  - `donorContacts`
  - `donorContact`
  - `donorContactGroups`
- Added tests for the CRM request payloads.

## Backend Contracts Identified

- `scanpay_get_donor_contacts`
  - request: `account_id`
- `scanpay_get_donor_contact`
  - request: `account_id`, `contact_id`
- `scanpay_get_donor_contact_groups`
  - request: `account_id`, optional `group_type`

## Files Changed

- `src/app/app.routes.ts`
- `src/app/core/config/app-environment.ts`
- `src/app/core/workspace/workspace-api.service.spec.ts`
- `src/app/core/workspace/workspace-api.service.ts`
- `src/app/features/workspace/supporters.page.ts`
- `src/environments/environment.prod.ts`
- `src/environments/environment.ts`
- `src/styles.css`
- `docs/phase-9-supporters-workflow-notes.md`

## Verification

- Unit tests: passed, 7 files and 20 tests.
- Production build: passed.

## Still Open

- Confirm the exact API Gateway route aliases for the CRM read endpoints.
- Migrate add/import/update/remove supporter workflows only after write contracts and validation rules are confirmed.
- Add contact detail page after confirming which fields should be editable versus read-only in the clean rebuild.
