# Stage Web2.0 deployment

Stage hosting is in AWS account 245092049965 (profile giveanywhere-preview-deploy), region us-east-1.

- Host: stage.gogiveanywhere.com
- CloudFront: EYXLHZQDOM7BL
- S3 website bucket: gogiveanywhere2.com
- Pipeline: Web2-0PipeLine
- Source: scanpay-io/Web2.0, stage branch
- CodeBuild: Web2-0BuildProject, preview-buildspec.yml
- Angular configuration: stage (DEV API and stage site origin)
- Output/artifact root: dist/NewWeb/browser

On 2026-10-23 the pipeline successfully built commit 2d3f230, which did not contain the admission branch. Stage was fast-forwarded to include admission merge b0a3f2a. The buildspec now uses the stage configuration, packages browser files at the artifact root, retains old hashed assets, and uploads index.html after assets.

CloudFront uses index.html as its default root and maps origin 403/404 responses to /index.html with status 200 and zero error-cache TTL for SPA deep links. These settings are scoped to the stage distribution. Production hosting is unchanged.

After deploying, verify /tickets and /ticket deep links in a browser and check the root index references the newly built hashed assets. The public-ticket Lambda deployment remains a separate backend release.
