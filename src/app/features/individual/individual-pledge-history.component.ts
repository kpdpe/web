import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { IndividualFeatureShellComponent } from "./individual-feature-shell.component";

import { CurrencyPipe, DatePipe } from "@angular/common";
import { Component, OnInit, inject, signal } from "@angular/core";
import { AuthSessionService } from '../../core/auth/auth-session.service';

import { ActivatedRoute, RouterLink } from "@angular/router";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";

import {
  GridModule,
  PageService,
  SearchService,
  SortService,
} from "@syncfusion/ej2-angular-grids";

import { arrayFromApi } from "../reporting/reporting.service";
import { IndividualGridRow, IndividualService } from "./individual.service";
import { numberValue, stringValue } from "./individual-page-support";

@Component({
  selector: "app-individual-pledge-history",
  imports: [
    ButtonModule,
    CurrencyPipe,
    DatePipe,
    GridModule,
    IndividualFeatureShellComponent,
    RouterLink,
  ],
  providers: [PageService, SearchService, SortService],
  templateUrl: "./individual-pledge-history.component.html",
  styleUrl: "./individual-pledge-history.component.css",
})
export class IndividualPledgeHistoryComponent implements OnInit {
  readonly compareGridDates = compareGridDates;
  private readonly route = inject(ActivatedRoute);
  private readonly individual = inject(IndividualService);
  private readonly sessions = inject(AuthSessionService);
  readonly receiptError = signal('');
  readonly details = signal<Record<string, unknown> | null>(null);
  readonly rows = signal<readonly IndividualGridRow[]>([]);
  protected readonly stringValue = stringValue;
  protected readonly numberValue = numberValue;

  ngOnInit(): void {
    const organizationId =
      this.route.snapshot.paramMap.get("organization_id") ?? "";
    const contactId =
      this.route.snapshot.paramMap.get("donor_contact_id") ?? "";
    const pledgeId = this.route.snapshot.paramMap.get("donor_pledge_id") ?? "";
    this.individual
      .getPledgeHistory(organizationId, contactId, pledgeId)
      .subscribe((result) => {
        if (!result) {
          this.receiptError.set('Unable to load pledge payments. Please reopen the pledge to retry.');
          return;
        }
        this.details.set(result);
        this.rows.set(
          arrayFromApi<IndividualGridRow>(result ?? {}, "pledge_payments"),
        );
        const session = this.sessions.session();
        if (session && this.rows().some(row => row['transaction_id'])) {
          this.individual.getDonationRows(session).subscribe({
            next: donations => this.rows.update(payments => payments.map(payment => {
              const donation = donations.find(row => row['transactionid'] === payment['transaction_id']);
              return { ...payment, donationType: donation?.['donationtype'] || payment['donation_type'] || '', receiptUrl: this.safeReceiptUrl(donation?.['taxReceiptURL']) };
            })),
            error: () => this.receiptError.set('Tax receipts could not be loaded. Please reload to retry.'),
          });
        }
      });
  }

  private safeReceiptUrl(value: unknown): string {
    try {
      const url = new URL(String(value || ''));
      return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : '';
    } catch { return ''; }
  }
}
