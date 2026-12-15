import { IntakeEditorComponent } from './intake-editor.component';
import { FormBuilder } from '@angular/forms';
import { describe, expect, it } from 'vitest';
import { createIntakeForm } from './intake-form';
import { DonationPolicyReviewComponent } from './donation-policy-review.component';
import { preparePolicyDraft } from './donation-policy-review.model';

const baseline = () => ({ organizationId: 'org', campaignId: 'campaign', defaultFrequency: 'onetime', recurringFrequencies: ['onetime'],
  allowCustomDonation: true, minimumDonationAmount: 5, predefinedAmounts: [10, 25, 50].map(amount => ({ amount, description: '' })) });

describe('local policy review', () => {
  it('prepares an A/A vector with no approval, serving or save authority', () => {
    const input = baseline(); const before = JSON.stringify(input); const draft = preparePolicyDraft(input, 'AA', '', 20);
    expect(draft.actions.map(x => x.probability_basis_points)).toEqual([2000, 8000]);
    expect(draft.actions[0].presets_minor).toEqual(draft.actions[1].presets_minor);
    expect(draft).toMatchObject({ approved: false, saved_to_server: false, serving_authorized: false, training_authorized: false, settings_fingerprint: null });
    expect(JSON.stringify(input)).toBe(before);
  });
  it('retains baseline holdout and exact marginal probabilities for a proposed comparison', () => {
    const draft = preparePolicyDraft(baseline(), 'RandomizedExperiment', '15, 30, 60.25', 12.25);
    expect(draft.actions[0].presets_minor).toEqual([1000, 2500, 5000]);
    expect(draft.actions[1].presets_minor).toEqual([1500, 3000, 6025]);
    expect(draft.actions.map(x => x.probability_basis_points)).toEqual([1225, 8775]);
  });
  it.each(['', '5, 5', '20, 10', '-5', '2.001', '1e2', '10, 20, 30, 40, 50, 60', '3, 10'])('rejects invalid variant %s', text => {
    expect(() => preparePolicyDraft(baseline(), 'RandomizedExperiment', text, 20)).toThrow();
  });
  it('rejects unsupported baseline settings and labels instead of discarding them', () => {
    expect(() => preparePolicyDraft({ ...baseline(), allowCustomDonation: false }, 'AA', '', 20)).toThrow();
    expect(() => preparePolicyDraft({ ...baseline(), recurringFrequencies: ['onetime', 'monthly'] }, 'AA', '', 20)).toThrow();
    expect(() => preparePolicyDraft({ ...baseline(), predefinedAmounts: [{ amount: 25, description: 'Feeds a family' }] }, 'AA', '', 20)).toThrow();
    expect(() => preparePolicyDraft(baseline(), 'AA', '', 0)).toThrow();
    expect(() => preparePolicyDraft(baseline(), 'AA', '', 51)).toThrow();
  });
  it('clears drafts on settings or scope changes and never mutates the parent form', () => {
    const component = new DonationPolicyReviewComponent();
    component.form = createIntakeForm(new FormBuilder(), 'campaign'); component.organizationId = 'org'; component.campaignId = 'campaign';
    component.ngOnChanges(); const before = JSON.stringify(component.form.getRawValue()); component.prepare();
    expect(component.draft).not.toBeNull(); expect(JSON.stringify(component.form.getRawValue())).toBe(before);
    component.form.controls.minimumDonationAmount.setValue(2); expect(component.draft).toBeNull();
    component.prepare(); component.campaignId = 'other'; component.ngOnChanges(); expect(component.draft).toBeNull();
    component.saving = true; component.prepare(); expect(component.draft).toBeNull(); component.ngOnDestroy();
  });
});

describe('policy review separation from settings', () => {
  it('blocks parent form submission in policy review and retains saving in ordinary tabs', () => {
    const editor = new IntakeEditorComponent();
    editor.context = 'campaign'; editor.selectedTabIndex = 5;
    let saves = 0; editor.saveRequested.subscribe(() => saves++);
    editor.submitSettings(); expect(saves).toBe(0); expect(editor.fullWidthEditorSelected).toBe(true);
    editor.selectedTabIndex = 2; editor.submitSettings(); expect(saves).toBe(1);
  });
});
