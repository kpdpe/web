import { WritableSignal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { EMAIL_PATTERN } from '../forms/contact-validators';

export function createUpdateForm(fb: FormBuilder) {
  return fb.group({
    name: ['', Validators.required],
    description: ['', Validators.required],
  });
}

export function createContributionForm(fb: FormBuilder) {
  return fb.group({
    source: ['', Validators.required],
    amount: [0, [Validators.required, Validators.min(0.01)]],
    giver_name: ['', Validators.required],
    giver_email: ['', [Validators.required, Validators.email, Validators.pattern(EMAIL_PATTERN)]],
  });
}

export function createTeamForm(fb: FormBuilder) {
  return fb.group({
    name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
    captain_name: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
    captain_email: ['', [Validators.required, Validators.email, Validators.pattern(EMAIL_PATTERN)]],
    has_target_goal: [false],
    goal_amount: [0],
    tagline: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
    message: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(65)]],
  });
}

export function syncTeamGoal(form: ReturnType<typeof createTeamForm>): void {
  const goal = form.controls.goal_amount;
  if (form.controls.has_target_goal.value) {
    goal.setValidators([Validators.required, Validators.min(1)]);
    goal.enable({ emitEvent: false });
  } else {
    goal.clearValidators();
    goal.setValue(0, { emitEvent: false });
    goal.disable({ emitEvent: false });
  }
  goal.updateValueAndValidity({ emitEvent: false });
}

export function teamRequest(
  form: ReturnType<typeof createTeamForm>,
  teamId: string,
  accountId: string,
  accountType: string,
  organizationId: string,
) {
  const value = form.getRawValue();
  return {
    team: {
      ...value,
      name: value.name?.trim(),
      captain_name: value.captain_name?.trim(),
      captain_email: value.captain_email?.trim(),
      tagline: value.tagline?.trim(),
      message: value.message?.trim(),
      goal_amount: value.has_target_goal ? value.goal_amount : 0,
    },
    ...(!teamId
      ? {
          account_id: accountId,
          ...(accountType.toLowerCase() === 'staff' ? { owner_account_id: organizationId } : {}),
        }
      : {}),
  };
}

export function resetTeamForm(form: ReturnType<typeof createTeamForm>): void {
  form.reset({
    name: '',
    captain_name: '',
    captain_email: '',
    has_target_goal: false,
    goal_amount: 0,
    tagline: '',
    message: '',
  });
}

export function toggleUpdateEditor(editor: {
  showUpdateForm: WritableSignal<boolean>;
  editingUpdateId: WritableSignal<string>;
  updateForm: ReturnType<typeof createUpdateForm>;
}): void {
  const show = !editor.showUpdateForm();
  editor.showUpdateForm.set(show);
  if (!show) {
    editor.editingUpdateId.set('');
    editor.updateForm.reset();
  }
}

export function resetTeamEditor(editor: {
  teamLoading: WritableSignal<boolean>;
  teamLoadFailed: WritableSignal<boolean>;
  teamEditorTab: WritableSignal<number>;
  editingTeamId: WritableSignal<string>;
  teamForm: ReturnType<typeof createTeamForm>;
  showTeamForm: WritableSignal<boolean>;
}): void {
  editor.teamLoading.set(false);
  editor.teamLoadFailed.set(false);
  editor.teamEditorTab.set(0);
  editor.editingTeamId.set('');
  resetTeamForm(editor.teamForm);
  editor.showTeamForm.set(false);
}
