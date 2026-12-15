# Original email starter designs

The Browse Templates gallery includes twelve original GiveAnywhere starter designs, organized into six visual families. They use the existing structured email document model and backend table renderer, not copied Mailchimp HTML. Blocks remain editable. Paired columns use the renderer's mobile stacking behavior.

| Design | Purpose |
|---|---|
| A Place for You | Welcome |
| Because of You | Thank you |
| The Next Good Thing | Fundraising appeal |
| Gather for Good | Event invitation |
| Learn Together | Workshop |
| Good in Motion | Progress update |
| Something Worth Sharing | Announcement |
| The Community Edit | Newsletter |
| A Steady Kind of Good | Donor engagement |
| Partners in Possibility | Sponsorship |
| See You Soon | Event reminder |
| Bring Your Spark | Volunteer invitation |

Definitions and construction live in `src/app/shared/email-builder/email-template-presets.ts`. Every selection creates fresh block IDs. Each preset includes subject, preheader, category and design-family metadata. Content prompts must be edited before sending. Organization identity, branding and unsubscribe remain owned by the existing server wrapper. Resource actions require an authorized campaign, event or workshop selection; templates never invent destination links, dates, amounts or recipient gift histories.

## Tracking contract

Do not embed a tracking image or recipient identifier in a reusable design. `EmailTrackingRenderer.RequireReusableContent` rejects these. The existing notification sender calls `EmailTrackingRenderer.EnsureTrackingPixel` on final HTML using the internal delivery record. It inserts exactly one GiveAnywhere 1x1 pixel when engagement tracking is enabled, the message is not a test, and open tracking is not restricted. Reprocessing removes prior pixels before inserting the current one. Disabled/restricted/test messages have none.

`SES_ENGAGEMENT_TRACKING_ENABLED` must be `true` in the deployed sender configuration to enable this path. On 2026-11-21, `scanpay_process_email:gany_dev` resolved to version 65 with this setting unset. Consequently these designs are compatible with the tracking implementation, but stage open tracking was not certified active. Review/deploy the current sender implementation and configuration before an authorized delivery test. Pixels measure image requests and are not proof a person read the email. Click, delivery, bounce and conversion metrics rely on their existing separate paths.

## Validation

- 91 frontend template/editor tests passed.
- All twelve exported documents rendered through the actual backend renderer.
- 72 offline assertions covered reusable content and eligible, repeated, disabled, test and restricted pixel handling. No mail was sent.
- Offline review HTML uses clearly labeled sample resources and an example organization; those sample values are not stored in the presets.
- No email-client screenshot matrix or live inbox delivery was performed.
