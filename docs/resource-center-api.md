# Resource Center API integration

The Resource Center uses the existing GiveAnywhere REST API `6op50ujgu6` through
the site's configured custom-domain base URL. Development and preview use
`https://api.gogiveanywhere.com/dev`; production uses `/prod` on the same domain.

| Website behavior | Endpoint |
| --- | --- |
| All resources and format collections | GET /resources |
| Articles and blog subtype | GET /resources/articles |
| Category dropdown | GET /resources/categories |
| Featured resources | GET /resources/featured |
| Search | GET /resources/search?q=... |
| FAQs | GET /resources/faqs |
| Article details | GET /resources/articles/{content_id} |

Article links include the stable ID and readable slug:
`/resources/read/{content_id}/{slug}`. Older `/resources/{slug}` links resolve
against the published catalog before fetching the ID-based detail endpoint.
Collection routes are registered before the legacy slug route.

Categories come from the live catalog. Blogs use `type=article` with
`article_type=blog`. Filters live in the URL; search submissions preserve existing
campaign/referral query parameters. Underscore API content types normalize to the
site's existing format names. Bodies render as text with preserved line breaks.

Empty results show an empty state. API failures show a retry button. Published
resource lists never fall back to sample marketing content. The unused testimonial
service remains unchanged because no testimonial endpoint was added in this API
rollout. No administrative editor or write controls are introduced here.

## API compatibility fixes

Browser verification exposed missing response CORS on GET `/resources` and
`/resources/articles`, plus those integrations being pinned to `gany_dev` in
production. The API's `enable-resource-browser-lists.py` script corrects those two
integrations using the ResourceCenterRoutes Lambda and `${stageVariables.runwayAlias}`.
URLs, resource IDs, public authentication, and array payloads remain intact.
New list mappings whitelist filters and always exclude drafts. API deployment
audit files are in PlatformResourceCenterAPI's artifacts directory.

## Verification

```sh
pnpm exec ng test --watch=false --include=src/app/core/resource-center/resource-center.service.spec.ts --include=src/app/features/resources/resources.page.spec.ts
pnpm exec ng build --configuration preview
pnpm exec ng build --configuration production
```

NewWeb source/build output must be released through its normal website deployment
process. Updating the API does not publish this frontend automatically.
