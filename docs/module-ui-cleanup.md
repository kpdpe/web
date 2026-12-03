# Module UI cleanup — September 16, 2026

## Scope

Reviewed the 29 feature modules (57 component files) in NewWeb using the existing Web management design and installed Syncfusion controls. This pass updates shared presentation and navigation; backend workflows and production deployment are outside this cleanup.

## Changes

- Load the missing Syncfusion checkbox and masked-textbox themes alongside the existing component themes.
- Restore Syncfusion input/icon flex layout: dropdown arrows stay beside inputs, text fields fit their containers, multiline inputs resize vertically.
- Align management hero columns, white title contrast, action spacing, field labels, focus outlines and table scrolling.
- Keep sidebar and content beside each other at tablet/desktop widths. On phones, remove fixed sidebar heights and excess nested form gutters, expand navigation to available width, and use compact icons.
- Add missing sidebar section labels to Campaign and Staff pages, Auction landing/edit/item pages, CRM edit/contact activity, Class pickup detail, Raffle prize/promotion/winner pages, and Store attribute/item/promotion editors. Match the sections used by their management landing pages.
- Add an accessible main heading to AI Assistant.

## Browser coverage

Checks used the local preview at port 4310. Desktop: 1440 × 1000. Mobile: 390 × 844. Tablet: the normal preview viewport (approximately 928px), with CRM editor visually verified after fixing content wrapping.

| Area | Routes checked |
| --- | --- |
| Management modules | Campaign, Store, Event, Auction, Raffle, Class, CRM, Community, Reporting, Staff, Account, Personalization, Home Page Configuration, Individual Dashboard, AI Assistant, Management Console |
| Main add forms | Campaign, Store, Event, Auction, Raffle, Class, Staff Member, CRM Contact |
| Operations regression | Resource Center |
| Public modules | Home, Solutions, Pricing, Partners, Resources, Spotlight, About, Contact |
| Authentication and legal | Login, Register, Privacy Policy, Data Deletion Policy, Terms of Service |

All listed landing routes and main add forms were inspected for page-level horizontal overflow at desktop/mobile widths; none was found. Representative screenshots were reviewed for Store inputs/mobile gutters, CRM form columns/section headings, and Management Console mobile layout. Management roots and representative add forms were checked again after the responsive overrides.

This is presentation coverage, not exhaustive business-flow testing. Existing-record detail pages without a selected record were source-reviewed and template-compiled; no live records, uploads, messages, purchases or publishing actions were submitted during this pass. Public pages retain their existing public-site design. Workspace redirects to Management Console; post-login module configuration is covered by source inventory rather than a separate standalone route.

## Validation

- Production Angular build succeeds. The initial bundle remains above the 2.50 MB warning budget (approximately 2.83 MB), below the configured error threshold.
- Full unit suite: 13 files, 51 tests pass.
- Git whitespace validation passes.
- Local preview only; not deployed.
