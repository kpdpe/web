# Resource Center promotion

The development Resource Center grid has a publish-style upload arrow beside Edit in the Action column. Its label is **Promote to Production (creates a draft)**. Archived records are disabled. The action uses the saved row; unsaved changes to that resource must be saved first. A confirmation explains that promotion does not publish.

## Behavior

- POST `/resources/articles/{articleid}/promote` requires the existing Resource Center editor Cognito group and the `dev` Lambda alias. Environment/operation/claims are set by the Gateway mapping, not client body fields.
- Copies the saved metadata, HTML, PDF, cover and uploaded embedded images from the configured content bucket. Both absolute and relative HTML/CSS asset references and srcset references are rewritten to production copies. Other externally hosted links stay external; the server never fetches arbitrary URLs.
- New production records are drafts with no publication timestamp. Related development content IDs and canonical URLs are cleared for production review.
- Records retain `PromotionSourceID` and `PromotionSourceRevision` through production edits. The SHA-256 snapshot identity is stable across attribute ordering and repeated requests.
- The same revision returns its existing production copy, even if a reviewer has edited or published it. A changed source revision creates a new draft; it never silently overwrites or unpublishes an earlier release. Reviewers should archive a superseded release when intentionally publishing a replacement.
- Source uploads and existing URLs remain unchanged. Production copies use `resource-center/prod/{promotion-id}/{attempt-id}/{document-id}/asset.ext`, making them independent of source files and concurrent attempts.
- Maximum 50 copied assets, 3 MiB per asset, 20 MiB total. Unsupported/missing dependencies fail the promotion. The target resource is committed only after all assets and document records succeed. Failed attempts may leave unreferenced objects; no production content points at partial copies.

## Release and verification

- Both `gany_dev` and `gany_prod` ResourceCenterRoutes aliases now use version 4. API deployment `obefvn` supplies development promotion; production deployment `3u61cd` supplies management/review routes. Rollback state is under the backend's `artifacts/resource-promotion-dev` and `artifacts/resource-promotion-production-review` directories.
- Production release script compares the complete exported dev/prod API definitions and refuses differences outside the listed Resource Center publishing paths. Cognito memberships and Lambda IAM roles were not changed.
- Backend: 73 checks including promotion copying, rewritten HTML/CSS/srcset URLs, deduplication, revision identity, existing production edits, wrong environment, unknown hosts and failed-copy behavior.
- Frontend: 58 tests in 14 files; production build passes with the existing 2.83 MB initial-bundle warning.
- Browser verified both Action column icons and archived-row disabled state in the local preview.
- Deployed Lambda smoke checks verified unauthorized/missing source rejection, production read/review, and the production-side promotion guard. Unauthenticated requests to both stages return 401. No live resource was promoted or published during verification.
- Frontend changes are available in the local preview; the hosted website still needs its normal frontend release.
