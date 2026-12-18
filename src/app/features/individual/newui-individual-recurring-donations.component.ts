import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { loadIndividualRows } from './individual-page-support';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { RecurringDonation } from './recurring-donation.model';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridModule,
  PageService,
  SearchService,
  SortService,
  ToolbarService,
} from '@syncfusion/ej2-angular-grids';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualService } from './individual.service';

@Component({
  selector: 'app-individual-recurring-donations',
  imports: [
    ButtonModule,
    NonprofitDatePipe,
    DialogModule,
    GridModule,
    IndividualFeatureShellComponent,
    RouterLink,
  ],
  providers: [ScreenZones, PageService, SearchService, SortService, ToolbarService],
  templateUrl: './newui-individual-recurring-donations.component.html',
  styleUrl: './newui-individual-recurring-donations.component.css',
})
export class NewuiIndividualRecurringDonationsComponent implements OnInit {
  readonly compareGridDates = compareGridDates;
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  readonly rows = signal<readonly RecurringDonation[]>([]);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly message = signal(
    history.state?.givingSaved === true ? 'Donation saved successfully.' : '',
  );
  readonly pendingDelete = signal<RecurringDonation | null>(null);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    loadIndividualRows({
      sessions: this.sessions,
      busy: this.busy,
      error: this.error,
      rows: this.rows,
      request: (session) => this.individual.getRecurringRows(session),
      failure: 'Unable to load recurring donations. Please try again.',
    });
  }

  confirmDelete(): void {
    const session = this.sessions.session();
    const payment = this.pendingDelete();
    if (!session?.accountId || !payment?.schedule_payment_id || this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    this.message.set('');
    this.individual.deleteRecurringDonation(session, payment.schedule_payment_id).subscribe({
      next: () => {
        this.pendingDelete.set(null);
        this.message.set('Recurring donation cancelled successfully.');
        this.load();
      },
      error: () => {
        this.error.set('Unable to cancel the recurring donation. Please try again.');
        this.busy.set(false);
      },
    });
  }
}
