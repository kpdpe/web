import { Component, DestroyRef, effect, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService } from '@syncfusion/ej2-angular-grids';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ReportingService } from './reporting.service';
import { additionalInformationCsv, displayAnswer, DonationInformation } from './campaign-additional-information';

@Component({
  selector: 'app-campaign-additional-information',
  imports: [ButtonModule, GridModule, DialogModule],
  providers: [PageService],
  templateUrl: './campaign-additional-information.component.html',
  styleUrl: './campaign-additional-information.component.css',
})
export class CampaignAdditionalInformationComponent {
  readonly campaignId = input.required<string>();
  private readonly reporting = inject(ReportingService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroyRef = inject(DestroyRef);
  private generation = 0;
  readonly rows = signal<DonationInformation[]>([]);
  readonly selected = signal<DonationInformation | null>(null);
  readonly cursor = signal('');
  readonly loaded = signal(false);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly displayAnswer = displayAnswer;
  constructor() {
    effect(() => {
      this.campaignId();
      this.sessions.session();
      this.generation++;
      this.rows.set([]);
      this.selected.set(null);
      this.cursor.set('');
      this.loaded.set(false);
      this.busy.set(false);
      this.error.set('');
    });
  }
  load(): void {
    if (this.busy() || !this.campaignId()) return;
    const generation = this.generation;
    const campaign = this.campaignId();
    this.busy.set(true);
    this.error.set('');
    this.reporting.getCampaignAdditionalInformation(campaign, this.cursor())
      .pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
        next: response => {
          if (generation !== this.generation) return;
          const page = response as { items?: DonationInformation[]; next_cursor?: string };
          if (!Array.isArray(page.items) || page.items.some(row => row.campaign_id !== campaign || !Array.isArray(row.additional_info))) {
            this.error.set('The additional information report could not be verified.');
          } else {
            const byId = new Map(this.rows().map(row => [row.transaction_id, row]));
            page.items.forEach(row => byId.set(row.transaction_id, row));
            this.rows.set([...byId.values()]);
            this.cursor.set(page.next_cursor ?? '');
            this.loaded.set(true);
          }
          this.busy.set(false);
        },
        error: () => {
          if (generation !== this.generation) return;
          this.error.set('Unable to load additional donor information. Reporting permission and the updated API are required.');
          this.busy.set(false);
        },
      });
  }
  export(): void {
    if (!this.loaded() || this.cursor() || this.busy()) return;
    const url = URL.createObjectURL(new Blob([additionalInformationCsv(this.rows())], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'campaign-additional-information.csv';
    link.click();
    URL.revokeObjectURL(url);
  }
}
