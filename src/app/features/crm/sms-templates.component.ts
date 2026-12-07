import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { Component, OnInit, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { SmsTemplate, readSmsTemplates, writeSmsTemplates } from './sms-template.model';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-sms-templates',
  imports: [CrmFieldErrorDirective, ReactiveFormsModule, ButtonModule, TextBoxModule],
  templateUrl: './sms-templates.component.html',
  styleUrl: './sms-templates.component.css',
})
export class SmsTemplatesComponent implements OnInit {
  private readonly sessions = inject(AuthSessionService);
  private readonly fb = inject(FormBuilder);
  readonly useTemplate = output<SmsTemplate>();
  readonly templates = signal<SmsTemplate[]>([]);
  readonly message = signal('');
  readonly messageIsError = signal(false);
  readonly loadFailed = signal(false);
  readonly editingIndex = signal<number | null>(null);
  readonly tokens = [
    { label: 'First Name', value: '{{first_name}}' },
    { label: 'Last Name', value: '{{last_name}}' },
    { label: 'Organization', value: '{{organization_name}}' },
  ];
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    body: ['', [Validators.required, Validators.pattern(/\S/)]],
  });
  private organizationId = '';

  ngOnInit(): void {
    this.organizationId = organizationIdFor(this.sessions.session());
    try {
      this.templates.set(readSmsTemplates(localStorage, this.organizationId));
    } catch {
      this.loadFailed.set(true);
      this.messageIsError.set(true);
      this.message.set('Unable to read saved SMS templates. Existing data has not been changed.');
    }
  }

  addToken(token: string): void {
    this.form.controls.body.setValue(this.form.controls.body.value + token);
  }

  save(): void {
    this.messageIsError.set(false);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.messageIsError.set(true);
      this.message.set('Please enter both a template name and message body.');
      return;
    }
    const value = this.form.getRawValue();
    const template = { name: value.name.trim(), body: value.body.trim() };
    const templates = [...this.templates()];
    const index = this.editingIndex();
    if (index === null) templates.unshift(template);
    else templates[index] = template;
    if (this.persist(templates)) {
      this.cancelEdit();
      this.message.set(index === null ? 'SMS template created.' : 'SMS template updated.');
    }
  }

  edit(index: number): void {
    this.messageIsError.set(false);
    this.editingIndex.set(index);
    this.form.setValue(this.templates()[index]);
    this.message.set('');
  }

  cancelEdit(): void {
    this.editingIndex.set(null);
    this.form.reset();
  }

  async remove(index: number): Promise<void> {
    const template = this.templates()[index];
    if (!template || !(await confirmAction(`Delete template "${template.name}"?`, { cssClass: 'platform-dialog-accent-header' }))) return;
    if (this.persist(this.templates().filter((_, position) => position !== index))) {
      this.cancelEdit();
      this.message.set('SMS template deleted.');
    }
  }

  private persist(templates: SmsTemplate[]): boolean {
    this.messageIsError.set(false);
    if (this.loadFailed()) return false;
    if (organizationIdFor(this.sessions.session()) !== this.organizationId) {
      this.messageIsError.set(true);
      this.message.set('Organization changed. Reopen SMS Templates before saving.');
      return false;
    }
    try {
      writeSmsTemplates(localStorage, this.organizationId, templates);
      this.templates.set(templates);
      return true;
    } catch {
      this.messageIsError.set(true);
      this.message.set('Unable to save templates in this browser. Your edits have been kept.');
      return false;
    }
  }
}
