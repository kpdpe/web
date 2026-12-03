# CRM Contacts toolbar port

Reference: `GoGiveAnywhere.Web origin/develop`, `crm-contacts.component.ts/html`, CRM service and API path definitions, and the original CSV template.

Required correction: missing export, template download, group multiselect, selection checkboxes and bulk deletion; import previously submitted an empty object without selecting a CSV.

Justified existing structure: retain the standalone shared CRM management page and domain service. Use the existing Syncfusion file picker and shared global styles. Preserve additional existing contact columns and note actions. No route or guard changes. CRM remains organization/staff-only under the existing auth guard; use `organizationIdFor` for tenant routing.

Contracts: CSV import posts `account_id`, `file_content`, and staff `owner_account_id`; returned `Url` receives the selected file with `application/octet-stream`. Export preserves Web's 18 columns and legacy `marrital_status` field. Group filtering posts `group_ids` to `crm/contacts/groups` and deduplicates contacts. Bulk deletion requires at least two selections and confirmation, then sends `contact_ids` in a DELETE body to `crm/contacts`.

Small validation correction: parse quoted CSV fields and reject each populated record lacking Email, instead of the source's naive comma split and check for any populated email. Send original CSV unchanged.

Visual limitation: localhost redirects to login in the available browser session. Authenticated desktop/mobile screenshots and live DEV import/delete persistence are not verified. Responsive global rules wrap actions and stack the filter/search controls at mobile widths; this is not a claim of visual parity.
