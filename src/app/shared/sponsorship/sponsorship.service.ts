import { gridDateTimestamp } from "../ui/grid-date-sort";
import { downloadValue } from "../downloads/download-response";
import {
  SponsorshipOrder,
  SponsorshipOrderPage,
  SponsorshipClaimRequest,
  SponsorshipClaimResult,
} from "./sponsorship-order.model";
import { assertApiSuccess } from "../../core/api/api-response";
import { Injectable } from "@angular/core";
import {
  Observable,
  throwError,
  map,
  of,
  switchMap,
  from,
  EMPTY,
  expand,
  mergeMap,
  reduce,
  toArray,
  defer,
} from "rxjs";
import { AuthSessionService } from "../../core/auth/auth-session.service";
import { ApiClientService } from "../../core/api/api-client.service";
import { SponsorshipPackageRequest } from "./sponsorship-package.model";

/** Shared organization sponsorship contract; feature routers retain event/raffle/auction ownership. */
@Injectable({ providedIn: "root" })
export class SponsorshipService {
  constructor(
    private readonly api: ApiClientService,
    private readonly sessions: AuthSessionService,
  ) {}

  getRaffleBenefitEvent(organization: string, eventId: string, eventType: string): Observable<unknown> {
    const channel = eventType === 'raffle' ? 'raffles' : eventType === 'auction' ? 'auctions' : 'tickets';
    return this.api.get<unknown>(`/organization/${encodeURIComponent(organization)}/${channel}/${encodeURIComponent(eventId)}`).pipe(map(assertApiSuccess));
  }
  getRaffleBenefitPrizes(organization: string, eventId: string): Observable<unknown> {
    return this.api.get<unknown>(`/organization/${encodeURIComponent(organization)}/raffles/${encodeURIComponent(eventId)}/prizes`).pipe(map(assertApiSuccess));
  }
  uploadSponsorLogo(organization: string, order: string, eventId: string, eventType: string, image: string): Observable<SponsorLogoReview> {
    return this.reviewSponsorLogo(organization, order, { event_id: eventId, event_type: eventType, action: 'manage_link' }).pipe(
      switchMap(result => {
        const token = result.manage_url ? new URL(result.manage_url).hash.slice(1) : '';
        if (!token) return throwError(() => new Error('Unable to obtain a private upload link.'));
        return this.api.post<SponsorLogoReview, object>('/sponsorship/logos/manage', { token, action: 'upload', image });
      }),
    );
  }
  reviewSponsorLogo(
    organization: string,
    order: string,
    input: object,
  ): Observable<SponsorLogoReview> {
    return this.api.post<SponsorLogoReview, object>(
      `/organization/${encodeURIComponent(organization)}/sponsorship/orders/${encodeURIComponent(order)}/logo`,
      input,
    );
  }
  getSponsorCampaign(qrcodeId: string): Observable<Record<string, unknown>> {
    return this.api.get(
      `qrcode/${encodeURIComponent(qrcodeId)}/dashboard/info`,
    );
  }

  getPersonalNote(qrcodeId: string): Observable<{ message?: string }> {
    return this.api.get(
      `campaign/${encodeURIComponent(qrcodeId)}/sponsor/poster`,
    );
  }

  downloadSponsorCampaign(
    qrcodeId: string,
    kind: "poster" | "qrcode",
    message = "",
  ): Observable<unknown> {
    const accountId = this.individualAccountId();
    if (!accountId)
      return throwError(
        () =>
          new Error("Sign in to an individual account to track sponsorship."),
      );
    const type = `sponsored_campaign_${kind}`;
    return this.api.post(
      `individual/${encodeURIComponent(accountId)}/download/${type}/${encodeURIComponent(qrcodeId)}`,
      {
        account_id: accountId,
        download_type: type,
        download_type_id: qrcodeId,
        message: kind === "poster" ? message.trim() : "",
      },
    );
  }

  downloadTrackedSponsorCampaign(
    campaignId: string,
    kind: "poster" | "qrcode",
    message = "",
  ): Observable<unknown> {
    const accountId = this.individualAccountId();
    if (!accountId)
      return throwError(
        () => new Error("Sign in to an individual account to download."),
      );
    const download = () =>
      this.api.get(
        "individual/" +
          encodeURIComponent(accountId) +
          "/campaigns/sponsored/" +
          encodeURIComponent(campaignId) +
          "/download/sponsored_campaign_" +
          kind,
      );
    if (kind === "poster" && message.trim()) {
      return this.api
        .post(
          "campaign/" + encodeURIComponent(campaignId) + "/sponsor/poster",
          {
            account_id: accountId,
            qrcode_id: campaignId,
            message: message.trim(),
            sponsored: true,
            force_create: true,
          },
        )
        .pipe(
          map(assertApiSuccess),
          switchMap((response) =>
            downloadValue(response, "poster") ? of(response) : download(),
          ),
        );
    }
    return download();
  }

  sponsorNonprofit(organizationId: string): Observable<unknown> {
    const accountId = this.individualAccountId();
    if (!accountId)
      return throwError(
        () => new Error("Sign in to an individual account to sponsor."),
      );
    return this.api
      .post(`individual/${encodeURIComponent(accountId)}/sponsorship`, {
        organization_id: organizationId,
      })
      .pipe(map(assertApiSuccess));
  }

  private individualAccountId(): string {
    const session = this.sessions.session();
    return this.sessions.isAuthenticated() &&
      session &&
      ["individual", "user"].includes(session.accountType.toLowerCase())
      ? session.accountId.trim()
      : "";
  }

  /** Read every authorized record and cursor before sorting/paging the combined grid. */
  getChannelSponsorshipOrders(
    organizationId: string,
    modules: readonly { moduleId: string; name: string }[],
    channel: "event" | "raffle" | "auction",
  ): Observable<SponsorshipOrder[]> {
    const uniqueModules = [
      ...new Map(modules.map((module) => [module.moduleId, module])).values(),
    ];
    return from(uniqueModules).pipe(
      mergeMap(
        (module) =>
          defer(() => {
            const seenCursors = new Set<string>();
            return this.getSponsorshipOrders(
              organizationId,
              module.moduleId,
              channel,
            ).pipe(
              expand((page) => {
                if (!page.next_cursor) return EMPTY;
                if (seenCursors.has(page.next_cursor)) {
                  return throwError(
                    () => new Error("Repeated sponsorship order cursor."),
                  );
                }
                seenCursors.add(page.next_cursor);
                return this.getSponsorshipOrders(
                  organizationId,
                  module.moduleId,
                  channel,
                  page.next_cursor,
                );
              }),
              reduce(
                (orders, page) =>
                  orders.concat(
                    page.orders.map((order) => ({
                      ...order,
                      module_name: module.name,
                    })),
                  ),
                [] as SponsorshipOrder[],
              ),
            );
          }),
        3,
      ),
      toArray(),
      map((pages) => {
        const orders = [
          ...new Map(
            pages
              .flat()
              .map((order) => [order.event_id + ":" + order.order_id, order]),
          ).values(),
        ];
        return orders.sort((first, second) => {
          const firstDate = gridDateTimestamp(first.create_date);
          const secondDate = gridDateTimestamp(second.create_date);
          if (firstDate === null) return secondDate === null ? 0 : 1;
          if (secondDate === null) return -1;
          return (
            secondDate - firstDate ||
            first.order_id.localeCompare(second.order_id)
          );
        });
      }),
    );
  }

  getSponsorshipOrders(
    organizationId: string,
    eventId: string,
    eventType: "event" | "raffle" | "auction",
    cursor = "",
  ): Observable<SponsorshipOrderPage> {
    const query = new URLSearchParams({
      event_id: eventId,
      event_type: eventType,
    });
    if (cursor) query.set("cursor", cursor);
    return this.api.get(
      `/organization/${encodeURIComponent(organizationId)}/sponsorship/orders?${query}`,
    );
  }

  claimSponsorshipAdmissions(
    organizationId: string,
    orderId: string,
    request: SponsorshipClaimRequest,
  ): Observable<SponsorshipClaimResult> {
    return this.api.post(
      `/organization/${encodeURIComponent(organizationId)}/sponsorship/orders/${encodeURIComponent(orderId)}/claims`,
      request,
    );
  }
  getSponsorshipIcons(): Observable<unknown> {
    return this.api.get<unknown>("/utility/images/sponsorship-package");
  }
  getOrganizationSponsorshipPackages(
    organizationId: string,
  ): Observable<unknown> {
    return this.api.get<unknown>(
      `/organization/${organizationId}/sponsorship/packages`,
    );
  }
  getOrganizationSponsorshipPackage(
    organizationId: string,
    packageId: string,
  ): Observable<unknown> {
    return this.api.get<unknown>(
      `/organization/${organizationId}/sponsorship/packages/${packageId}`,
    );
  }
  saveOrganizationSponsorshipPackage(
    organizationId: string,
    request: SponsorshipPackageRequest,
  ): Observable<unknown> {
    return this.api.post<unknown, SponsorshipPackageRequest>(
      `/organization/${organizationId}/sponsorship/packages`,
      request,
    );
  }
  updateOrganizationSponsorshipPackage(
    organizationId: string,
    packageId: string,
    request: SponsorshipPackageRequest,
  ): Observable<unknown> {
    return this.api.put<unknown, SponsorshipPackageRequest>(
      `/organization/${organizationId}/sponsorship/packages/${packageId}`,
      request,
    );
  }
  deleteOrganizationSponsorshipPackage(
    organizationId: string,
    packageId: string,
  ): Observable<unknown> {
    return this.api.delete<unknown>(
      `/organization/${organizationId}/sponsorship/packages/${packageId}`,
    );
  }
}

export interface SponsorLogoReview {
  package_name: string;
  status: "missing" | "awaiting_review" | "approved" | "rejected";
  version?: string;
  pending_download_url?: string;
  approved_download_url?: string;
  manage_url?: string;
  pending_url?: string;
  approved_url?: string;
}
