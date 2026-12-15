import { FormControl, FormGroup, Validators } from '@angular/forms';
import { stringValue } from '../../shared/forms/value-conversion';

export interface EmailCallToAction {
  name: string;
  description: string;
  action_label: string;
  action_url: string;
  action_id: string;
  trackable: boolean;
}

export function createTemplateAction(value: Record<string, unknown> = {}, flyer = false) {
  const required = [Validators.required, Validators.pattern(/\S/)];
  const trackable = value['trackable'] === true;
  return new FormGroup({
    name: new FormControl(stringValue(value['name']), {
      nonNullable: true,
      validators: required,
    }),
    description: new FormControl(stringValue(value['description']), {
      nonNullable: true,
      validators: flyer ? [] : required,
    }),
    action_label: new FormControl(stringValue(value['action_label']), {
      nonNullable: true,
      validators: required,
    }),
    action_url: new FormControl(stringValue(value['action_url']), {
      nonNullable: true,
      validators: required,
    }),
    action_id: new FormControl(stringValue(value['action_id']), {
      nonNullable: true,
      validators: trackable ? required : [],
    }),
    trackable: new FormControl(trackable, { nonNullable: true }),
  });
}

export function selectTemplateAction(form: ReturnType<typeof createTemplateAction>, options: readonly Record<string, unknown>[], id: unknown): void {
  if (!form.controls.trackable.value) return;
  const selected = options.find(item => item['action_id'] === id);
  form.patchValue({
    name: stringValue(selected?.['name']),
    description: stringValue(selected?.['description']),
    action_label: stringValue(selected?.['action_label']),
    action_url: stringValue(selected?.['action_url']),
    action_id: stringValue(selected?.['action_id']),
  });
}
