import { loadIndividualRows } from './individual-page-support';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { firstValueFrom } from 'rxjs';
import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService, SearchService, SortService } from '@syncfusion/ej2-angular-grids';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualGridRow, IndividualService } from './individual.service';

@Component({
  selector: 'app-individual-payment-sources',
  imports: [ButtonModule, GridModule, IndividualFeatureShellComponent, RouterLink],
  providers: [PageService, SearchService, SortService],
  templateUrl: './payment-sources.component.html',
  styleUrl: './payment-sources.component.css',
})
export class PaymentSourcesComponent implements OnInit {
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  readonly rows = signal<readonly IndividualGridRow[]>([]);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly isOrganization = this.sessions.session()?.accountType.toLowerCase() === 'organization';

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    loadIndividualRows({
      sessions: this.sessions,
      busy: this.busy,
      error: this.error,
      rows: this.rows,
      request: (session) => this.individual.getPaymentRows(session),
      failure: 'Unable to load your wallet. Please try again.',
    });
  }

  async selectDefault(row: IndividualGridRow): Promise<void> {
    const session = this.sessions.session();
    if (
      !session ||
      !this.isOrganization ||
      this.busy() ||
      String(row['status']).toLowerCase() !== 'ready' ||
      row['payment_source_type'] === 'paypal_commerce_venmo'
    )
      return;
    this.busy.set(true);
    this.error.set('');
    const walletId = String(row['wallet_id'] ?? '');
    try {
      const response = await firstValueFrom(
        this.individual.updateDefaultPaymentSource(session, walletId, {
          default_payment_source: {
            wallet_id: walletId,
            payment_method_id: row['payment_method_id'],
            payment_source_type: row['payment_source_type'],
            payment_source_id: row['payment_source_id'],
            payment_source_name:
              row['payment_source_type'] === 'paypal_commerce_paypal'
                ? row['account']
                : `${row['fundType']} - ${row['account']}`,
            status_state: row['status'],
          },
        }),
      );
      if (!response) throw new Error('Default payment source could not be saved.');
      this.load();
    } catch {
      this.error.set('Unable to update the default payment source. Please try again.');
      this.busy.set(false);
    }
  }
}
