import { WritableSignal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Observable, finalize, switchMap } from 'rxjs';
import { validationErrorMessage } from '../../core/api/api-error';
import { IntakeBankAccount } from '../ui/intake-bank-account.component';
import { confirmAction } from '../ui/confirm-action';
import { recordValue } from '../forms/value-conversion';
import { intervalConfigurationsMatch } from './donation-intervals';
import type { RegistrationField } from '../registration-additional-info/registration-additional-info.component';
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

const restrictedQuestionMessage =
  'Do not request sensitive credentials, medical information, government identifiers, or marketing consent through custom questions.';
const medicalInformationPatterns: readonly RegExp[] = [
  /\b(?:medical|health(?:care)?|wellness|clinical)\b/i,
  /\b(?:mental|psychiatr\w*|psycholog\w*|counsel\w*|anxiety|depression|bipolar|ptsd|adhd|autis\w*)\b/i,
  /\b(?:diagnos\w*|illness\w*|disease\w*|symptom\w*|condition\w*|infection\w*|injur\w*|cancer|hiv|aids)\b/i,
  /\b(?:medication\w*|medicine\w*|meds?|prescription\w*|allerg\w*|treatment\w*|treated|treating|therap\w*|surger\w*|surgic\w*|hospital\w*|physician\w*|doctor\w*)\b/i,
  /\b(?:disabilit\w*|pregnan\w*|vaccin\w*|immuniz\w*|chronic|patient|weight|height|bmi)\b/i,
  /\bblood\s+(?:type|pressure)\b/i,
  /\b(?:drug|substance|alcohol|tobacco)\s+use\b/i,
];

/**
 * Mirrors GOVERNMENT_ID_REQUEST_PATTERNS in
 * registration-additional-info.component.ts, which blocks these at question
 * creation. The Save and Preview gate checks the same phrases so a question
 * already in a draft (created before that check, or edited) is still blocked.
 */
const governmentIdRequestPatterns: readonly RegExp[] = [
  /\bgovernment[\s-]*id/,
  /\bgovt\.?[\s-]*id/,
  /\bgov[\s-]*id\b/,
  /\bgovernment[\s-]*identifier/,
  /\bgovernment[\s-]*issued/,
  /\bgovernment[\s-]*identification/,
  /\bnational[\s-]*id\b/,
  /\bsocial[\s-]*security/,
  /\bssn\b/,
  /\bdriver'?s[\s-]*licen[cs]e/,
  /\bdriving[\s-]*licen[cs]e/,
  /\bpassport/,
  /\bstate[\s-]*id\b/,
];

function hasRestrictedQuestion(fields: readonly RegistrationField[]): boolean {
  return fields.some((field) => {
    if (field['enabled'] === false) return false;
    const optionLabels = Array.isArray(field.list_items)
      ? field.list_items.map((item) => item.list_item_text)
      : [];
    const prompt = [
      field.label,
      field['help_text'],
      field['placeholder'],
      ...optionLabels,
    ]
      .filter((value): value is string => typeof value === 'string')
      .join(' ');
    const normalized = prompt.toLowerCase().replace(/[’‘]/g, "'");
    return (
      medicalInformationPatterns.some((pattern) => pattern.test(prompt)) ||
      governmentIdRequestPatterns.some((pattern) => pattern.test(normalized))
    );
  });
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
  if (workflow.saving()) return;
  const intakeValues = workflow.form.getRawValue();
  if (
    intakeValues.additionalInformationEnabled &&
    hasRestrictedQuestion(intakeValues.additionalInformationFields)
  ) {
    workflow.status('error', restrictedQuestionMessage);
    return;
  }
  if (hasInvalidIntakeOptions(workflow.form)) {
    workflow.status(
      'error',
      'Provide a donation amount or allow custom donations, and choose default and recommended intervals from the enabled intervals.',
    );
    return;
  }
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
        const requestedFrequencies = submitted['recurring_frequencies'];
        const settings = workflow.normalize(response ?? {});
        const savedFrequencies = settings['recurring_frequencies'];
        if (Array.isArray(requestedFrequencies) && Array.isArray(savedFrequencies) &&
            (requestedFrequencies.length !== savedFrequencies.length ||
              requestedFrequencies.some(frequency => !savedFrequencies.includes(frequency)))) {
          workflow.status('error', 'The server did not confirm the selected giving options. Your edits are preserved. Reload and retry.');
          return;
        }
        if (Array.isArray(requestedFrequencies) && !Array.isArray(savedFrequencies)) {
          settings['recurring_frequencies'] = requestedFrequencies;
        }
        if (submitted['interval_configurations'] !== undefined &&
            !intervalConfigurationsMatch(submitted['interval_configurations'], settings['interval_configurations'])) {
          workflow.status('error', 'The server did not confirm the interval-specific amounts. Your edits are preserved. Reload the current application and retry.');
          return;
        }
        if (workflow.context === 'campaign' &&
            (settings['optimization'] === true) !== submitted['optimization']) {
          workflow.status('error', 'The server did not confirm the measurement setting. Your draft is preserved. Reload and retry.');
          return;
        }
        if (submitted['allow_tracking_code'] === true) {
          const requestedTracking = recordValue(submitted['tracking_code']);
          const savedTracking = recordValue(settings['tracking_code']);
          const trackingEnabled =
            settings['allow_tracking_code'] === true ||
            settings['allow_tracking_code'] === 'true';
          if (!trackingEnabled || savedTracking?.['label'] !== requestedTracking?.['label']) {
            workflow.status(
              'error',
              'The server did not confirm the Tracking Label. Your draft is preserved. Reload and retry.',
            );
            return;
          }
        }
        const requested = recordValue(submitted['additional_information']);
        const returned = recordValue(settings['additional_information']);
        const expectedFields = requested?.['fields'] as Array<{ datafield_id: string; enabled?: boolean }> ?? [];
        const savedFields = Array.isArray(returned?.['fields']) ? returned['fields'] as Array<{ datafield_id: string; enabled?: boolean }> : [];
        const matches = expectedFields.length === savedFields.length &&
          expectedFields.every(field => savedFields.some(saved =>
            saved.datafield_id === field.datafield_id &&
            (saved.enabled !== false) === (field.enabled !== false)));
        const enabledMatches = (requested?.['enabled'] === true) === (returned?.['enabled'] === true);
        if (!matches || !enabledMatches) {
          workflow.status('error', 'The server did not confirm all requested questions and their Show settings. Your draft is preserved. Please retry Save and Preview; the donor preview has not been updated.');
          return;
        }
        patchIntakeSettings(workflow, settings);
        workflow.previewRevision.update((revision) => revision + 1);
        workflow.status('success', 'Intake page settings updated.');
      },
      error: (error) => {
        if (current()) {
          workflow.status(
            'error',
            validationErrorMessage(error, 'Unable to update intake settings.'),
          );
        }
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
