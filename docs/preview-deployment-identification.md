# Preview deployment identification

## Confirmed artifact

Preview's browser loads `main-L4IRADZP.js`. The index downloaded read-only from S3 bucket `preview.gogiveanywhere.com` references that same bundle and `styles-ACF5RAVS.css`.

- Index uploaded2026-09-25T14:32:34Z (September25,7:32:34AM Pacific).
- Main bundle uploaded2026-09-25T14:32:32Z;419825 bytes.
- Main SHA256:`F6CCF1CF5E73A17E4D20067B969B4ECA21E97D6FFE1465ABBF9668AB0DEA3C09`.
- Index ETag:`39a414dca906ae24767cdd64349c19d7`.
- Main ETag:`80d143c892168e0aaccfcbc09bd1cf78`.
- S3 metadata contains no Git revision/build identifier. Local logs share the stylesheet but not the exact main bundle. Stylesheet equality cannot identify a commit.

## Onboarding redirect explained

The deployed main route table registers signup/organizationsignup and signup/individualsignup directly but lacks the signup child registration present in current source. It also lacks account-onboarding/stripe-verification strings. Thus the observed /signup/account-onboarding -> /home is consistent with a missing deployed route, not failure of the local component after execution.

Git first adds signup.routes and its registration in `7b5a08f81144800de8d0eef2059070fc696f267a`, September26,9:05:58PM Pacific. Prior migration commit `57990d07bd99ce44c008d0a853ed8021b51866f4` is dated September26,9:06:23AM Pacific. Both postdate the deployed artifact. Preview is stale relative to the current migration checkout.

Exact deployed Git commit remains unknown. The September25 artifact could include uncommitted changes; do not assign it a nearby commit based only on dates. Attribution needs the publisher's release record or CI source revision.

## Infrastructure visibility

Read-only CodeBuild projects and CodePipeline pipelines lists returned empty in us-east-1 under active credentials. CloudFront ID E1BFTF2T34ECF3 from preview-buildspec.yml returned NoSuchDistribution; no preview alias was found in the distribution listing under those credentials. Resources may exist under another account/region. Browser and matching S3 index establish artifact identity independently.

No build, upload, deletion, invalidation, configuration change, commit, push or deployment was triggered. The buildspec's destructive publication commands were read, never executed.

## Decisions and handoff

- User will validate Stripe callbacks manually. Deferred/user-owned, not passed; no further sandbox credentials requested.
- No explicit approval of redesigned pricing/callback layouts was supplied. Web functionality/design/style remains authoritative. Preserve justified Web2.0 improvements, but do not assume omissions or redesigns are intentional merely because they exist.
- An authorized publisher must update preview to the intended migration revision before deployed onboarding verification. No deployment authorized in this task.
- Recommend a future nonsecret build manifest containing revision/build time/configuration. No manifest or publishing changes made here.

Downloaded public evidence: workspace visual-comparison-continuation/deployed-preview-index.html and deployed-preview-main.js. Bundle was inspected as text, not executed locally.
