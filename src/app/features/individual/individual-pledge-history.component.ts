import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { IndividualFeatureShellComponent } from "./individual-feature-shell.component";

import { CurrencyPipe } from "@angular/common";
import { Component, OnInit, inject, signal } from "@angular/core";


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
    NonprofitDatePipe,
    GridModule,
    IndividualFeatureShellComponent,
    RouterLink,
  ],
  providers: [ScreenZones, PageService, SearchService, SortService],
  templateUrl: "./individual-pledge-history.component.html",
  styleUrl: "./individual-pledge-history.component.css",
})
export class IndividualPledgeHistoryComponent implements OnInit {
  readonly compareGridDates = compareGridDates;
  private readonly route = inject(ActivatedRoute);
  private readonly individual = inject(IndividualService);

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
        this.details.set({ ...result, organization_id: organizationId });
        this.rows.set(
          arrayFromApi<IndividualGridRow>(result, "pledge_payments").map(payment => ({
            ...payment,
            donationType: stringValue(payment['donation_type']),
            receiptUrl: this.safeReceiptUrl(payment['tax_receipt_url']),
          })),
        );
      });
  }
  private safeReceiptUrl(value: unknown): string {
    try {
      const url = new URL(String(value || ''));
      return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password ? url.href : '';
    } catch { return ''; }
  }
}
