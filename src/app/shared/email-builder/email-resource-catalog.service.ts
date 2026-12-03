import { Injectable, inject } from "@angular/core";
import { Observable, map, of, throwError, forkJoin, catchError, switchMap } from "rxjs";
import { HomePageConfigurationService } from "../../features/home-page-configuration/home-page-configuration.service";
import { StoreService } from "../../features/store/store.service";
import { CampaignService } from "../../features/campaign/campaign.service";
import { EventService } from "../../features/event/event.service";
import { RaffleService } from "../../features/raffle/raffle.service";
import { AuctionService } from "../../features/auction/auction.service";
import { ClassService } from "../../features/class/class.service";
import {
  arrayFromApi,
  objectFromApi,
  crmId,
} from "../../features/crm/crm.service";
import { EmailResourceOption, safeEmailUrl } from "./email-document";

/** No shared tenant cache: each wrapper owns the lifetime of its authorized options. */
@Injectable({ providedIn: "root" })
export class EmailResourceCatalogService {
  private readonly stores = inject(StoreService);
  private readonly campaigns = inject(CampaignService);
  private readonly events = inject(EventService);
  private readonly raffles = inject(RaffleService);
  private readonly auctions = inject(AuctionService);
  private readonly classes = inject(ClassService);
  private readonly dashboard = inject(HomePageConfigurationService);
  goalSuggestions(organizationId: string): Observable<Record<string, string>> {
    if (!organizationId) return of({});
    return forkJoin({
      events: this.events
        .getOrganizationEvents(organizationId)
        .pipe(catchError(() => of([]))),
      campaigns: this.campaigns
        .getCampaigns(organizationId)
        .pipe(catchError(() => of([]))),
    }).pipe(
      map(({ events, campaigns }) => {
        const suggestions: Record<string, string> = {};
        const upcoming = arrayFromApi<Record<string, unknown>>(
          events,
          "events",
        ).some(
          (event) =>
            event["open"] === true &&
            typeof event["event_datetime"] === "string" &&
            /(?:Z|[+-]\d{2}:\d{2})$/.test(event["event_datetime"]) &&
            Date.parse(event["event_datetime"]) > Date.now(),
        );
        if (upcoming) suggestions["event"] = "You have an upcoming open event";
        if (campaigns.some((campaign) => campaign.status_state === "active"))
          suggestions["donate"] = "You have an active campaign";
        return suggestions;
      }),
    );
  }
  organizationFacts(
    organizationId: string,
  ): Observable<{ label: string; value: string }[]> {
    if (!organizationId)
      return throwError(() => new Error("Select an organization."));
    return this.campaigns.getOrganizationEditorProfile(organizationId).pipe(
      map((response) => {
        const profile = objectFromApi<Record<string, unknown>>(
          response,
          "organization",
          "profile",
        );
        const plain = (value: unknown) =>
          typeof value === "string"
            ? value
                .replace(/<[^>]*>/g, " ")
                .trim()
                .slice(0, 3000)
            : "";
        return [
          {
            label: "Organization",
            value: plain(profile["display_name"] || profile["name"]),
          },
          {
            label: "Mission",
            value: plain(profile["description"] || profile["tagline"]),
          },
        ].filter((fact) => !!fact.value);
      }),
    );
  }
  resourceFacts(
    organizationId: string,
    kind: string,
    id: string,
  ): Observable<{ label: string; value: string }[]> {
    if (!organizationId || !id) return of([]);
    const request =
      kind === "event"
        ? this.events.getOrganizationEventDetails(organizationId, id)
        : kind === "campaign"
          ? this.campaigns.getCampaign(id)
          : null;
    if (!request) return of([]);
    return request.pipe(
      map((response) => {
        const record = objectFromApi<Record<string, unknown>>(
          response,
          "event",
          "ticketEvent",
          "campaign",
        );
        // The selection comes from the active organization's catalog; reject explicit owner conflicts too.
        const owner = record["organization_id"] || record["account_id"];
        if (owner && owner !== organizationId)
          throw new Error("This record belongs to another organization.");
        const fields =
          kind === "event"
            ? [
                ["description", "Description"],
                ["event_datetime_str", "Event date and time"],
                ["location_name", "Location"],
              ]
            : [
                ["description", "Description"],
                ["goal_amount", "Fundraising goal"],
                ["amount_raised", "Current progress"],
              ];
        const facts = fields
          .flatMap(([key, label]) => {
            const value = record[key];
            return typeof value === "string" ||
              (typeof value === "number" && Number.isFinite(value))
              ? [
                  {
                    label,
                    value: String(value)
                      .replace(/<[^>]*>/g, " ")
                      .trim()
                      .slice(0, 3000),
                  },
                ]
              : [];
          })
          .filter((fact) => !!fact.value);
        const url =
          record["campaign_url"] || record["url"] || record["qrcode_url"];
        if (typeof url === "string" && safeEmailUrl(url))
          facts.push({
            label: kind === "event" ? "Registration URL" : "Campaign URL",
            value: url,
          });
        return facts;
      }),
    );
  }
  load(
    organizationId: string,
    kind: string,
  ): Observable<EmailResourceOption[]> {
    if (!organizationId)
      return throwError(() => new Error("Select an organization."));
    if (kind === "general-fund") {
      return this.dashboard.getDashboardInfo(organizationId).pipe(
        switchMap(info => {
          const id = info.general_fund_qrcode_id || info.open_campaigns
            ?.find(row => row.campaign?.trim().toLowerCase() === "general fund")?.qrcode_id;
          if (!id) return of([]);
          return this.campaigns.getQRCodeURL(id).pipe(map(url => {
            if (!safeEmailUrl(url)) throw new Error("General Fund donation URL is unavailable.");
            return [{ id, name: "General Fund", kind, url }];
          }));
        }),
      );
    }
    const request =
      kind === "campaign"
        ? this.campaigns.getCampaigns(organizationId)
        : kind === "event"
          ? this.events.getOrganizationEvents(organizationId)
          : kind === "raffle"
            ? this.raffles.getOrganizationRaffles(organizationId)
            : kind === "auction"
              ? this.auctions.getOrganizationAuctions(organizationId)
              : kind === "class"
                ? this.classes.getOrganizationClasses(organizationId)
                : kind === "store"
                  ? this.stores.getOrganizationStores(organizationId)
                  : null;
    if (!request)
      return throwError(() => new Error("Unsupported email resource."));
    return request.pipe(
      map((response) =>
        arrayFromApi<Record<string, unknown>>(
          response,
          "campaigns",
          "events",
          "raffles",
          "auctions",
          "classes",
          "stores",
          "store_fronts",
          "storefronts",
        )
          .map((row) => ({
            id: crmId(
              row,
              ...(kind === "event" || kind === "raffle" || kind === "auction" ? ["event_id"] : []),
              "store_front_id",
              "store_id",
              "class_id",
              "campaign_id",
              "event_id",
              "qrcode_id",
              "id",
            ),
            name: String(
              row["name"] ?? row["campaign_name"] ?? row["title"] ?? "",
            ),
            kind,
            imageUrl: emailResourceImage(row),
          }))
          .filter((row) => Boolean(row.id && row.name)),
      ),
    );
  }
}

/** Reuse only hosted image URLs returned by the existing organization resource APIs. */
export function emailResourceImage(
  row: Record<string, unknown>,
): string | undefined {
  for (const key of [
    "image_url",
    "campaign_image_url",
    "event_image_url",
    "class_image_url",
    "logo_image_url",
  ]) {
    const value = row[key];
    if (typeof value === "string" && safeEmailUrl(value)) return value;
  }
  return undefined;
}
