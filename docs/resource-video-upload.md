# Resource Center video uploads

User-requested extension to the existing Resource Center editor, September 24, 2026.

New uploads use the selected resource **Format** (`type`, such as `webinar` or
`newsletter`) and original filename. Article/blog subtype is not the Format field.

| File | S3 key |
|---|---|
| Video recording | `videos/{format}/{filename}` |
| Newsletter HTML | `html-files/{format}/{filename}` |
| PDF download | `downloads/{format}/{filename}` |
| Cover/embedded images | `Images/{format}/{filename}` |

Filename case and spaces are retained; public URLs are escaped. HTML imports retain
the original HTML filename and name extracted images `{html-stem}-image-{n}.{ext}`.
Duplicate paths are rejected with a rename instruction; conditional S3 writes also
prevent concurrent uploads from overwriting each other. Existing legacy files stay
at their current keys and remain readable. Changing Format after upload does not
move existing files; the selected Format determines the path at upload time.
Production promotion retains its independent snapshot paths and copies both old
and new source layouts. Storage buckets are unchanged: videos use `gany-resources`,
while existing HTML/PDF/image uploads use the content bucket.

The editor supports a direct HTTPS video URL or an uploaded MP4, up to 1 GiB.
Uploads use 16 MiB parts, retry each failed part twice, show progress, and support
cancellation. Failed replacements preserve the existing attachment. Saving retains
the video document ID, URL, original filename, and size. Public resource details
render the video with browser controls and the resource cover image as poster.

Use browser-ready H.264/AAC MP4. This change checks the container header; it does
not transcode, inspect codecs, generate thumbnails/captions, or provide adaptive
streaming. Supply captions through a future explicit caption attachment workflow.
Restarting the browser requires starting a new upload. Removing an attachment
unlinks it; it does not delete a shared public file.

## Local preview

From this frontend directory:

```sh
pnpm exec ng build --configuration video-local
node scripts/resource-video-local.cjs
```

Open http://127.0.0.1:4317/local/resource-editor. The local-only build routes all
API requests to a loopback fixture server. It stores test resources and MP4s in
`.tmp/resource-video-local`, supports save/publish/reload and byte-range playback,
and cannot call AWS. Other account and asset-upload actions are not implemented
by this video-specific fixture. Stop its Node process to stop the preview.

The unguarded fixture route and loopback media exception are enabled only by
`environment.video-local.ts`; normal development/production builds retain the
existing authenticated Operations Management route and HTTPS-only media URLs.
Never deploy the video-local build or fixture server publicly.

## AWS backend integration (source prepared, not deployed)

Backend changes are in `PlatformResourceCenterAPI/ResourceCenterAPIRoutes` and the
shared `PlatformLibrary/ResourceCenterModel` and `DataModel` projects.

Three authenticated endpoints under the existing `/resources` API:

| Endpoint | Request | Response |
|---|---|---|
| POST `/videos/start` | `{ video: { filename, size_bytes } }` | `document_id`, `part_size`, `part_urls` |
| POST `/videos/complete` | `{ video: { document_id } }` | uploaded asset metadata |
| POST `/videos/cancel` | `{ video: { document_id } }` | `cancelled` |

Gateway fixes each operation and derives `operator_id` from the verified Cognito
`sub`, never from request JSON. OperationsAccessPolicy gates all three operations.
Completion/cancellation also verify upload ownership and environment. S3 part
count, ordering, individual sizes, total size, content type, and MP4 header are
checked before marking the document ready. Resource saves reject pending or
foreign-environment upload IDs. Promotion copies completed video inside S3 into
an independent production draft.

Before an authorized AWS deployment:

1. Build/package and deploy the routes Lambda; add the three Gateway mappings
   from `scripts/deploy-resource-publishing.py`. Preserve existing Operations
   authorization; use its `--skip-access-setup` option when existing access is
   already configured. This script is dev-only and must not be run for prod.
2. Configure `RESOURCE_VIDEO_BUCKET=gany-resources` and
   `RESOURCE_VIDEO_BASE_URL=https://resources.gogiveanywhere.com` (current defaults).
3. Keep S3 Block Public Access enabled and retain CloudFront OAC read access.
   Add narrowly scoped Lambda S3 permissions for `webinars/dev/*`, plus production
   read/write prefixes for promotion: `s3:PutObject`, `s3:GetObject`,
   `s3:DeleteObject`, `s3:AbortMultipartUpload`, `s3:ListMultipartUploadParts`.
   Include the new `videos/*` object prefix for new uploads. Retain authenticated-write
   protection on `html-files/*`, `downloads/*`, and `Images/*` in the content bucket.
   Existing Document table read/write permissions are required. If using SSE-KMS,
   the relevant KMS permissions must also be configured.
4. Merge a bucket CORS rule allowing PUT from the actual editor origins, with
   required signed-request headers (`*` is suitable for AllowedHeaders). Preserve
   existing rules. No AWS credentials or application auth headers go to S3.
5. Merge S3 lifecycle rules for the new `videos/` and legacy `webinars/` prefixes with
   `AbortIncompleteMultipartUpload: { DaysAfterInitiation: 1 }`. Pending metadata
   records remain for audit; periodic orphan-document cleanup is separate.
6. Verify CloudFront serves `video/mp4` with byte-range requests and test actual
   authorized and unauthorized users, cancellation, and a large multipart video.

CloudFront URLs are public marketing asset links, even for draft resources.
Database publication status controls listing of resources, not access to files.
Local tests do not verify live IAM, CORS, or CloudFront configuration.
