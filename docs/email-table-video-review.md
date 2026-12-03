# Email table video review — December 2, 2026

Reviewed the supplied approximately 70-second recording of HurttDemo on stage and the accompanying Drafts screenshot.

## Observations

- Around 00:10, Scheduled uses the legacy Scheduled Date/To layout and reports 95 items.
- Around 00:20, Drafts introduces the catalog summary: 24 drafts, 2 scheduled, and 195 sent. Duplicate actions appear as blank squares.
- Around 00:25, Scheduled now uses Last updated/Email name and shows two rows.
- Around 01:00, Scheduled shows the older columns and no records while the summary still shows two scheduled emails.

## Confirmed code defects and local repair

The initial Scheduled/Sent/Automatic requests bypassed capability discovery. Visiting Drafts or All Emails enabled the communications catalog, changing later requests and response interpretation. The repair resolves capabilities through one shared loader before choosing the appropriate endpoint on every email view. Legacy backends and read-only support endpoints remain supported. Failed discovery is an error, not a silent fallback to another dataset.

The grid instance was keyed only by tab, although capability discovery can change its columns and paging mode asynchronously. The key now includes catalog state so Syncfusion recreates the grid for that schema transition. Returning through the sidebar also resets the catalog cursor rather than reusing another view's page.

The bundled Bootstrap icon stylesheet does not define `bi-copy`; it does define `bi-files`. Duplicate and Reuse now use that installed icon and the shared compact grid-action style. Capability discovery populates the draft action permissions, and Duplicate works for draft rows in All Emails as well as Drafts. Failed requests no longer show the successful empty-state invitation to create a first email.

## Recommendation and limits

Validation: all 31 focused CRM UI/state regression tests pass. The optimized stage build succeeds, with bundle-size and third-party CommonJS warnings. Shared platform UI, component-file, workflow-action, button-presentation, control-flow, hosted-environment checks, and `git diff --check` pass. Authenticated desktop/mobile browser acceptance remains outstanding.

Release this frontend correction to stage first, then replay initial entry, Drafts → Scheduled, Automatic → Scheduled, sidebar return, rapid tab switching, and paging in the authenticated HurttDemo account. Verify desktop and narrow-width scrolling and icons. Follow repository release rules before deployment.

Do not treat 95 versus 2 as proof that 93 records were deleted. The recording shows different endpoints and layouts; it does not reveal their payloads or establish which legacy statuses belong in the current Scheduled filter. If a known pending schedule is still missing after the frontend fix, compare its ID/status against the catalog response and check catalog indexing completeness before proposing a backend repair.

The changes are frontend-only. No Lambda build/deployment is required by this patch. No deployment or live record modification was performed. Automated state tests do not replace authenticated browser acceptance.
