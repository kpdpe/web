import { WritableSignal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Observable, finalize, switchMap } from 'rxjs';
import { IntakeBankAccount } from '../ui/intake-bank-account.component';
import { confirmAction } from '../ui/confirm-action';
import { recordValue } from '../forms/value-conversion';
import {
  IntakeContext,
  IntakeForm,
  hasInvalidIntakeOptions,
  intakePayload,
  patchIntakeForm,
} from './intake-form';

export interface IntakeWorkflow {
  readonly context: IntakeContext;
  readonly form: IntakeForm;
  readonly builder: FormBuilder;
  readonly loaded: WritableSignal<boolean>;
  readonly saving: WritableSignal<boolean>;
  readonly bankAccount: WritableSignal<IntakeBankAccount | null>;
  readonly previewRevision: WritableSignal<number>;
  readonly campaignId: () => string;
  readonly identity: () => unknown;
  readonly status: (type: 'success' | 'info' | 'error', message: string) => void;
  readonly load: (campaignId: string) => Observable<Record<string, unknown>>;
  readonly save: (campaignId: string, settings: Record<string, unknown>) => Observable<unknown>;
  readonly reset: (campaignId: string) => Observable<unknown>;
  readonly normalize: (settings: Record<string, unknown>) => Record<string, unknown>;
  loadVersion: number;
}

export function patchIntakeSettings(
  workflow: IntakeWorkflow,
  settings: Record<string, unknown>,
): void {
  workflow.loaded.set(true);
  workflow.bankAccount.set(recordValue(settings['campaign_bank_account']));
  patchIntakeForm(workflow.form, workflow.builder, settings, workflow.context);
}

export function loadIntakeSettings(workflow: IntakeWorkflow): void {
  const version = ++workflow.loadVersion;
  workflow.loaded.set(false);
  const campaignId = workflow.campaignId();
  const identity = workflow.identity();
  if (!campaignId) return;
  const current = () =>
    version === workflow.loadVersion &&
    campaignId === workflow.campaignId() &&
    identity === workflow.identity();
  workflow.load(campaignId).subscribe({
    next: (settings) => {
      if (current()) patchIntakeSettings(workflow, workflow.normalize(settings ?? {}));
    },
    error: () => {
      if (current())
        workflow.status('error', 'Unable to load intake settings. Reopen the Intake tab to retry.');
    },
  });
}

export function saveIntakeSettings(workflow: IntakeWorkflow): void {
  if (!workflow.loaded()) {
    workflow.status(
      'error',
      'Load the saved intake settings before saving. Reopen the Intake tab to retry.',
    );
    return;
  }
  if (hasInvalidIntakeOptions(workflow.form)) {
    workflow.status(
      'error',
      'Provide a donation amount or allow custom donations, and choose default and recommended intervals from the enabled intervals.',
    );
    return;
  }
  if (workflow.saving()) return;
  const campaignId = workflow.campaignId();
  if (!campaignId || workflow.form.invalid) {
    workflow.form.markAllAsTouched();
    workflow.status('error', !campaignId ? 'The donation page is not loaded. Reopen Donation Intake before saving.' : 'Some intake settings are invalid. Check the donation amounts and required settings on the other tabs.');
    return;
  }
  const identity = workflow.identity();
  const current = () => campaignId === workflow.campaignId() && identity === workflow.identity();
  const submitted = intakePayload(workflow.form, workflow.bankAccount(), workflow.context);
  ++workflow.loadVersion; // Ignore reads started before this save.
  workflow.saving.set(true);
  workflow
    .save(campaignId, submitted)
    .pipe(
      switchMap(() => workflow.load(campaignId)),
      finalize(() => workflow.saving.set(false)),
    )
    .subscribe({
      next: (response) => {
        if (!current()) return;
        const settings = workflow.normalize(response ?? {});
        const requested = recordValue(submitted['additional_information']);
        const returned = recordValue(settings['additional_information']);
        const expectedFields = requested?.['fields'] as Array<{ datafield_id: string }> ?? [];
        const savedFields = Array.isArray(returned?.['fields']) ? returned['fields'] as Array<{ datafield_id: string }> : [];
        const matches = expectedFields.length === savedFields.length &&
          expectedFields.every(field => savedFields.some(saved => saved.datafield_id === field.datafield_id));
        if (!matches || (requested?.['enabled'] === true && returned?.['enabled'] !== true)) {
          workflow.status('error', 'The server did not return all requested questions. Your draft is preserved. Please retry Save and Preview; the donor preview has not been updated.');
          return;
        }
        patchIntakeSettings(workflow, settings);
        workflow.previewRevision.update((revision) => revision + 1);
        workflow.status('success', 'Intake page settings updated.');
      },
      error: () => {
        if (current()) workflow.status('error', 'Unable to update intake settings.');
      },
    });
}

export async function resetIntakeSettings(
  workflow: IntakeWorkflow,
  confirm: (message: string) => Promise<boolean> = confirmAction,
): Promise<void> {
  const campaignId = workflow.campaignId();
  const identity = workflow.identity();
  const current = () => campaignId === workflow.campaignId() && identity === workflow.identity();
  if (
    workflow.saving() ||
    !(await confirm('Reset intake settings to their defaults?')) ||
    workflow.saving() ||
    !current()
  )
    return;
  const resetLocalDefaults = () => {
    // Unsaved Campaign editors historically permit a local reset; Home requires a saved campaign.
    if (workflow.context === 'campaign')
      workflow.form.reset({
        backgroundColor: '#502488',
        primaryColor: '#3AB04C',
        buttonColor: '#3AB04C',
        buttonTextColor: '#FFFFFF',
        displayImage: false,
        callToAction: 'Enter Donation Amount',
        allowCustomDonation: true,
        minimumDonationAmount: 1,
        payerCoverFee: true,
        allowAchPayment: false,
        allowVenmoPayment: false,
        allowPaypalPayment: false,
      });
  };
  if (!campaignId) {
    resetLocalDefaults();
    return;
  }
  workflow.saving.set(true);
  workflow
    .reset(campaignId)
    .pipe(finalize(() => workflow.saving.set(false)))
    .subscribe({
      next: () => {
        if (!current()) return;
        resetLocalDefaults();
        loadIntakeSettings(workflow);
        workflow.previewRevision.update((revision) => revision + 1);
        workflow.status('success', 'Intake page settings reset to default.');
      },
      error: () => {
        if (current()) workflow.status('error', 'Unable to reset intake settings.');
      },
    });
}
