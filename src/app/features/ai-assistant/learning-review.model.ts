export interface LearningReviewScope {
  organizationId: string;
  runway: string;
  resourceType: 'campaign' | 'offering';
  resourceId: string;
  reviewerAccountId: string;
  journeyId: string;
  organizationTimeZone: string | null;
}

export const reviewActionLabels: Record<string, string> = {
  refresh_snapshot: 'Refresh the outcome snapshot before making a decision.',
  reconcile_unresolved_outcomes: 'Review unresolved payments against matching payment evidence.',
  verify_creation_provenance: 'Verify the resource’s source journey before linking it to a recommendation.',
  improve_attribution_evidence: 'Review how future outreach references are recorded.',
  review_account_link_coverage: 'Review account-link coverage while keeping anonymous gifts separate.',
  collect_more_outcome_evidence: 'Gather more outcome evidence; an empty window is not zero impact.',
  review_before_planning: 'Review the evidence and limitations before using it in fundraising planning.',
};

export interface LearningReviewView {
  generatedAt: string;
  windowStart: string;
  windowEnd: string;
  stale: boolean;
  sourceHash: string;
  facts: { records: number; gifts: number; gross: number; unresolved: number; unidentified: number };
  actions: { code: string; label: string }[];
}

/** Browser validation is for local review only; it is not server authentication. */
export function parseLearningReview(text: string, scope: LearningReviewScope, now = Date.now()): LearningReviewView {
  const fail = (): never => { throw new Error('This review packet is invalid or does not match the selected organization, environment and fundraiser.'); };
  if (text.length > 2 * 1024 * 1024 || !scope.organizationId || !scope.resourceId || !scope.reviewerAccountId || !scope.journeyId) fail();
  let packet: any;
  try { packet = JSON.parse(text); } catch { return fail(); }
  if (!packet || packet.mode !== 'fundraising_learning_review' || packet.schema_version !== 1 ||
      packet.review_status !== 'awaiting_human_review' || packet.organization_id !== scope.organizationId ||
      packet.runway !== scope.runway || packet.resource_type !== scope.resourceType || packet.resource_id !== scope.resourceId ||
      !/^[a-f0-9]{64}$/.test(packet.source_sha256 ?? '')) fail();
  if (packet.permissions?.planning_review_only !== true ||
      ['automatic_model_learning', 'recommendation_published', 'outreach_authorized', 'experiments_authorized',
       'payment_changes_authorized', 'collection_enablement_authorized'].some(key => packet.permissions?.[key] !== false)) fail();
  const generated = Date.parse(packet.source_generated_at_utc);
  const start = Date.parse(packet.window_start_utc);
  const end = Date.parse(packet.window_end_exclusive_utc);
  if (![generated, start, end].every(Number.isFinite) || start >= end || end > generated || generated > now) fail();
  const count = (key: string): number => {
    const value = packet.facts?.[key];
    if (!Number.isSafeInteger(value) || value < 0) fail();
    return value;
  };
  const records = count('records_in_window');
  const gifts = count('recorded_gifts');
  const unresolved = count('unresolved_records');
  const unidentified = count('gifts_without_verified_individual_account');
  const accounts = count('verified_individual_accounts');
  const prior = count('prior_giving_accounts_in_bounded_history');
  const sms = count('gifts_with_verified_sms_dispatch_reference');
  const gross = packet.facts?.gross_principal_usd;
  if (typeof gross !== 'number' || !Number.isFinite(gross) || gross < 0 ||
      !Number.isSafeInteger(Math.round(gross * 100)) || Math.abs(gross * 100 - Math.round(gross * 100)) > 0.00001 ||
      gifts + unresolved !== records || unidentified > gifts || accounts > gifts - unidentified || prior > accounts || sms > gifts ||
      (gifts === 0 ? gross !== 0 : gross <= 0)) fail();
  if (!Array.isArray(packet.review_actions) || packet.review_actions.length > 20) fail();
  const seen = new Set<string>();
  const actions = packet.review_actions.map((action: any) => {
    if (!Object.hasOwn(reviewActionLabels, action?.code) || seen.has(action.code) ||
        action.status !== 'needs_human_review' || action.execution_authorized !== false) fail();
    seen.add(action.code);
    return { code: action.code as string, label: reviewActionLabels[action.code] };
  });
  return {
    generatedAt: new Date(generated).toISOString(), windowStart: new Date(start).toISOString(), windowEnd: new Date(end).toISOString(),
    stale: now - generated > 24 * 60 * 60 * 1000, sourceHash: packet.source_sha256,
    facts: { records, gifts, gross, unresolved, unidentified }, actions,
  };
}

export const reviewDecisions = [
  { value: 'needs_evidence', text: 'Needs more evidence' },
  { value: 'reviewed_for_planning', text: 'Reviewed for planning discussion' },
  { value: 'exclude_from_planning', text: 'Exclude from planning' },
];

export function createDraftReview(scope: LearningReviewScope, review: LearningReviewView, packetHash: string, decision: string, notes: string) {
  if (!reviewDecisions.some(option => option.value === decision) || !/^[a-f0-9]{64}$/.test(packetHash) || notes.length > 600 ||
      (decision === 'reviewed_for_planning' && (!scope.organizationTimeZone || review.stale || Date.now() - Date.parse(review.generatedAt) > 86400000))) {
    throw new Error('Choose a valid decision. Refresh stale evidence and confirm the organization time zone before marking it reviewed for planning.');
  }
  return {
    mode: 'local_learning_review_draft', schema_version: 1,
    organization_id: scope.organizationId, runway: scope.runway, resource_type: scope.resourceType,
    resource_id: scope.resourceId, review_context_journey_id: scope.journeyId, attribution_to_selected_plan_verified: false, claimed_reviewer_account_id: scope.reviewerAccountId,
    organization_time_zone: scope.organizationTimeZone, source_report_sha256: review.sourceHash, source_packet_sha256: packetHash,
    decision, notes: notes.trim(), drafted_at_utc: new Date().toISOString(),
    server_verified: false, saved_to_server: false, execution_authorized: false,
  };
}
