import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { compareGridDates } from "../../shared/ui/grid-date-sort";
import { Component } from "@angular/core";
import { CurrencyPipe } from "@angular/common";
import { ReactiveFormsModule } from "@angular/forms";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { DatePickerModule } from "@syncfusion/ej2-angular-calendars";
import { DropDownListModule } from "@syncfusion/ej2-angular-dropdowns";
import {
  AggregateService,
  ColumnModel,
  ExcelExportService,
  GridModule,
  PageService,
  SearchService,
  SortService,
  ToolbarService,
} from "@syncfusion/ej2-angular-grids";
import { TextBoxModule } from "@syncfusion/ej2-angular-inputs";
import { TabModule } from "@syncfusion/ej2-angular-navigations";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { ReferralDashboardModel } from "./referral-dashboard.model";

const column = (
  field: string,
  headerText: string,
  format?: string,
): ColumnModel => ({
  field,
  headerText,
  textAlign: "Left",
  headerTextAlign: format && !format.startsWith("MM") ? "Right" : "Left",
  // The template supplies the comparer with its own grid context.
  width: format ? 150 : 180,
  clipMode: "EllipsisWithTooltip",
  ...(format
    ? {
        format,
        type: format.startsWith("MM") ? "date" : "number",
        textAlign: format.startsWith("MM") ? "Left" : "Right",
      }
    : {}),
});
@Component({
  selector: "app-referral-dashboard",
  imports: [
    CurrencyPipe,
    NonprofitDatePipe,
    ReactiveFormsModule,
    ButtonModule,
    DatePickerModule,
    DropDownListModule,
    GridModule,
    TextBoxModule,
    TabModule,
    DialogModule,
  ],
  providers: [ScreenZones,
    PageService,
    SortService,
    SearchService,
    ToolbarService,
    ExcelExportService,
    AggregateService,
  ],
  templateUrl: "./referral-dashboard.component.html",
  styleUrl: "./referral-dashboard.component.css",
})
export class ReferralDashboardComponent extends ReferralDashboardModel {
  awardValue(key: string): number {
    const attributes = this.program()?.['program_attributes'] as Record<string, unknown> | undefined;
    const entry = Object.entries(attributes || {}).find(([name]) => name.replaceAll('_', '').toLowerCase() === key.replaceAll('_', '').toLowerCase());
    const value = Number(entry?.[1] ?? 0);
    return Number.isFinite(value) ? value : 0;
  }

  awardDuration(prefix: string): string {
    const attributes = this.program()?.['program_attributes'] as Record<string, unknown> | undefined;
    const cycle = Object.entries(attributes || {}).find(([name]) => name.replaceAll('_', '').toLowerCase() === `${prefix}payoutcycle`);
    const count = this.awardValue(`${prefix}_payout_frequency`);
    if (!count || !cycle) return '';
    const unit = String(cycle[1]).toLowerCase();
    return `${count} ${unit === 'monthly' ? 'Months' : unit === 'yearly' ? 'Years' : unit}`;
  }
  readonly compareGridDates = compareGridDates;
  readonly dateSortByTable: Record<
    string,
    { columns: { field: string; direction: "Descending" }[] }
  > = {
    Referrals: { columns: [{ field: "create_date", direction: "Descending" }] },
    Commissions: {
      columns: [{ field: "earned_date", direction: "Descending" }],
    },
    "Payout History": {
      columns: [{ field: "paid_date", direction: "Descending" }],
    },
    "Referral Credits": {
      columns: [{ field: "post_date", direction: "Descending" }],
    },
    "Redemption History": {
      columns: [{ field: "redeemed_date", direction: "Descending" }],
    },
  };
  earningsCurrency(): string {
    return String(this.earnings()["currency"] || "USD");
  }
  visibleTables() {
    const individual = ["individual", "user"].includes(
      this.session()?.accountType.trim().toLowerCase() || "",
    );
    return this.tables.filter(
      (table) => !individual || table.name !== "Referral Credits",
    );
  }
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly tables = [
    {
      name: "Referrals",
      rows: this.referrals,
      columns: [
        column("referee_name", "Organization"),
        column("subscription", "Subscription"),
        column("program_name", "Program Name"),
        column("create_date", "Date", "MM/dd/yyyy"),
      ],
    },
    {
      name: "Commissions",
      rows: this.commissions,
      columns: [
        column("earned_date", "Date", "MM/dd/yyyy"),
        column("program_name", "Program Code"),
        column("referee_account_name", "Organization"),
        column("source_transaction_number", "Transaction Number"),
        column("source_transaction_type", "Type"),
        column("gross_transaction_amount", "Donation", "C2"),
        column("platform_fee_amount", "Fee", "C2"),
        column("commission_rate", "Your Rate", "P0"),
        column("commission_amount", "Your Earned", "C2"),
        column("status", "Status"),
        column("available_date", "Available Date", "MM/dd/yyyy"),
      ],
    },
    {
      name: "Payout History",
      rows: this.payouts,
      columns: [
        column("paid_date", "Date", "MM/dd/yyyy"),
        column("amount", "Amount", "C2"),
        column("commission_count", "Commission Count", "N0"),
        column("status", "Status"),
      ],
    },
    {
      name: "Referral Credits",
      rows: this.credits,
      columns: [
        column("organization", "Organization"),
        column("subscription", "Subscription"),
        column("program", "Program Name"),
        column("amount", "Credit Amount", "C2"),
        column("post_date", "Post Date", "MM/dd/yyyy hh:mm a"),
      ],
    },
    {
      name: "Redemption History",
      rows: this.redemptions,
      columns: [
        column("organization", "Organization"),
        column("subscription", "Subscription"),
        column("post_date", "Credit Date", "MM/dd/yyyy hh:mm a"),
        column("redeemed_date", "Redeemed Date", "MM/dd/yyyy hh:mm a"),
        column("amount", "Amount", "C2"),
      ],
    },
  ];
}
