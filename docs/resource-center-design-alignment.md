# Resource Center Operations styling

The Resource Center publishing editor uses the Web repository's `origin/develop` Operations patterns, read directly from the referral list and the referral/spotlight forms. Web is unchanged.

- Operations shell and sidebar remain the page's navigation and banner.
- Resource list: Syncfusion Grid, matching Operations grids, with search, sorting, paging, title/format/category/status columns and an edit action.
- Forms: Syncfusion TextBox (including multiline fields) and DropDownList, matching Web's add/edit forms.
- Actions: existing Operations `custom-btn`, `addstoreBtn`, `greenBtn`, `lightBtn`, and `pinkBtn` styles; existing form labels and table panels.
- File selection remains native, as used by Web campaign and CRM upload forms. Existing HTML extraction, PDF uploads, limits, API contracts and publisher permissions are preserved.
- Component CSS is limited to layout, responsive stacking, file previews and spacing. The former standalone hero, custom resource cards, input borders and color palette have been removed.

Verification: browser checked at desktop (1440px), tablet (928px), and mobile (390px); grid search filters real API records and edit opens the saved resource. Production build and Resource Center service checks are recorded in `resource-center-style-build.log` and `resource-center-style-tests.log`.

This change aligns the newly created publishing page. It does not claim completion of the wider Operations Insights migration inventory.
