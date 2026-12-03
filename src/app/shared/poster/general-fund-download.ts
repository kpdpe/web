import { createGeneralFundPoster } from './general-fund-poster';
import { DEFAULT_POSTER_SETTINGS } from './poster-model';
import { PosterRenderer } from './poster-renderer';

/** Generate a download when no saved poster exists; missing mission text is omitted. */
export async function renderGeneralFundDownload(
  id: string, organizationId: string,
  record: Record<string, unknown>, profile: Record<string, unknown>,
): Promise<Blob> {
  const document = createGeneralFundPoster(id, organizationId, record, profile);
  if (!document.published) throw new Error('A saved General Fund donation URL is required to download.');
  document.generalFund!.missionOptional = true;
  const settings = { ...DEFAULT_POSTER_SETTINGS, showOrganizationLogo: true, showWebsite: true };
  const renderer = new PosterRenderer();
  try {
    const result = await renderer.render(document, settings);
    return await renderer.export(result.canvas, settings);
  } finally {
    renderer.clear();
  }
}
