# Marketing email staging release — December 7, 2026

## Release contents

Shared Designed editor, standalone Classic and HTML drafts, serialized autosave, branded template/reusable-section library, public Resource Center and promotion references, nonprofit Spotlight and subscription-plan references, isolated marketing media, reviewed AI copy generation, and audited schedule changes/cancellation.

AI reuses AppChat, ProcessChat, GetChatSessionStatus, shared proposal validation and the existing model client. Its dedicated ingress requires gateway identity and Operations authorization. Sessions belong to the initiating operator and runway; generic routes cannot create marketing proposals. Generated copy is reviewed before acceptance and never sends automatically. Resource facts are fetched from published website content; promotions remain authoritative source blocks.

Media reuses the existing Get/Upload/Archive EmailMedia Lambda projects and their separate execution roles. Dedicated marketing routes select the fixed platform-marketing namespace. No bucket permission broadening is required. The existing nonprofit gate remains independent. Uploads verify anonymous image delivery before library publication; archival retains historical image objects.

The worker conditionally claims a queued campaign before any recipient send. Reschedule/cancel transactions require unchanged queued status and due time and atomically write an audit record. Once sending starts, those controls reject the request. Existing snapshot content is retained; future promotion eligibility is rechecked. Worker retries continue pending recipients without retrying recipients already claimed.

## Local verification

- 134 frontend tests across 12 marketing/shared-editor suites passed.
- 212 composer/policy checks, 54 media checks and 110 CRM/marketing AI checks passed without cloud writes or email/model calls.
- Marketing, AI ingress, AI worker and AI polling projects compile; existing dependency/compiler warnings remain.
- Required frontend UI/component/control-flow/workflow/button audits pass.
- Isolated browser checks from the preceding increment cover Classic/HTML media persistence and Designed/import workflows. Live stage acceptance is recorded separately after deployment.

## Deployment contract

Frontend source: Web2.0 stage branch → Web2-0PipeLine → stage.gogiveanywhere.com. Backend source: verified stage checkouts of PlatformCRMAPI and PlatformAIAPI, with the recorded clean PlatformLibrary commit. The DEV-only deployment script verifies remote source commits and artifact hashes, rejects unrelated pending Gateway changes, preserves existing environment values and records prior aliases. It never changes production aliases or sends email.

Capability flags: PLATFORM_MARKETING_DESIGNED_EMAIL_ENABLED and PLATFORM_MARKETING_MEDIA_ENABLED on the marketing/media handlers; PLATFORM_MARKETING_AI_ENABLED on marketing options and AI ingress/worker. CRM media flags remain unchanged. New Gateway routes use Cognito authentication and DEV-only Lambda invocation grants.

The authorized staging test inbox is jmah322@gmail.com. No subscriber campaign is authorized for live delivery during validation. Use a future schedule and cancel it before due time when exercising scheduling.

## Production handoff gates

The release owner publishes production; the preview profile's production-bucket IAM denial must not be bypassed. Production source and artifacts must include the stage-tested changes. Record exact commit IDs, alias versions/hashes, Gateway deployment, public media delivery, authenticated draft/library/import/AI flows, test delivery evidence, and rollback versions before approval.

The full original specification still includes advanced features beyond this candidate: AI image generation, URL/ZIP import and retained source assets, large-document S3 drafts, advanced subscriber segmentation/conversion attribution, indexed campaign analytics, richer template design, and remaining configurable content/global-style options. These are not certified as implemented by this release document. Plan pricing is linked to signup because the source catalog lacks a display currency. Do not label the full specification complete until the remaining scope and live gates are resolved.
