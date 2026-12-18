import { NonprofitDatePipe, ScreenZones } from '../ui/nonprofit-date.pipe';
import { SponsorLogoEditorComponent } from './sponsor-logo-editor.component';
import { CAMPAIGN_EDITOR_CONTEXT } from "../../core/auth/campaign-editor-context";
import { CommonModule } from "@angular/common";
import {
  Component,
  Input,
  OnChanges,
  OnDestroy,
  inject,
  signal,
} from "@angular/core";
import { RouterLink } from "@angular/router";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { NumericTextBoxModule } from "@syncfusion/ej2-angular-inputs";
import {
  GridModule,
  PageService,
  SortService,
} from "@syncfusion/ej2-angular-grids";
import { DialogModule } from "@syncfusion/ej2-angular-popups";
import { Subscription } from "rxjs";
import {
  AuthSessionService,
  organizationIdFor,
} from "../../core/auth/auth-session.service";
import { SponsorshipService, SponsorLogoReview } from "./sponsorship.service";
import {
  filterPackageEvents,
  PackageEventChannel,
} from "./package-event-filter";
import { compareGridDates } from "../ui/grid-date-sort";
import { SponsorshipOrder } from "./sponsorship-order.model";

@Component({
  selector: "app-sponsorship-orders",
  imports: [NonprofitDatePipe,
    SponsorLogoEditorComponent,
    CommonModule,
    RouterLink,
    ButtonModule,
    NumericTextBoxModule,
    GridModule,
    DialogModule,
  ],
  providers: [ScreenZones, PageService, SortService],
  templateUrl: "./sponsorship-orders.component.html",
  styleUrl: "./sponsorship-orders.component.css",
})
export class SponsorshipOrdersComponent implements OnChanges, OnDestroy {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  @Input() moduleData: readonly {
    event_id?: string;
    raffle_id?: string;
    auction_id?: string;
    event_type?: string;
    id?: string;
    name?: string;
  }[] = [];
  @Input() moduleType: PackageEventChannel = "event";
  private readonly service = inject(SponsorshipService);
  private readonly sessions = inject(AuthSessionService);
  private request?: Subscription;
  private claimRequest?: Subscription;
  readonly rows = signal<SponsorshipOrder[]>([]);
  readonly loading = signal(false);
  readonly claiming = signal(false);
  readonly message = signal("");
  readonly failed = signal(false);
  readonly compareGridDates = compareGridDates;
  readonly sortSettings = {
    columns: [{ field: "create_date", direction: "Descending" as const }],
  };
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
  readonly selected = signal<SponsorshipOrder | null>(null);
  readonly quantity = signal(1);
  readonly retryClaim = signal(false);
  private pending?: { claim_id: string; quantity: number };
  private readonly pendingClaims = new Map<
    string,
    { claim_id: string; quantity: number }
  >();
  readonly moduleOptions = signal<{ moduleId: string; name: string }[]>([]);
  private loadedScope = "";
  readonly logoOrder = signal<SponsorshipOrder | null>(null);
  readonly logoDetails = signal<SponsorLogoReview | null>(null);
  readonly logoBusy = signal(false);
  readonly logoError = signal("");
  private logoRequest?: Subscription;

  readonly logoSaved = signal('');
  saveLogo(image: string, editor: SponsorLogoEditorComponent): void {
    const order = this.selected();
    const organization = this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session());
    if (!order || !organization || this.logoBusy()) return;
    this.logoBusy.set(true);
    this.logoError.set('');
    this.logoSaved.set('');
    this.logoRequest = this.service.uploadSponsorLogo(organization, order.order_id, order.event_id, this.moduleType, image).subscribe({
      next: result => { this.logoDetails.set(result); this.logoBusy.set(false); this.logoSaved.set('Logo saved and awaiting approval.'); editor.discard(); },
      error: () => { this.logoBusy.set(false); this.logoError.set('Unable to save the logo. Your changes are retained; please try again.'); },
    });
  }
  openLogo(order: SponsorshipOrder): void {
    this.logoRequest?.unsubscribe();
    this.logoOrder.set(order);
    this.logoDetails.set(null);
    this.reviewLogo("view");
  }

  reviewLogo(action: "view" | "approve" | "reject" | "manage_link"): void {
    const order = this.logoOrder();
    const organization =
      this.supportContext?.value.organization.organization_id ??
      organizationIdFor(this.sessions.session());
    if (!order || !organization || this.logoBusy()) return;
    this.logoBusy.set(true);
    this.logoError.set("");
    this.logoRequest = this.service
      .reviewSponsorLogo(organization, order.order_id, {
        event_id: order.event_id,
        event_type: this.moduleType,
        action,
        version: this.logoDetails()?.version,
      })
      .subscribe({
        next: (result) => {
          this.logoDetails.set(result);
          this.logoBusy.set(false);
        },
        error: (error) => { this.logoBusy.set(false); this.logoDetails.set(null);
          this.logoError.set(
            "Unable to load the sponsor logo. Close and reopen these details to try again.",
          );
        },
      });
  }

  ngOnChanges(): void {
    this.moduleOptions.set(
      filterPackageEvents(this.moduleData, this.moduleType)
        .map((module) => ({
          moduleId:
            module.event_id ||
            module.raffle_id ||
            module.auction_id ||
            module.id ||
            "",
          name: module.name || "Untitled",
        }))
        .filter((module) => !!module.moduleId),
    );

    const organization =
      this.supportContext?.value.organization.organization_id ??
      organizationIdFor(this.sessions.session());
    const scope = JSON.stringify([
      organization,
      this.moduleType,
      this.moduleOptions(),
    ]);
    if (scope !== this.loadedScope) {
      this.loadedScope = scope;
      this.load();
    }
  }

  ngOnDestroy(): void {
    this.request?.unsubscribe();
    this.claimRequest?.unsubscribe();
    this.logoRequest?.unsubscribe();
  }

  load(): void {
    if (this.claiming()) return;
    this.request?.unsubscribe();
    this.rows.set([]);
    this.loading.set(false);
    this.message.set("");
    this.failed.set(false);
    const organization =
      this.supportContext?.value.organization.organization_id ??
      organizationIdFor(this.sessions.session());
    if (!organization) {
      this.failed.set(true);
      this.message.set("No organization context is available.");
      return;
    }
    if (!this.moduleOptions().length) return;
    this.loading.set(true);
    this.request = this.service
      .getChannelSponsorshipOrders(
        organization,
        this.moduleOptions(),
        this.moduleType,
      )
      .subscribe({
        next: (orders) => {
          this.rows.set(orders);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
          this.failed.set(true);
          this.message.set(
            "Unable to load all sponsorship orders. Refresh orders to retry.",
          );
        },
      });
  }

  remaining(order: SponsorshipOrder): number {
    return Math.max(0, order.included_admissions - order.admissions_claimed);
  }
  open(order: SponsorshipOrder): void {
    this.logoRequest?.unsubscribe();
    this.logoOrder.set(null);
    this.logoDetails.set(null);
    this.logoError.set("");
    this.logoBusy.set(false);
    this.logoSaved.set('');
    this.selected.set(order);
    this.pending = this.pendingClaims.get(this.storageKey(order));
    try {
      const stored = sessionStorage.getItem(this.storageKey(order));
      if (stored) {
        const value = JSON.parse(stored);
        if (
          typeof value.claim_id === "string" &&
          Number.isInteger(value.quantity) &&
          value.quantity > 0 &&
          value.quantity <= 50
        )
          this.pending = value;
      }
    } catch {
      /* A retry stays available in memory when storage is unavailable. */
    }
    this.quantity.set(this.pending?.quantity ?? 1);
    this.retryClaim.set(!!this.pending);
    this.openLogo(order);
  }
  close(): void {
    if (this.claiming()) return;
    this.logoRequest?.unsubscribe();
    this.logoBusy.set(false);
    this.logoOrder.set(null);
    this.logoDetails.set(null);
    this.logoError.set("");
    this.selected.set(null);
  }
  issue(): void {
    if (this.moduleType === "auction") return;
    const order = this.selected();
    const organization =
      this.supportContext?.value.organization.organization_id ??
      organizationIdFor(this.sessions.session());
    if (!order || !organization || this.claiming()) return;
    const quantity = this.pending?.quantity ?? this.quantity();
    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 50 ||
      (!this.pending && quantity > this.remaining(order))
    )
      return;
    this.pending ??= { claim_id: crypto.randomUUID(), quantity };
    this.pendingClaims.set(this.storageKey(order), this.pending);
    try {
      sessionStorage.setItem(
        this.storageKey(order),
        JSON.stringify(this.pending),
      );
    } catch {
      /* Keep the same in-memory retry identity. */
    }
    this.claiming.set(true);
    this.message.set("");
    this.claimRequest = this.service
      .claimSponsorshipAdmissions(organization, order.order_id, {
        ...this.pending,
        event_id: order.event_id,
        event_type: this.moduleType,
      })
      .subscribe({
        next: (response) => {
          this.claiming.set(false);
          this.clearPending(order);
          const updated = {
            ...order,
            admissions_claimed: Math.max(
              order.admissions_claimed,
              response.admissions_claimed,
            ),
            ticket_ids: [
              ...new Set([...order.ticket_ids, ...response.ticket_ids]),
            ],
          };
          this.rows.update((rows) =>
            rows.map((row) =>
              row.order_id === order.order_id ? updated : row,
            ),
          );
          this.selected.set(updated);
          this.failed.set(false);
          this.message.set("Attendee tickets issued. Open the tickets below.");
        },
        error: (error) => {
          this.claiming.set(false);
          this.failed.set(true);
          if (error.status >= 400 && error.status < 500) {
            this.clearPending(order);
            this.selected.set(null);
            this.message.set(
              "Tickets could not be issued. Refresh the order to check its current allowance and permissions.",
            );
          } else {
            this.retryClaim.set(true);
            this.message.set(
              "The result could not be confirmed. Retry this claim to recover the same tickets safely.",
            );
          }
        },
      });
  }
  private clearPending(order: SponsorshipOrder): void {
    this.pendingClaims.delete(this.storageKey(order));
    this.pending = undefined;
    this.retryClaim.set(false);
    try {
      sessionStorage.removeItem(this.storageKey(order));
    } catch {
      /* Storage is optional. */
    }
  }
  private storageKey(order: SponsorshipOrder): string {
    return `sponsorship-claim:${this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session())}:${order.event_id}:${order.order_id}`;
  }
}
