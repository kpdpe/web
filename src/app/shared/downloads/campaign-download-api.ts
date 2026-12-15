import { Observable, map, of, switchMap } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { arrayFromApi, assertApiSuccess, objectFromApi } from '../../core/api/api-response';
import { downloadValue } from './download-response';

interface CampaignDownloadAssets {
  readonly qrcode_id?: string;
  readonly campaign_id?: string;
  readonly id?: string;
  readonly poster_url?: string;
  readonly qrcode_url?: string;
  readonly url?: string;
}

/** Resolve saved campaign assets for both General Fund and Campaign Management. */
export function getCampaignDownload(
  api: ApiClientService,
  organizationId: string,
  type: string,
  typeId: string,
  source: 'campaigns' | 'organization-dashboard' = 'campaigns',
): Observable<unknown> {
  const legacyDownload = () =>
    api
      .get<unknown>(`/organization/${organizationId}/download/${type}/${typeId}`)
      .pipe(map(assertApiSuccess));

  if (type !== 'campaign_poster' && type !== 'campaign_qrcode') {
    return legacyDownload();
  }

  // General Fund is an Offering, absent from the Campaign table. The dashboard
  // includes its saved assets; ordinary campaigns use the complete campaign list.
  const assetPath =
    source === 'organization-dashboard'
      ? `/organization/${organizationId}/dashboard/info`
      : `/${organizationId}/campaigns`;
  return api
    .get<unknown>(assetPath)
    .pipe(map(assertApiSuccess))
    .pipe(
      switchMap((response) => {
        const dashboard = objectFromApi<{
          selected_campaign: CampaignDownloadAssets;
          open_campaigns: readonly CampaignDownloadAssets[];
        }>(response);
        const assets =
          source === 'organization-dashboard'
            ? [dashboard.selected_campaign, ...(dashboard.open_campaigns ?? [])].filter(
                (asset): asset is CampaignDownloadAssets => !!asset,
              )
            : arrayFromApi<CampaignDownloadAssets>(response, 'campaigns');
        const campaign = assets.find(
          (item) => [item.qrcode_id, item.campaign_id, item.id].find((id) => id?.trim()) === typeId,
        );
        if (!campaign) {
          throw new Error('This campaign is no longer available in the selected account.');
        }
        // CampaignQRCode.url is the QR image URL in the campaign-list contract.
        const savedUrl =
          type === 'campaign_poster' ? campaign.poster_url : campaign.qrcode_url || campaign.url;
        if (savedUrl?.trim()) return of(savedUrl.trim());

        // A missing dashboard URL is not proof that generation is pending.
        // The download endpoint recovers or generates the saved Offering poster.
        return legacyDownload().pipe(
          map((download) => {
            if (!downloadValue(download, type === 'campaign_poster' ? 'poster' : 'qrcode').trim()) {
              throw new Error(
                'This campaign does not have a generated download file. Contact support if the file remains unavailable.',
              );
            }
            return download;
          }),
        );
      }),
    );
}
