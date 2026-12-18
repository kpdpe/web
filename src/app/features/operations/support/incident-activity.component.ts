import { NonprofitDatePipe, ScreenZones } from '../../../shared/ui/nonprofit-date.pipe';
import { Component, Input, OnChanges, OnDestroy, inject, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { SupportService } from './support.service';
import { SupportActivity, supportError } from './support.models';

@Component({
  providers: [ScreenZones],
  selector: 'app-incident-activity',
  imports: [NonprofitDatePipe, ButtonModule],
  templateUrl: './incident-activity.component.html',
  styleUrl: './incident-activity.component.css',
})
export class IncidentActivityComponent implements OnChanges, OnDestroy {
  @Input({ required: true }) incidentId = '';
  @Input() organizationId: string | null = null;
  @Input() revision = 0;
  private readonly service = inject(SupportService);
  private request = 0;
  readonly events = signal<SupportActivity[]>([]);
  readonly cursor = signal('');
  readonly error = signal('');
  readonly loading = signal(false);
  ngOnChanges(): void { void this.load(true); }
  ngOnDestroy(): void { this.request++; }
  async load(reset = false): Promise<void> {
    const request = ++this.request;
    this.loading.set(true); this.error.set('');
    if (reset) { this.events.set([]); this.cursor.set(''); }
    try {
      const response = await this.service.activity(this.incidentId, reset ? '' : this.cursor());
      if (request !== this.request) return;
      this.events.update(events => [...events, ...response.items]);
      this.cursor.set(response.next_cursor);
    } catch (error) { if (request === this.request) this.error.set(supportError(error)); }
    finally { if (request === this.request) this.loading.set(false); }
  }
}
