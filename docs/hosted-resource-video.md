# Hosted resource video uploads

DEV: https://stage.gogiveanywhere.com (canonical) and https://preview.gogiveanywhere.com both use https://api.gogiveanywhere.com/dev.
Canonical PROD: https://gogiveanywhere.com using https://api.gogiveanywhere.com/prod.

Use the hosted URLs for resource editing. Local ng serve ports are developer tools, not environment identities. Preview remains a separate existing configuration.

Build DEV with `npm run build:stage`; build PROD with `npm run build:prod`. These commands validate config/hosted-environments.json against the Angular environment files before building. The ordinary npm build pre-hook validates them too. Direct `ng build` bypasses npm hooks; CI should use the named scripts or explicitly run `npm run check:hosted-environments` first.

The shared gany-resources S3 bucket has an exact-origin ResourceVideoHostedEnvironments rule allowing PUT from all three hosted HTTPS origins. Signed upload authorization is still required. The configuration retains existing preview/local compatibility rules.

The API workspace contains video-upload-fix/configure-hosted-video.ps1. Run with -Check for a read-only AWS configuration and real preflight check; -Apply reconciles the hosted rule with a timestamped backup and readback verification. No arguments previews the proposal. Run the check before publishing frontend releases; it fails if any hosted origin no longer supports video PUT uploads.

On 2026-10-01 all three live hosted-origin preflights returned HTTP 200. An authenticated complete video upload has not been verified by these checks. Frontend configuration changes require publication through the site's existing release process; the S3 CORS correction is already live.
