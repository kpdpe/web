import { map, of, switchMap } from 'rxjs';
import { arrayFromApi, assertApiSuccess, objectFromApi } from '../../core/api/api-response';
import { downloadValue } from './download-response';
/** Resolve saved campaign assets for both General Fund and Campaign Management. */
export function getCampaignDownload(api, organizationId, type, typeId, source = 'campaigns') {
    const legacyDownload = () => api
        .get(`/organization/${organizationId}/download/${type}/${typeId}`)
        .pipe(map(assertApiSuccess));
    if (type !== 'campaign_poster' && type !== 'campaign_qrcode') {
        return legacyDownload();
    }
    // General Fund is an Offering, absent from the Campaign table. The dashboard
    // includes its saved assets; ordinary campaigns use the complete campaign list.
    const assetPath = source === 'organization-dashboard'
        ? `/organization/${organizationId}/dashboard/info`
        : `/${organizationId}/campaigns`;
    return api
        .get(assetPath)
        .pipe(map(assertApiSuccess))
        .pipe(switchMap((response) => {
        const dashboard = objectFromApi(response);
        const assets = source === 'organization-dashboard'
            ? [dashboard.selected_campaign, ...(dashboard.open_campaigns ?? [])].filter((asset) => !!asset)
            : arrayFromApi(response, 'campaigns');
        const campaign = assets.find((item) => [item.qrcode_id, item.campaign_id, item.id].find((id) => id?.trim()) === typeId);
        if (!campaign) {
            throw new Error('This campaign is no longer available in the selected account.');
        }
        // CampaignQRCode.url is the QR image URL in the campaign-list contract.
        const savedUrl = type === 'campaign_poster' ? campaign.poster_url : campaign.qrcode_url || campaign.url;
        if (savedUrl?.trim())
            return of(savedUrl.trim());
        return legacyDownload().pipe(map((download) => {
            if (!downloadValue(download, type === 'campaign_poster' ? 'poster' : 'qrcode').trim()) {
                throw new Error('This campaign does not have a generated download file. Contact support if the file remains unavailable.');
            }
            return download;
        }));
    }));
}
