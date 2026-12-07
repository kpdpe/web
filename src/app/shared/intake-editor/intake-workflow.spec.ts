import { signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Subject, of, throwError } from 'rxjs';
import { createIntakeForm, IntakeContext } from './intake-form';
import {
  IntakeWorkflow,
  loadIntakeSettings,
  patchIntakeSettings,
  resetIntakeSettings,
  saveIntakeSettings,
} from './intake-workflow';

function setup(context: IntakeContext) {
  const builder = new FormBuilder();
  const id = signal('campaign-1');
  const identity = signal<object>({ account: 'organization-1' });
  const save = vi.fn(() => of({}));
  const load = vi.fn(() => of<Record<string, unknown>>({ allow_custom_donation: true }));
  const reset = vi.fn(() => of({}));
  const status = vi.fn();
  const workflow: IntakeWorkflow = {
    context,
    builder,
    form: createIntakeForm(builder, context),
    loaded: signal(false),
    saving: signal(false),
    bankAccount: signal(null),
    previewRevision: signal(0),
    campaignId: id,
    identity,
    save,
    load,
    reset,
    status,
    normalize: (value) => value,
    loadVersion: 0,
  };
  return { workflow, id, identity, save, load, reset, status };
}

describe('campaign measurement confirmation', () => {
  it('preserves the draft if a legacy server does not save an enabled flag', () => {
    const { workflow, status } = setup('campaign');
    patchIntakeSettings(workflow, { allow_custom_donation: true });
    workflow.form.controls.optimization.setValue(true);
    saveIntakeSettings(workflow);
    expect(status).toHaveBeenCalledWith('error', expect.stringContaining('measurement setting'));
    expect(workflow.form.controls.optimization.value).toBe(true);
    expect(workflow.previewRevision()).toBe(0);
  });
  it('round trips explicit off and on without changing giving settings', () => {
    const { workflow, save, load, status } = setup('campaign');
    for (const optimization of [true, false]) {
      patchIntakeSettings(workflow, { allow_custom_donation: true, optimization });
      load.mockReturnValue(of({ allow_custom_donation: true, optimization }));
      saveIntakeSettings(workflow);
      expect(save).toHaveBeenLastCalledWith('campaign-1', expect.objectContaining({ optimization, minimum_donation_amount: 1, payer_cover_fee: true }));
      expect(status).toHaveBeenLastCalledWith('success', 'Intake page settings updated.');
    }
  });
});

describe.each(['campaign', 'home'] as const)('shared %s intake workflow', (context) => {
  it.each([false, true])('confirms reordered saved JSON with custom amounts %s', (custom) => {
    const { workflow, load, save, status } = setup(context);
    const configuration = {
      interval: 'onetime', amounts: [{ id: 'amount-1', amount: 2, description: '', display_order: 0 }],
      default_amount_id: 'amount-1', recommended_amount_id: null,
      ...(custom ? {} : { allow_custom_amount: false }),
    };
    patchIntakeSettings(workflow, { allow_custom_donation: true, maximum_predefined_amounts: 20, interval_configurations: [configuration] });
    load.mockReturnValue(of({ interval_configurations: [{
      allow_custom_amount: custom, recommended_amount_id: null, default_amount_id: 'amount-1',
      amounts: [{ display_order: 0, description: '', amount: 2, id: 'amount-1' }], interval: 'onetime',
    }] }));
    saveIntakeSettings(workflow);
    expect(save).toHaveBeenCalledWith('campaign-1', expect.objectContaining({
      interval_configurations: [expect.objectContaining({ allow_custom_amount: custom })],
    }));
    expect(status).toHaveBeenLastCalledWith('success', 'Intake page settings updated.');
    expect(workflow.previewRevision()).toBe(1);
  });

  it.each(['missing', 'amount', 'custom', 'order', 'default', 'description'])('preserves drafts on a real interval mismatch: %s', (difference) => {
    const { workflow, load, status } = setup(context);
    const configuration = {
      interval: 'onetime', amounts: [{ id: 'amount-1', amount: 2, description: '', display_order: 0 }],
      default_amount_id: 'amount-1', recommended_amount_id: null, allow_custom_amount: false,
    };
    patchIntakeSettings(workflow, { allow_custom_donation: true, maximum_predefined_amounts: 20, interval_configurations: [configuration] });
    const saved = structuredClone(configuration);
    if (difference === 'amount') saved.amounts[0].amount = 3;
    if (difference === 'custom') saved.allow_custom_amount = true;
    if (difference === 'order') saved.amounts[0].display_order = 1;
    if (difference === 'default') saved.default_amount_id = 'other';
    if (difference === 'description') saved.amounts[0].description = 'changed';
    load.mockReturnValue(of(difference === 'missing' ? {} : { interval_configurations: [saved] }));
    saveIntakeSettings(workflow);
    expect(status).toHaveBeenLastCalledWith('error', expect.stringContaining('interval-specific amounts'));
    expect(workflow.previewRevision()).toBe(0);
    expect(workflow.form.controls.intervalConfigurations.value).toEqual([configuration]);
    expect(workflow.saving()).toBe(false);
  });


  it('requires loaded settings and valid donation options before saving', () => {
    const { workflow, save, status } = setup(context);
    saveIntakeSettings(workflow);
    expect(save).not.toHaveBeenCalled();
    expect(status).toHaveBeenLastCalledWith('error', expect.stringContaining('Load the saved'));
    patchIntakeSettings(workflow, { allow_custom_donation: false });
    saveIntakeSettings(workflow);
    expect(save).not.toHaveBeenCalled();
    expect(status).toHaveBeenLastCalledWith('error', expect.stringContaining('Provide a donation'));
  });

  it('blocks a government ID question already in the draft at Save and Preview', () => {
    const { workflow, save, status } = setup(context);
    patchIntakeSettings(workflow, { allow_custom_donation: true });
    workflow.form.controls.additionalInformationEnabled.setValue(true);
    workflow.form.controls.additionalInformationFields.setValue([
      { datafield_id: 'q-1', label: 'Government Identifiers', type: 'LongText', required: false, display_order: 1 },
    ]);
    saveIntakeSettings(workflow);
    expect(save).not.toHaveBeenCalled();
    expect(status).toHaveBeenLastCalledWith('error', expect.stringContaining('government identifiers'));
  });

  it('marks invalid fields touched and rejects a missing campaign id', () => {
    const { workflow, save, id } = setup(context);
    patchIntakeSettings(workflow, { allow_custom_donation: true });
    workflow.form.controls.minimumDonationAmount.setValue(0);
    saveIntakeSettings(workflow);
    expect(workflow.form.controls.minimumDonationAmount.touched).toBe(true);
    expect(save).not.toHaveBeenCalled();
    workflow.form.controls.minimumDonationAmount.setValue(1);
    id.set('');
    saveIntakeSettings(workflow);
    expect(save).not.toHaveBeenCalled();
  });

  it('saves bank account and payment settings once and refreshes preview on success', () => {
    const { workflow, save, status } = setup(context);
    const response = new Subject<Record<string, unknown>>();
    save.mockReturnValue(response);
    const bank = { id: 'bank-1', last4: '1234' };
    patchIntakeSettings(workflow, {
      allow_custom_donation: true,
      campaign_bank_account: bank,
      allow_ach_payment: true,
      call_to_action: 'Give now',
    });
    saveIntakeSettings(workflow);
    saveIntakeSettings(workflow);
    expect(save).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledWith(
      'campaign-1',
      expect.objectContaining({
        campaign_bank_account: bank,
        allow_ach_payment: true,
        call_to_action: 'Give now',
      }),
    );
    expect(workflow.saving()).toBe(true);
    expect(workflow.previewRevision()).toBe(0);
    response.next({});
    response.complete();
    expect(workflow.previewRevision()).toBe(1);
    expect(workflow.saving()).toBe(false);
    expect(status).toHaveBeenLastCalledWith('success', 'Intake page settings updated.');
  });

  it('reloads saved additional information before a second save', () => {
    const { workflow, save, load } = setup(context);
    const fields = [{ datafield_id: 'saved-question', label: 'Comments', type: 'LongText', required: false, display_order: 1 }];
    patchIntakeSettings(workflow, { allow_custom_donation: true, call_to_action: 'Give now' });
    workflow.form.controls.additionalInformationEnabled.setValue(true);
    workflow.form.controls.additionalInformationFields.setValue(fields);
    load.mockReturnValue(of({
      allow_custom_donation: true,
      call_to_action: 'Give now',
      additional_information: { enabled: true, version: 'saved-v2', fields },
    }));
    saveIntakeSettings(workflow);
    expect(save).toHaveBeenLastCalledWith('campaign-1', expect.objectContaining({
      additional_information: { enabled: true, version: '', fields },
    }));
    expect(load).toHaveBeenCalledWith('campaign-1');
    expect(workflow.form.controls.additionalInformationVersion.value).toBe('saved-v2');
    saveIntakeSettings(workflow);
    expect(save).toHaveBeenLastCalledWith('campaign-1', expect.objectContaining({
      additional_information: { enabled: true, version: 'saved-v2', fields },
    }));
  });

  it('preserves all five draft questions when the server returns only the gift choice', () => {
    const { workflow, save, load, status } = setup(context);
    patchIntakeSettings(workflow, { allow_custom_donation: true });
    const fields = Array.from({ length: 5 }, (_, index) => ({
      datafield_id: `gift-${index}`, label: `Question ${index}`, type: index === 0 ? 'Boolean' : 'Text',
      required: true, enabled: true, display_order: index + 1,
    }));
    workflow.form.controls.additionalInformationEnabled.setValue(true);
    workflow.form.controls.additionalInformationFields.setValue(fields);
    load.mockReturnValue(of({ additional_information: { enabled: true, fields: fields.slice(0, 1) } }));
    saveIntakeSettings(workflow);
    expect(save).toHaveBeenCalledWith('campaign-1', expect.objectContaining({
      additional_information: expect.objectContaining({ fields }),
    }));
    expect(workflow.form.controls.additionalInformationFields.value).toEqual(fields);
    expect(workflow.previewRevision()).toBe(0);
    expect(status).toHaveBeenLastCalledWith('error', expect.stringContaining('draft is preserved'));
    expect(workflow.saving()).toBe(false);
  });
  it('retains edits and releases saving after failure', () => {
    const { workflow, save, status } = setup(context);
    patchIntakeSettings(workflow, { allow_custom_donation: true, call_to_action: 'Keep this' });
    save.mockReturnValue(throwError(() => new Error('unavailable')));
    saveIntakeSettings(workflow);
    expect(workflow.saving()).toBe(false);
    expect(workflow.form.controls.callToAction.value).toBe('Keep this');
    expect(workflow.previewRevision()).toBe(0);
    expect(status).toHaveBeenLastCalledWith('error', 'Unable to update intake settings.');
  });

  it.each(['id', 'identity'] as const)('ignores a save result after %s changes', (change) => {
    const { workflow, save, id, identity, status } = setup(context);
    patchIntakeSettings(workflow, { allow_custom_donation: true });
    const response = new Subject<Record<string, unknown>>();
    save.mockReturnValue(response);
    saveIntakeSettings(workflow);
    if (change === 'id') id.set('campaign-2');
    else identity.set({ account: 'organization-2' });
    response.next({});
    response.complete();
    expect(workflow.previewRevision()).toBe(0);
    expect(status).not.toHaveBeenCalled();
    expect(workflow.saving()).toBe(false);
  });

  it('rejects out-of-order loads and reports a current load failure', () => {
    const { workflow, load, status } = setup(context);
    const old = new Subject<Record<string, unknown>>();
    const latest = new Subject<Record<string, unknown>>();
    load.mockReturnValueOnce(old).mockReturnValueOnce(latest);
    loadIntakeSettings(workflow);
    loadIntakeSettings(workflow);
    latest.next({ allow_custom_donation: true, call_to_action: 'Latest' });
    old.next({ call_to_action: 'Stale' });
    old.error(new Error('stale error'));
    expect(workflow.form.controls.callToAction.value).toBe('Latest');
    expect(status).not.toHaveBeenCalled();
    load.mockReturnValue(throwError(() => new Error('failure')));
    loadIntakeSettings(workflow);
    expect(workflow.loaded()).toBe(false);
    expect(status).toHaveBeenLastCalledWith('error', expect.stringContaining('Unable to load'));
  });

  it('does not reset if confirmation is declined or the campaign changes while awaiting it', async () => {
    const { workflow, reset, id } = setup(context);
    await resetIntakeSettings(workflow, async () => false);
    expect(reset).not.toHaveBeenCalled();
    await resetIntakeSettings(workflow, async () => {
      id.set('campaign-2');
      return true;
    });
    expect(reset).not.toHaveBeenCalled();
  });

  it('reloads saved settings and refreshes preview after reset succeeds', async () => {
    const { workflow, reset, load, status } = setup(context);
    await resetIntakeSettings(workflow, async () => true);
    expect(reset).toHaveBeenCalledWith('campaign-1');
    expect(load).toHaveBeenCalledWith('campaign-1');
    expect(workflow.loaded()).toBe(true);
    expect(workflow.previewRevision()).toBe(1);
    expect(workflow.saving()).toBe(false);
    expect(status).toHaveBeenLastCalledWith('success', expect.stringContaining('reset to default'));
  });
});

it('preserves unsaved Campaign local reset and Home saved-record requirement', async () => {
  for (const context of ['campaign', 'home'] as const) {
    const { workflow, id, reset } = setup(context);
    id.set('');
    workflow.form.controls.backgroundColor.setValue('#123456');
    await resetIntakeSettings(workflow, async () => true);
    expect(reset).not.toHaveBeenCalled();
    expect(workflow.form.controls.backgroundColor.value).toBe(
      context === 'campaign' ? '#502488' : '#123456',
    );
  }
});


describe('question visibility save confirmation', () => {
  for (const enabled of [false, true]) {
    it('preserves the draft when the server returns the opposite Show state: ' + enabled, () => {
      const { workflow, load, status } = setup('campaign');
      patchIntakeSettings(workflow, { allow_custom_donation: true });
      const fields = [{ datafield_id: 'question-1', label: 'Comments', type: 'Text', required: false, display_order: 1, enabled }];
      workflow.form.controls.additionalInformationEnabled.setValue(true);
      workflow.form.controls.additionalInformationFields.setValue(fields);
      load.mockReturnValue(of({ additional_information: { enabled: true, fields: [{ ...fields[0], enabled: !enabled }] } }));
      saveIntakeSettings(workflow);
      expect(workflow.form.controls.additionalInformationFields.value).toEqual(fields);
      expect(workflow.previewRevision()).toBe(0);
      expect(status).toHaveBeenLastCalledWith('error', expect.stringContaining('Show settings'));
    });
    it('saves and reloads the selected Show state: ' + enabled, () => {
      const { workflow, save, load, status } = setup('campaign');
      patchIntakeSettings(workflow, { allow_custom_donation: true });
      const fields = [{ datafield_id: 'question-1', label: 'Comments', type: 'Text', required: false, display_order: 1, enabled }];
      workflow.form.controls.additionalInformationEnabled.setValue(true);
      workflow.form.controls.additionalInformationFields.setValue(fields);
      load.mockReturnValue(of({ additional_information: { enabled: true, fields } }));
      saveIntakeSettings(workflow);
      expect(save).toHaveBeenCalledWith('campaign-1', expect.objectContaining({ additional_information: expect.objectContaining({ fields }) }));
      expect(workflow.form.controls.additionalInformationFields.value).toEqual(fields);
      expect(workflow.previewRevision()).toBe(1);
      expect(status).toHaveBeenLastCalledWith('success', 'Intake page settings updated.');
    });
  }
});
