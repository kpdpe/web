import { AbstractControl, ValidationErrors } from '@angular/forms';
import { SanitizeHtmlHelper } from '@syncfusion/ej2-base';

/** Keep the editor's HTML formatting and tokens; use its sanitizer at the API boundary too. */
export function sanitizeTemplateBody(value: unknown): string {
  return SanitizeHtmlHelper.sanitize(typeof value === 'string' ? value : '');
}

export function templateBodyRequired(control: AbstractControl): ValidationErrors | null {
  const form = control.parent;
  const usesResource =
    form?.get('email_type')?.value === 'marketing' &&
    Boolean(String(form.get('resource_id')?.value || '').trim());
  if (usesResource || form?.get('template_type')?.value === 'flyer') return null;

  // A blank editor can contain paragraphs, breaks, NBSPs and zero-width characters.
  const content = document.createElement('template');
  content.innerHTML = sanitizeTemplateBody(control.value);
  const text = (content.content.textContent || '').replace(/[\s\u200B-\u200D\uFEFF]/g, '');
  return text ? null : { required: true };
}
