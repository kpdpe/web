import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { Component, EventEmitter, Input, OnInit, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { firstValueFrom } from 'rxjs';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { errorMessage } from '../../core/api/api-error';
import { confirmAction } from '../../shared/ui/confirm-action';
import { CrmService, objectFromApi } from './crm.service';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-sms-sender-selector',
  imports: [CrmFieldErrorDirective, FormsModule, ButtonModule, DropDownListModule, TextBoxModule, DialogModule],
  templateUrl: './sms-sender-selector.component.html',
  styleUrl: './sms-sender-selector.component.css',
})
export class SmsSenderSelectorComponent implements OnInit {
  @Input() value = '';
  @Input() disabled = false;
  @Output() valueChange = new EventEmitter<string>();
  @Output() readyChange = new EventEmitter<boolean>();
  private readonly crm = inject(CrmService);
  private readonly auth = inject(AuthSessionService);
  private organizationId = '';
  readonly senders = signal<string[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly loaded = signal(false);
  readonly error = signal('');
  readonly dialog = signal(false);
  draft = '';

  ngOnInit(): void { this.organizationId = organizationIdFor(this.auth.session()); void this.load(); }
  private assertContext(): void {
    if (!this.organizationId || organizationIdFor(this.auth.session()) !== this.organizationId)
      throw new Error('Organization changed. Reload before managing SMS senders.');
  }
  select(value: unknown): void {
    this.value = typeof value === 'string' && this.senders().includes(value) ? value : '';
    this.valueChange.emit(this.value);
  }
  private apply(response: unknown): void {
    this.assertContext();
    const result = objectFromApi<{ senders: string[] }>(response);
    if (!Array.isArray(result.senders) || !result.senders.every(item => typeof item === 'string'))
      throw new Error('Unable to read SMS senders.');
    this.senders.set(result.senders);
    this.select(this.value);
  }
  async load(): Promise<void> {
    if (this.loading() || this.saving()) return;
    this.loading.set(true); this.loaded.set(false); this.readyChange.emit(false); this.error.set('');
    try {
      this.assertContext();
      this.apply(await firstValueFrom(this.crm.getSmsSenders(this.organizationId)));
      this.loaded.set(true); this.readyChange.emit(true);
    } catch (error) { this.error.set(errorMessage(error, 'Unable to load SMS senders.')); }
    finally { this.loading.set(false); }
  }
  async add(): Promise<void> {
    if (this.disabled || this.saving() || !this.loaded()) return;
    const signature = this.draft.trim();
    if (!signature || signature.length > 100 || /[\u0000-\u001f\u007f]/.test(signature)) {
      this.error.set('Enter a signature of 1–100 characters on one line.'); return;
    }
    if (this.senders().some(item => item.toLowerCase() === signature.toLowerCase())) {
      this.error.set('That SMS sender already exists.'); return;
    }
    this.saving.set(true); this.readyChange.emit(false); this.error.set('');
    try {
      this.assertContext();
      this.apply(await firstValueFrom(this.crm.addSmsSender(this.organizationId, signature)));
      this.select(signature); this.draft = '';
    } catch (error) { this.error.set(errorMessage(error, 'Unable to add SMS sender.')); }
    finally { this.saving.set(false); this.readyChange.emit(this.loaded()); }
  }
  async remove(signature: string): Promise<void> {
    if (this.disabled || this.saving() || !this.loaded()) return;
    this.saving.set(true); this.readyChange.emit(false); this.error.set('');
    try {
      if (!await confirmAction('Delete this SMS signature? Already scheduled messages will keep their saved signature.', { cssClass: 'platform-dialog-accent-header' })) return;
      this.assertContext();
      this.apply(await firstValueFrom(this.crm.deleteSmsSender(this.organizationId, signature)));
    } catch (error) { this.error.set(errorMessage(error, 'Unable to delete SMS sender.')); }
    finally { this.saving.set(false); this.readyChange.emit(this.loaded()); }
  }
}
