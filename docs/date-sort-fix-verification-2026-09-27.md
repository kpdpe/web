# Shared date-sort crash fix — 2026-09-27

Root cause: Syncfusion Column wraps sortComparer, swaps operands for descending sorts, and invokes the original callback without a bound column context. The previous helper incorrectly expected this.getSortDirection(). Earlier tests bypassed the real wrapper and concealed the error.

Fix: cache a comparer per grid/field, read current sort settings through an explicit grid reference, and let Syncfusion reverse valid timestamps. Compensate missing values only so they stay last in both directions. Dynamic Reporting resolves its ViewChild lazily. All static and dynamic comparer bindings were updated, including CRM and referral tables. APIs, tenant context and data mutations are unchanged.

Verification:
- 94 test files / 693 tests passed. Replaced manually bound comparator tests with actual Syncfusion Column + DataManager integration, covering sort direction changes, stable ties, missing dates, pagination and independent grid contexts.
- Preview build passed with existing size/CommonJS warnings; no budget changes.
- Platform UI and component-file checks passed.
- Local authenticated DEV Campaign list renders 50 records, dated campaigns newest-first and missing dates last.
- Browser verification covers Campaign rendering/default order; every other page was compile/audit verified, not individually browser-tested.
- No deployment, commit, push, or business-data mutation.
