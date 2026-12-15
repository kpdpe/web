import { TestBed } from '@angular/core/testing';
import { LearningReviewComponent } from './learning-review.component';
import { LearningReviewScope, createDraftReview, parseLearningReview } from './learning-review.model';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';

const scope: LearningReviewScope = { organizationId: 'org', runway: 'dev', resourceType: 'offering', resourceId: 'fund', reviewerAccountId: 'staff', journeyId: 'plan', organizationTimeZone: 'America/Los_Angeles' };
function packet() {
  return {
    mode: 'fundraising_learning_review', schema_version: 1, review_status: 'awaiting_human_review',
    organization_id: 'org', runway: 'dev', resource_type: 'offering', resource_id: 'fund',
    source_sha256: 'a'.repeat(64), source_generated_at_utc: new Date(Date.now() - 1000).toISOString(),
    window_start_utc: new Date(Date.now() - 86400000).toISOString(), window_end_exclusive_utc: new Date(Date.now() - 2000).toISOString(),
    facts: { records_in_window: 35, recorded_gifts: 28, unresolved_records: 7, gross_principal_usd: 1901,
      gifts_without_verified_individual_account: 28, verified_individual_accounts: 0,
      prior_giving_accounts_in_bounded_history: 0, gifts_with_verified_sms_dispatch_reference: 0 },
    permissions: { planning_review_only: true, automatic_model_learning: false, recommendation_published: false,
      outreach_authorized: false, experiments_authorized: false, payment_changes_authorized: false, collection_enablement_authorized: false },
    review_actions: [{ code: 'review_before_planning', instruction: '<script>private@example.test</script>', status: 'needs_human_review', execution_authorized: false }],
  };
}
const parse = (input = packet()) => parseLearningReview(JSON.stringify(input), scope);

describe('Local fundraising evidence review', () => {
  it('keeps only allowed facts and fixed action copy', () => {
    const result = parse();
    expect(result.facts).toEqual({ records: 35, gifts: 28, unresolved: 7, gross: 1901, unidentified: 28 });
    expect(JSON.stringify(result)).not.toContain('private@example.test');
  });
  for (const [key, value] of [['organization_id', 'foreign'], ['runway', 'prod'], ['resource_id', 'other'], ['resource_type', 'campaign']]) {
    it('rejects a mismatched ' + key, () => {
      expect(() => parse({ ...packet(), [key]: value })).toThrow();
    });
  }
  it('rejects malformed, oversized and impossible counts', () => {
    expect(() => parseLearningReview('{', scope)).toThrow();
    expect(() => parseLearningReview(' '.repeat(2 * 1024 * 1024 + 1), scope)).toThrow();
    const input = packet(); input.facts.recorded_gifts = 40;
    expect(() => parse(input)).toThrow();
  });
  it('rejects authorization and unknown action claims', () => {
    const input = packet(); input.permissions.outreach_authorized = true;
    expect(() => parse(input)).toThrow();
    const other = packet(); other.review_actions[0].code = 'send_to_everyone';
    expect(() => parse(other)).toThrow();
  });
  it('recomputes stale status and blocks planning acceptance', () => {
    const input = packet();
    input.source_generated_at_utc = new Date(Date.now() - 2 * 86400000).toISOString();
    input.window_end_exclusive_utc = new Date(Date.now() - 3 * 86400000).toISOString();
    input.window_start_utc = new Date(Date.now() - 4 * 86400000).toISOString();
    const review = parse(input);
    expect(review.stale).toBe(true);
    expect(() => createDraftReview(scope, review, 'b'.repeat(64), 'reviewed_for_planning', '')).toThrow();
    expect(createDraftReview(scope, review, 'b'.repeat(64), 'needs_evidence', '').execution_authorized).toBe(false);
  });
  it('withholds planning acceptance when the organization zone is unavailable', () => {
    expect(() => createDraftReview({ ...scope, organizationTimeZone: null }, parse(), 'b'.repeat(64), 'reviewed_for_planning', '')).toThrow();
  });
  it('exports only a draft, with explicit unverified identity and no execution authorization', () => {
    const draft = createDraftReview(scope, parse(), 'b'.repeat(64), 'reviewed_for_planning', 'Review unresolved amounts.');
    expect(draft.saved_to_server).toBe(false);
    expect(draft.server_verified).toBe(false);
    expect(draft.claimed_reviewer_account_id).toBe('staff');
    expect(draft.execution_authorized).toBe(false);
    expect(() => createDraftReview(scope, parse(), 'b'.repeat(64), 'approve_outreach', '')).toThrow();
  });

  function setup() {
    const downloads = { saveJson: vi.fn() };
    TestBed.configureTestingModule({ imports: [LearningReviewComponent], providers: [{ provide: AssetDownloadService, useValue: downloads }] });
    const fixture = TestBed.createComponent(LearningReviewComponent);
    fixture.componentRef.setInput('scope', scope); fixture.detectChanges();
    return { fixture, component: fixture.componentInstance, downloads };
  }
  function file(input = packet()): File {
    const bytes = new TextEncoder().encode(JSON.stringify(input));
    return { size: bytes.length, arrayBuffer: async () => bytes.buffer } as File;
  }
  it('shows the snapshot and exports through the shared downloader without a server call', async () => {
    const { fixture, component, downloads } = setup();
    await component.select(file()); fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('$1,901.00');
    expect(fixture.nativeElement.textContent).toContain('not server-verified');
    expect(component.displayDate('2026-11-05T19:08:00Z')).toContain('11:08 AM');
    component.decision = 'needs_evidence'; component.downloadDraft();
    expect(downloads.saveJson).toHaveBeenCalledWith(expect.objectContaining({ decision: 'needs_evidence', saved_to_server: false }), 'fundraising-review-draft.json');
  });
  it('drops a file read that completes after the selected scope changes', async () => {
    const { fixture, component } = setup();
    let resolve!: (value: ArrayBuffer) => void;
    const pending = component.select({ size: 100, arrayBuffer: () => new Promise<ArrayBuffer>(done => resolve = done) } as File);
    fixture.componentRef.setInput('scope', { ...scope, resourceId: 'other' }); fixture.detectChanges();
    resolve(await file().arrayBuffer()); await pending;
    expect(component.review()).toBeNull();
  });
  it('blocks a download immediately after scope changes, before effect cleanup', async () => {
    const { fixture, component, downloads } = setup();
    await component.select(file()); component.decision = 'needs_evidence';
    fixture.componentRef.setInput('scope', { ...scope, organizationId: 'other' });
    component.downloadDraft();
    expect(downloads.saveJson).not.toHaveBeenCalled();
    fixture.detectChanges(); expect(component.review()).toBeNull();
  });
  it('keeps invalid uploads and missing scope out of the decision flow', async () => {
    const { fixture, component, downloads } = setup();
    await component.select(file({ ...packet(), runway: 'prod' }));
    expect(component.review()).toBeNull(); expect(component.error()).toBeTruthy();
    fixture.componentRef.setInput('scope', null); fixture.detectChanges();
    await component.select(file()); component.downloadDraft();
    expect(downloads.saveJson).not.toHaveBeenCalled();
  });
});
