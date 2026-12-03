import { withSocialPostId } from '../../core/query-params/social-attribution.service';
import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { IndividualFeatureShellComponent } from "./individual-feature-shell.component";

import { DialogModule } from "@syncfusion/ej2-angular-popups";

import { Component, OnInit, inject, signal } from "@angular/core";

import { RouterLink } from "@angular/router";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";

import {
  GridModule,
  PageService,
  SearchService,
  SortService,
  ToolbarService,
} from "@syncfusion/ej2-angular-grids";

import { AuthSessionService } from "../../core/auth/auth-session.service";
import { appEnvironment } from "../../core/config/app-environment";

import { IndividualGridRow, IndividualService } from "./individual.service";
import { activeSession } from "./individual-page-support";

@Component({
  selector: "app-individual-pledge-donation",
  imports: [
    ButtonModule,
    GridModule,
    IndividualFeatureShellComponent,
    RouterLink,
    DialogModule,
  ],
  providers: [PageService, SearchService, SortService, ToolbarService],
  styleUrl: "./newui-individual-pledge-donation.component.css",
  templateUrl: "./newui-individual-pledge-donation.component.html",
})
export class NewuiIndividualPledgeDonationComponent implements OnInit {
  readonly compareGridDates = compareGridDates;
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  readonly rows = signal<readonly IndividualGridRow[]>([]);
  readonly busy = signal(false);
  readonly error = signal("");
  readonly message = history.state?.givingSaved === true ? 'Pledge saved successfully.' : '';
  readonly pendingDelete = signal<IndividualGridRow | null>(null);
  ngOnInit(): void {
    this.load();
  }
  private load(): void {
    const session = activeSession(this.sessions);
    if (!session) return;
    this.busy.set(true);
    this.error.set("");
    this.individual.getPledgeRows(session).subscribe({
      next: (rows) => {
        this.rows.set(rows);
        this.busy.set(false);
      },
      error: () => {
        this.error.set("Unable to load pledge donations. Please try again.");
        this.busy.set(false);
      },
    });
  }
  paymentUrl(row: IndividualGridRow): string {
    const parts = [
      row["organization_id"],
      row["donor_contact_id"],
      row["donor_pledge_id"],
      row["balance_amount"],
    ];
    const balance = Number(row["balance_amount"]);
    if (!Number.isFinite(balance) || balance <= 0 ||
      parts.some((value) => value == null || String(value).trim() === ""))
      return "";
    const destination = `${appEnvironment.paymentIntakeUrl}:${parts.map((value) => encodeURIComponent(String(value))).join(":")}:us&key=&whitelabel=0`;
    return withSocialPostId(destination, row['social_post_id']);
  }
  confirmDelete(): void {
    const session = activeSession(this.sessions),
      row = this.pendingDelete();
    if (!session || !row?.["donor_pledge_id"] || this.busy()) return;
    this.busy.set(true);
    this.error.set("");
    this.individual
      .deletePledge(session, String(row["donor_pledge_id"]))
      .subscribe({
        next: () => {
          this.pendingDelete.set(null);
          this.load();
        },
        error: () => {
          this.error.set(
            "Unable to delete the pledge donation. Please try again.",
          );
          this.busy.set(false);
        },
      });
  }
}
