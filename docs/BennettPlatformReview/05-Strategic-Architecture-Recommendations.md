# Strategic Architecture Recommendations

GiveAnywhere · Phase 1 · December 12, 2026

## Investment sequence

First measure existing reads and event quality. Next prototype read-only views on synthetic data. Then approve one bounded program with a simulated sender. Consider wider execution only after operational and consent reviews. These are proposed contracts.

## CRM and activity

Keep ContactSearchReader and the bounded ContactPageService fallback. Compare examined per returned contact, continuation count and cost with and without group filters. Avoid scans. If measured demand warrants, add an organization and environment scoped creation-time index with contact ID tie-break, sparse unknown dates and opaque cursors bound to the filter. It costs writes and backfill. Client-side filtering would miss later pages. For filtered bulk actions freeze the criteria and exclusions, show a count, reauthorize and conditionally add unique membership pairs. Prefer paged delivery over an in-memory export once memory limits are demonstrated.

Keep managed membership authoritative. Validate whether SelectionCriteria already describes segments before defining versioned allowlisted operators. Begin with on-demand evaluation for small audiences. Materialize only expensive, reused segments with a freshness timestamp and versioned deltas. Live reads cost latency, snapshots cost writes and can go stale. Never infer consent from membership. Merge only after authorized preview, conflict policy, source-ID mapping, audit and recoverability. Prefer flagging ambiguous matches over auto-merging.

Start the timeline with a bounded merge of source reads ordered by time and source ID. Preserve each service as financial authority. If fan-out becomes costly, project tenant, contact, source ID, kind, occurrence time and display summary only. Deduplicate, apply corrections and recheck permissions on drill-down. Budget replay, deletion and lag monitoring.

## One engagement path

Reuse CRM trigger discovery, existing draft and schedule handling, recipient eligibility, sender claims, SMS processors and provider callbacks. Separate channel engines would duplicate consent logic. A new orchestrator adds fixed operations and migration cost. First adapt existing scheduling to a common envelope. Evaluate a managed workflow only if measured delay volume or branching exceeds existing limits.

- Accept organization and environment scoped events with immutable source ID, type, subject, occurred time and schema version. Producers include CRM, successful payments, recurring agreements, registrations, event and campaign state, segment changes and dated inactivity checks. Deduplicate source replays. Derive first gift from authoritative settled history including late arrivals.
- Version Program and Step definitions. Enrollment records hold contact, version, entry reason, state, next due time, timezone and exit reason. StepAttempt records hold idempotency key, approved content version, outcome and provider correlation. Query by tenant and program, contact history and partitioned due-time buckets. Avoid polling all contacts.
- Immediate work is due now. Scheduled, event and conditional paths resolve to the same dispatch. Lease due work conditionally. Recheck enrollment, cancellation, pause, exit, permissions, subscription, budget, suppression, channel consent and frequency caps directly before sending. Pin versions for active enrollments. Recompute due dates on resume under explicit catch-up rules.
- Claim tenant, enrollment, step, occurrence and channel once. Retry transient failures with bounded backoff and jitter. Quarantine permanent failures and reconcile ambiguous provider acceptance before retry. Dead-letter exhausted work with controlled replay. Record every transition with redacted identifiers. Alarm on oldest due work, duplicate claims, retries, opt-out leakage, failure rate and spend by tenant. Bound queue concurrency and daily recipients.
- Simulate a welcome after first gift with a delay and exit on opt-out. Then test event follow-up, thanks, recurring conversion, lapsed, year-end, campaign and retention programs. Review AI drafts before activation. Compare enrollments, exits, eligible deliveries, cost and linked gifts against a defined baseline.

## Content and AI

Reuse Resource Center IDs and existing artifact storage. Separate a versioned asset from placement metadata, audience, order, validity and approval. Stories carry curated impact narratives, Community shows recent participation, Resources supports durable downloads. Test one image and article with accessible text before more types. Revoke cached access on withdrawal. A general CMS adds duplicate rights, storage and moderation work.

Build a bounded context snapshot from approved profile, objectives, programs, audience, tone, vocabulary, history and content references. Offer optional guidance for mature teams. Start with explicit fields instead of a retrieval index with recurring ingestion cost. Filter tenant and visibility before retrieval, treat imported text as untrusted data, minimize sensitive fields, validate claims against cited versions and require human approval. Log source versions, reviewer and token cost without raw donor data. Enforce plan limits, retry budgets and deletion.

## Measurement before optimization

Define one lifecycle state per as-of date using settled gifts net of reversals. With an approved window, classify no gift, lapsed, new within active period, then other active. Recurring is a separate flag. Track first-gift cohorts, retained prior donors divided by eligible prior donors, lifetime net, gift frequency and conversion to recurring. Agree window, time zone and treatment of partial refunds with Finance.

Join provider delivery, unique clicks, permitted visits, exposure, checkout and settled gift by scoped references. Declare attribution window and rule, report unknowns and avoid causal claims from opens. Reconcile measurement registration and existing policy projects before adding instrumentation. Measure conversion per eligible visit, abandonment per start and recurring uptake per settled donor. Break down by suggestion, order, frequency, payment method, fee choice and presentation. Start descriptively. Require disclosed opt-in where applicable, sufficient volume, stopping rules, rollback and donor choice before controlled tests. Avoid premature ML. Surface explainable stewardship, frequency, campaign or program suggestions with evidence, uncertainty and human dismissal. Monitor false positives and cost.
