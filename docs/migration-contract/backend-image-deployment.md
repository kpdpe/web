# Backend image deployment

Verified at 2026-10-02T19:04:32.781Z in AWS account 145505076425, us-east-1.

All 15 affected Lambda functions were built in Release/net8.0, published, and deployed to both `gany_dev` and `development`. Both aliases point to the same immutable version for each function. Production aliases and the production API deployment were checked and retained.

## Shared behavior

- Generated images use `image_uri` and the existing File API S3 copy path.
- Local replacements use the existing raw base64 `image` or `base64_image` field. A local replacement clears the generated URI in the shared request policy.
- Event, Raffle, Auction, Class, Store, auction items, raffle prizes, and store items call one shared upload implementation in FileModel.
- Auction item, raffle prize, and store item request models now preserve `image_uri`.
- Store creation forwards the generated URI and places its image under the new store ID.
- The missing `scanpay_update_store_items` source project was restored as a handler using shared StoreManager/StoreOperation logic. It checks ownership of the store and items before updating.
- Store membership validation uses the existing association table, so the same item can remain editable in multiple associated stores.
- Campaign URI support already existed and was preserved; no Campaign Lambda deployment was required.
- AI direct publishing now forwards S3 URIs and local image bytes for Event, Raffle, Auction, and Class drafts, including auction items and raffle prizes. The AI worker was built from committed source plus these seven focused fixes, excluding unrelated local outreach edits.

## Published versions

| Lambda | New version, both DEV aliases | Previous gany_dev | Previous development |
| --- | --- | --- | --- |
| `scanpay_create_ticket_event` | 67 | 65 | 66 |
| `scanpay_update_ticket_event` | 70 | 68 | 69 |
| `scanpay_create_event` | 56 | 54 | 55 |
| `scanpay_update_event` | 55 | 53 | 54 |
| `scanpay_create_class` | 47 | 46 | 46 |
| `scanpay_update_class` | 43 | 42 | 42 |
| `scanpay_create_store` | 52 | 49 | 50 |
| `scanpay_update_store` | 51 | 48 | 49 |
| `scanpay_create_raffle_prize` | 28 | 27 | 27 |
| `scanpay_update_raffle_prize` | 29 | 28 | 28 |
| `scanpay_create_auction_item` | 33 | 32 | 32 |
| `scanpay_update_auction_item` | 35 | 34 | 34 |
| `scanpay_add_store_items` | 50 | 48 | 49 |
| `scanpay_update_store_items` | 33 | 32 | 32 |
| `scanpay_process_chat` | 607 | 606 | 606 |

## Gateway

DEV deployment changed from `koogjy` to `3xrnga` on API `6op50ujgu6`.
Eight root request mappings now forward `image_uri` for Event, Raffle, Auction, and Store create/update operations. Class and item/prize mappings already preserve their nested objects.
The candidate snapshot was compared against the previously deployed DEV routes and integrations before activation. Only the eight intended mapping changes were accepted. Production deployment remains `hail5r`.

## Validation and limits

- 26 backend image contract checks passed, including local replacement precedence, S3 URI validation, JSON serialization, and nested store item updates.
- Eight additional AI publishing image checks passed.
- All 15 deployment packages built successfully. Shared image/channel assembly hashes match across packages.
- Health pings passed on each published version and on both DEV aliases (45 invocations). This uses `system_ping`, which returns before business operations or database registration.
- Live DEV gateway export confirms all eight mapping changes.
- Gateway mapping smoke tests preserved local base64 and S3 URI inputs. Both requests intentionally omitted an account and were rejected before any Event creation.
- No real Event/channel/item records were created. End-to-end record creation and actual S3 image copying remain unverified.
- The restored store-item update function was upgraded from dotnet6 to dotnet8 for the new version. Its older production version remains unchanged.

## Evidence and rollback

The deployment plan captures previous alias versions and revision IDs. Deployment receipts record artifact hashes, new versions, and health results. Build logs and source baselines are retained alongside this report.
To roll back, point each DEV alias to its respective previous version from the table and restore the DEV API stage's deployment ID to `koogjy`. Production does not need a rollback.
## Event 400 follow-up — October 2, 2026

The 12:09 PM PDT failure was traced to Event request c4a711a5-67ef-41a4-81e9-02c7bc42e4e3 and upload request 20ea0fb1-627c-4931-9db9-6041ee9b8fcf. The upload contained a FileReader data:image/...;base64, URL. Convert.FromBase64String rejected its metadata prefix.

The shared ChannelImageSource.NormalizeLocalImage policy now strips image data-URL metadata. ImageManager applies it centrally for every local upload, including older clients. Raw base64 is preserved; generated images continue through the existing S3 URI copy path. No preview URL is fetched.

Deployed scanpay_upload_image version 52 to gany_dev and development (both previously 51). Production gany_prod remains version 51 with its original revision. No frontend deployment or gateway mapping change was made in this follow-up.

Validation: 32 backend regression checks passed, including decoding the exact reported image; version and both DEV alias health checks passed; a live malformed-image probe on development returned the expected validation message before storage. Complete live Event creation remains unverified. Deployment receipt: backend-image-deploy/upload-deployment-receipt.json in the local workspace. Rollback either DEV alias to version 51 if needed.
