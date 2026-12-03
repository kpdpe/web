# Staff Activity Summary

Production investigation on December 1, 2026 confirmed that staff organization
resolution and privileges were correct. The dashboard's unpaged CRM request failed
while loading tens of thousands of full contact records. The production invocation
took 73.5 seconds, exceeded the 29-second gateway limit, and ended in Runtime.ExitError.

The dashboard now uses the authorized contact-activity projection endpoint and
follows every opaque cursor before displaying contact totals. Contact loading no
longer blocks financial totals. Organization/session changes cancel pending reads;
missing tenant context and incomplete requests cannot be displayed as valid zeros.
Transaction reports use the existing bounded SQL paging service.

Deploy the PlatformCRMAPI contact-activity handler and GET mapping first. Then publish
this UI from scanpay-io/Web2.0's Production branch to gogiveanywhere1.com / distribution
E3293012YDHW2L. The configured Web2-0PipeLine targets stage and gogiveanywhere2.com,
not production; production uses the existing source-backed S3 release process.
Push the production source commit before publishing assets, preserve older hashed
assets, upload index.html last, and verify its source-commit metadata and content hash.

Validation: 51 focused frontend tests, 9 backend reader checks, the production build,
and the platform UI, component, control-flow, workflow-action and button checks.
Live staff verification remains a release step after source push and deployment.
