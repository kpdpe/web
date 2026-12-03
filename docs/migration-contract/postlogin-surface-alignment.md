# Post-login section surface audit

Updated October 5, 2026 on Web2.0 stage. All edits and builds are local.

The repeatable static scan is `node tools/audit-postlogin-surfaces.cjs --write`. The inventory covers 49 feature templates, including authenticated feature pages and embedded Marketing Emails and Resource Editor content. Public marketing, authentication, unsubscribe, and public invitation templates are excluded. The JSON lists each template's title placements, shared surface delegates, legacy body wrappers, and information-card usage.

Corrections include missing section bars in legacy list/detail/edit screens, Reporting and My Account; one continuous white Information body across channel setup, Details/Media cards and actions; white legacy CRM/list/form wrappers; shared Sponsorship Orders, Campaign Updates and Intake surfaces; and one Downloads heading per tab. Shared CSS supplies 16px body padding, 16px field spacing, 6px label spacing, and a 10px sidebar gap. Public page styles remain scoped out.

The previous transparent Information-card backing exception was superseded by the user's subsequent white-background requests. Individual information cards retain their borders and grouping within the white body. Guided Expert Mode still collapses unused AI workspace height. Sidebar and horizontal tab behavior, loading/errors, validation, actions and grid scrolling remain intact.

Intentional layouts: Management Console uses its existing dashboard groups; AI Assistant retains its conversation workspace. Embedded Marketing Emails and Resource Editor inherit the owning Operations heading instead of adding a duplicate title. Conditional Downloads headings belong either to the parent or the shared component, never both.

Validation: component-file, control-flow and platform UI checks pass, including all 84 grid checks. Numeric Sponsorship package columns now align right. Local development build passes. Static coverage does not certify every authenticated runtime state or desktop/mobile appearance; authenticated visual verification is still pending. No backend changes, deployment, commit or push were performed.