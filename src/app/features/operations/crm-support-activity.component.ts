import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { CrmSupportService } from './crm-support.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { compareGridDates } from '../../shared/ui/grid-date-sort';

@Component({
  selector: 'app-crm-support-activity',
  imports: [NonprofitDatePipe, FormsModule, ButtonModule, TextBoxModule, GridModule],
  providers: [ScreenZones, PageService, SortService],
  templateUrl: './crm-support-activity.component.html',
  styleUrl: './crm-support-activity.component.css',
})
export class CrmSupportActivityComponent {
  readonly compareGridDates = compareGridDates;
  readonly scope = inject(CRM_SUPPORT_CONTEXT);
  private readonly service = inject(CrmSupportService);
  private readonly destroyRef = inject(DestroyRef);
  readonly rows = signal<Record<string, unknown>[]>([]);
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly error = signal('');
  readonly cursor = signal('');
  note = '';
  caseReference = '';
  constructor() { this.load(); }
  canLeave(): boolean | Promise<boolean> { return !this.note.trim() || confirmAction('Discard the unsaved support note?'); }
  load(more = false): void {
    if (this.loading()) return;
    this.loading.set(true); this.error.set('');
    this.service.activity(this.scope.organizationId, more ? this.cursor() : '').pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: page => { this.rows.set(more ? [...this.rows(), ...page.items] : page.items); this.cursor.set(page.next_cursor); this.loading.set(false); },
      error: () => { this.error.set('Unable to load support activity. Please retry.'); this.loading.set(false); },
    });
  }
  save(): void {
    if (!this.note.trim() || this.saving()) return;
    this.saving.set(true); this.error.set('');
    this.service.note(this.scope.organizationId, this.note.trim(), this.caseReference.trim()).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => { this.note = ''; this.saving.set(false); this.load(); },
      error: () => { this.error.set('The note could not be confirmed. Refresh activity before retrying.'); this.saving.set(false); },
    });
  }
}
