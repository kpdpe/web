# Platform Enhancement Release Notes

GiveAnywhere · Phase 1 · December 12, 2026

## Previously completed in source since November 11, 2026

These are local history entries, not production release assertions. Use git show with the indicated repository and short SHA.

| Date | Evidence | Change |
|---|---|---|
| Nov 28 | Web2.0 e0c802f | Simplified amount handling and retained disabled interval recommendation. |
| Dec 3–4 | Web2.0 678c42d, 4586545, 40f3755 | Additional question validation, interval dropdown selection and save confirmation. |
| Dec 7 | Web2.0 4d74207 | Deferred theme dropdown until personalization data loads. |
| Dec 10 | Web2.0 856e266 | Added connected account and page selection to Journey social scheduling. |
| Dec 11 | Web2.0 ba923cc, a0b96d1 and PlatformCRMAPI 2446bd9 | Reused recipient panel in Marketing and associated imported HTML with existing drafts. |
| Dec 12 | Web2.0 b7743e8, d3637d1 | Operations Overview and Social Media navigation within CRM Outreach. |

## Verification boundaries

PlatformCRMAPI c8c2f95, docs/crm-draft-html-import.md, records stage Lambda checks for four import modes, retained metadata, optional independent templates, image availability and rejection of cancelled or stale imports. It explicitly leaves signed-in browser interaction and delivery open. That is historical evidence. Local helper checks from this review appear in 06.

## Defects and remaining improvements

No defect fixed in Phase 1. The local CSV header mismatch is reproducible. PlatformCRMAPI docs/contact-search/legacy-runway-release.md records a previous failed search and source repair 11355e1. Do not assume either old failure or deployment of that repair today. Confirm live reader version during rehearsal. Check actual upload recovery, banking authorization, active sessions, public visibility, consent and fee parity.

## Roadmap

Subject to approval, evaluate segment membership, activity history, delivery orchestration, shared placements, organization context and outcome measurement. None is announced here as newly released.
