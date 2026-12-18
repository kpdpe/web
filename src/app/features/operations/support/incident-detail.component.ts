import { NonprofitDatePipe, ScreenZones } from '../../../shared/ui/nonprofit-date.pipe';
import { RouterLink } from '@angular/router';
import { JsonPipe, KeyValuePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { confirmAction } from '../../../shared/ui/confirm-action';
import { IncidentActivityComponent } from './incident-activity.component';
import { SupportService } from './support.service';
import { SUPPORT_STATUSES, SupportIncident, supportError } from './support.models';

@Component({
  providers: [ScreenZones],
  selector: 'app-incident-detail',
  imports: [RouterLink, NonprofitDatePipe, JsonPipe, KeyValuePipe, FormsModule, ButtonModule, DropDownListModule, TextBoxModule, AccordionModule, IncidentActivityComponent],
  templateUrl: './incident-detail.component.html',
  styleUrl: './incident-detail.component.css',
})
export class IncidentDetailComponent implements OnChanges, OnDestroy {
  @Input({ required: true }) incident!: SupportIncident;
  @Output() closed = new EventEmitter<void>();
  private readonly service = inject(SupportService);
  private destroyed = false;
  readonly current = signal<SupportIncident | null>(null);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly success = signal('');
  readonly statuses = SUPPORT_STATUSES;
  readonly verifiedAssignee = signal<{ account_id: string; name: string } | null>(null);
  severity = '';
  readonly severities = ['critical', 'error', 'warning', 'info'];
  status = '';
  assignee = '';
  note = '';
  ngOnChanges(): void { this.accept(this.incident); }
  ngOnDestroy(): void { this.destroyed = true; }
  private accept(incident: SupportIncident): void {
    this.current.set(incident); this.severity = incident.severity; this.status = incident.status; this.assignee = incident.assigned_to;
    this.verifiedAssignee.set(null);
  }
  async refresh(): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true); this.error.set(''); this.success.set('');
    try { const incident = await this.service.detail(this.incident.incident_id, this.incident.generation); if (!this.destroyed) this.accept(incident); }
    catch (error) { if (!this.destroyed) this.error.set(supportError(error)); }
    finally { if (!this.destroyed) this.busy.set(false); }
  }
  async lookup(self = false): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true); this.error.set(''); this.verifiedAssignee.set(null);
    try {
      const assignee = await this.service.assignee(self ? '' : this.assignee.trim());
      if (!this.destroyed) { this.assignee = assignee.account_id; this.verifiedAssignee.set(assignee); }
    } catch (error) { if (!this.destroyed) this.error.set(supportError(error)); }
    finally { if (!this.destroyed) this.busy.set(false); }
  }
  async save(action: string, value: string): Promise<void> {
    const incident = this.current();
    if (!incident || this.busy()) return;
    if (action === 'note' && (!value.trim() || value.trim().length > 4000)) { this.error.set('Enter an internal note of 1–4000 characters.'); return; }
    if (action === 'status' && (value === 'Resolved' || value === 'Closed') &&
        !(await confirmAction(incident.is_manual ? `${value} this support case?` : `${value === 'Resolved' ? 'Resolve' : 'Close'} this incident? Resolution stops listener notifications until a new occurrence opens another generation.`))) return;
    this.busy.set(true); this.error.set(''); this.success.set('');
    try {
      const updated = await this.service.update(incident, action, value);
      if (this.destroyed) return;
      this.accept(updated);
      if (action === 'note') this.note = '';
      this.success.set('Incident updated. The activity index may take a moment to refresh.');
    } catch (error) { if (!this.destroyed) this.error.set(supportError(error)); }
    finally { if (!this.destroyed) this.busy.set(false); }
  }
  relatedLink(item: SupportIncident): string[] {
    const paths: Record<string, string> = { campaign: 'campaigns', event: 'events', raffle: 'raffles', auction: 'auctions', store: 'stores', class: 'classes' };
    if (!item.channel || !paths[item.channel] || !item.organization_id || !item.record_id) return [];
    return item.channel === 'campaign'
      ? ['/operations/campaigns', item.organization_id, item.record_type === 'general_fund' ? 'general_fund' : 'campaign', item.record_id, 'edit']
      : ['/operations/' + paths[item.channel], item.organization_id, item.record_id, 'edit'];
  }
  async back(): Promise<void> {
    if (this.busy()) return;
    if (this.note.trim() && !(await confirmAction('Discard the unsaved internal note?'))) return;
    this.closed.emit();
  }
}
