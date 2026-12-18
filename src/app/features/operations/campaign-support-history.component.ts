import { organizationDateTime } from '../../shared/ui/organization-date';
import { SupportComponent } from './support/support.component';
import { Component, effect, inject, input, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { CampaignService } from '../campaign/campaign.service';
import { CampaignSupportContext } from './campaign-support.model';

export interface CampaignSupportActivity {
  operation_id: string;
  operator_id: string;
  organization_id: string;
  record_id?: string;
  record_type?: string;
  action: string;
  timestamp: string;
  result: string;
  note?: string;
  before?: unknown;
  after?: unknown;
}
export interface CampaignActivityPage { items: CampaignSupportActivity[]; next_cursor: string; }

@Component({
  selector: 'app-campaign-support-history',
  imports: [SupportComponent, JsonPipe, FormsModule, ButtonModule, TextBoxModule],
  templateUrl: './campaign-support-history.component.html',
  styleUrl: './campaign-support-history.component.css',
})
export class CampaignSupportHistoryComponent {
  readonly context = input.required<CampaignSupportContext>();
  readonly activityDate = (value: unknown) => organizationDateTime(value, this.context().organization.time_zone);
  private readonly campaigns = inject(CampaignService);
  private requests = new Subscription();
  private pageRequest?: Subscription;
  private attempt = '';
  private cursors = [''];
  readonly page = signal(0);
  readonly items = signal<CampaignSupportActivity[]>([]);
  readonly nextCursor = signal('');
  readonly loading = signal(false);
  readonly saving = signal(false);
  readonly error = signal('');
  readonly note = signal('');
  readonly saved = signal('');
  constructor() {
    effect(onCleanup => {
      const context = this.context();
      this.requests = new Subscription(); this.cursors = ['']; this.page.set(0);
      this.note.set(''); this.attempt = ''; this.saved.set(''); this.saving.set(false);
      this.load(context, '');
      onCleanup(() => this.requests.unsubscribe());
    });
  }
  changeNote(value: string): void { this.note.set(value); this.attempt = ''; this.saved.set(''); }
  reload(): void { this.cursors = ['']; this.page.set(0); this.load(this.context(), ''); }
  move(forward: boolean): void {
    if (this.loading()) return;
    if (forward && this.nextCursor()) { this.cursors.push(this.nextCursor()); this.page.update(value => value + 1); }
    else if (!forward && this.page() > 0) { this.cursors.pop(); this.page.update(value => value - 1); }
    else return;
    this.load(this.context(), this.cursors[this.page()]);
  }
  saveNote(): void {
    const note = this.note().trim(); if (!note || note.length > 4000 || this.saving()) return;
    const context = this.context(); this.saving.set(true); this.error.set('');
    this.attempt ||= crypto.randomUUID();
    this.requests.add(this.campaigns.addPlatformCampaignNote(context, note, this.attempt).subscribe({
      next: () => { this.saving.set(false); this.note.set(''); this.attempt = ''; this.saved.set('Internal note saved.'); this.reload(); },
      error: () => { this.saving.set(false); this.error.set('Unable to confirm that the note was saved. Retry the unchanged note to safely check the same operation.'); },
    }));
  }
  private load(context: CampaignSupportContext, cursor: string): void {
    this.pageRequest?.unsubscribe(); this.items.set([]); this.nextCursor.set(''); this.loading.set(true); this.error.set('');
    this.pageRequest = this.campaigns.getPlatformCampaignActivity(context.organization.organization_id, cursor).subscribe({
      next: page => {
        if (!Array.isArray(page.items) || page.items.some(row => row.organization_id !== context.organization.organization_id)) {
          this.error.set('Activity did not match the selected organization.'); this.loading.set(false); return;
        }
        this.items.set(page.items); this.nextCursor.set(page.next_cursor); this.loading.set(false);
      },
      error: () => { this.loading.set(false); this.error.set('Unable to load internal activity. Retry.'); },
    });
    this.requests.add(this.pageRequest);
  }
}
