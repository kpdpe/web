import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { MultiSelectModule, DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { CrmService, objectFromApi } from './crm.service';
import { SmsTemplate } from './sms-template.model';
import { errorMessage } from '../../core/api/api-error';

interface SmsTriggerRule { enabled: boolean; template_name: string; body: string; }
interface SmsTriggerOption { id: string; name: string; supported: boolean; unavailable_reason: string; }

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-sms-triggers',
  imports: [CrmFieldErrorDirective, FormsModule, ButtonModule, MultiSelectModule, DropDownListModule, TextBoxModule],
  templateUrl: './sms-triggers.component.html',
  styleUrl: './sms-triggers.component.css',
})
export class SmsTriggersComponent implements OnInit {
  @Output() savingChange = new EventEmitter<boolean>();
  @Input() templates: SmsTemplate[] = [];
  private readonly crm = inject(CrmService);
  private readonly session = inject(AuthSessionService);
  private readonly router = inject(Router);
  private organizationId = '';
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly loaded = signal(false);
  readonly error = signal('');
  readonly notice = signal('');
  readonly fields = { text: 'name', value: 'id' };
  options: SmsTriggerOption[] = [];
  unavailable: SmsTriggerOption[] = [];
  selected: string[] = [];
  rules: Record<string, SmsTriggerRule> = {};

  ngOnInit(): void {
    this.organizationId = organizationIdFor(this.session.session());
    void this.load();
  }

  private assertContext(): void {
    if (!this.organizationId || organizationIdFor(this.session.session()) !== this.organizationId)
      throw new Error('Organization context changed. Reload before editing SMS triggers.');
  }

  async load(): Promise<void> {
    if (this.loading() || this.saving()) return;
    this.loading.set(true);
    this.loaded.set(false);
    this.error.set('');
    try {
      this.assertContext();
      const response = objectFromApi<{ catalog: SmsTriggerOption[]; rules: Record<string, SmsTriggerRule> }>(
        await firstValueFrom(this.crm.getSmsTriggers(this.organizationId)));
      this.assertContext();
      if (!Array.isArray(response.catalog) || !response.rules || typeof response.rules !== 'object')
        throw new Error('SMS trigger settings are unavailable.');
      this.options = response.catalog.filter(option => option.supported);
      this.unavailable = response.catalog.filter(option => !option.supported);
      this.rules = structuredClone(response.rules);
      this.selected = this.options.filter(option => this.rules[option.id]?.enabled).map(option => option.id);
      this.loaded.set(true);
    } catch (error) {
      const message = errorMessage(error, 'Unable to load SMS triggers.');
      this.error.set(/failed to fetch|networkerror|http failure response/i.test(message)
        ? 'Unable to connect to SMS trigger settings. Please retry.' : message);
    }
    finally { this.loading.set(false); }
  }

  updateSelection(): void {
    for (const id of this.selected) this.rules[id] ??= { enabled: true, template_name: '', body: '' };
    this.notice.set('');
  }

  chooseTemplate(id: string, name: unknown): void {
    const template = this.templates.find(item => item.name === name);
    if (template) this.rules[id] = { enabled: true, template_name: template.name, body: template.body };
  }

  label(id: string): string { return this.options.find(option => option.id === id)?.name || id; }

  async save(): Promise<void> {
    if (!this.loaded() || this.saving()) return;
    this.error.set('');
    this.notice.set('');
    this.saving.set(true);
    this.savingChange.emit(true);
    try {
      this.assertContext();
      const rules: Record<string, SmsTriggerRule> = {};
      for (const id of this.selected) {
        const rule = this.rules[id];
        if (!this.options.some(option => option.id === id) || !rule?.template_name.trim() ||
            !rule.body.trim() || rule.body.length > 1600)
          throw new Error('Choose a template and enter 1–1600 characters for every selected trigger.');
        rules[id] = { ...rule, enabled: true, body: rule.body.trim() };
      }
      await firstValueFrom(this.crm.updateSmsTriggers(this.organizationId, { sms_triggers: rules }));
      this.assertContext();
      this.notice.set(this.selected.length ? 'SMS triggers saved.' : 'All SMS triggers disabled.');
    } catch (error) { this.error.set(errorMessage(error, 'Unable to update SMS triggers.')); }
    finally { this.saving.set(false); this.savingChange.emit(false); }
  }

  cancel(): void { if (!this.saving()) void this.router.navigate(['/crm/sms']); }
}
