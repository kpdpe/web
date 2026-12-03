# Information page layout standard

Use two equal-width columns on desktop and a single column below 992px. Reuse the global platform-information-grid, platform-information-column, platform-information-section and platform-information-details classes in src/platform-ui.css.

Group related fields into titled sections with consistent borders, padding and spacing. For Auction, place details and a flexible-height Description on the left, Media & Visibility and conditional Location on the right. The left section should align with the bottom of the right column. Use the full section width for image previews and keep upload and removal as separate accessible actions. Put City, State and Zip on one row when space permits. Place Cancel then Save beneath both columns, aligned right.

Use Information in user-facing navigation and headings; preserve route and internal identifiers. Binary settings use accessible Syncfusion switches; preserve bindings and conditional visibility. Adapt sections to the actual channel fields without filler or irrelevant controls. Apply global styles rather than component-specific copies.

The seven-channel rollout below records the implemented scope and validation limits.

## Seven-channel rollout — September 28, 2026

- Home Page: Home Page Details (name, tagline, flexible description), Media & Visibility (video, main image, logo, call-to-action switches). Save spans both columns.
- Campaign: Campaign Details and Media & Visibility in both expert/edit and AI-assisted recommendation modes. Goal and timeframe use Syncfusion switches. Existing validation, conditional fields, AI steps and action bindings retained. Expert Save Draft/Publish actions moved below the two sections.
- Event: Event Details with recurrence and description; Media & Visibility; Location.
- Raffle: Raffle Details and description; Media & Visibility with existing draw/location switches; conditional Location.
- Class: Class Details with schedule, recurrence, instructor, capacity, price and description; Media & Visibility with existing registration switches; Location.
- Store and Auction: existing shared Details/Media sections retained. Auction conditional Location retained.
- User-facing General Information/General Info labels renamed to Information, including remaining team/community labels. Internal routes and identifiers retained. Multi-selection and consent checkboxes retained.

The five newly reorganized templates retain all 290 existing form-group/control, click, upload-selection and submit bindings. Angular development build and shared UI/component checks passed. Authenticated organization desktop/mobile visual verification remains pending: the available browser session is an Individual account and redirects away from channel management. No record saves, uploads or publish actions were performed during this layout change.

Channel regression suite: 15 files / 101 tests passed. Log: C:/Users/Joe/Documents/ChatGPT/Website/individual-migration-review/all-channel-information-tests.log.
