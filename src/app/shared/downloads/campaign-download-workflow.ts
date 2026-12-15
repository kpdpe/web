import { DestroyRef, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, Observable, Subject, finalize, of, switchMap, takeUntil } from 'rxjs';
import { AuthSession } from '../../core/auth/auth-session.service';
import { AssetDownloadService, fetchAssetWithFallback } from './asset-download.service';
import { downloadValue } from './download-response';
import { DownloadSnippet } from './code-snippet-dialog.component';

export interface CampaignDownloadWorkflow {
  readonly organizationId: () => string;
  readonly campaignId: () => string;
  readonly session: () => AuthSession | null;
  readonly service: {
    getOrganizationDownload(
      organizationId: string,
      type: string,
      campaignId: string,
    ): Observable<unknown>;
  };
  readonly assetDownloads: AssetDownloadService;
  readonly cancelDownloads: Subject<void>;
  readonly downloadDestroyRef: DestroyRef;
  readonly downloadFallbackUrl: WritableSignal<string>;
  readonly downloadingAsset: WritableSignal<boolean>;
  readonly downloadSnippet: WritableSignal<DownloadSnippet | null>;
  readonly started: (session: AuthSession | null, campaignId: string) => void;
  readonly clearCode: () => void;
  readonly setCode: (code: string, kind: string) => void;
  readonly setStatus: (type: 'success' | 'info' | 'error', message: string) => void;
}

export function downloadCampaignAsset(
  context: CampaignDownloadWorkflow,
  eventType: string,
  resultType: 'poster' | 'qrcode' | 'donate_button' | 'iframe',
): void {
  const organizationId = context.organizationId();
  const campaignId = context.campaignId();
  const session = context.session();
  const currentContext = () => session === context.session() && campaignId === context.campaignId();
  if (!organizationId || !campaignId) {
    context.setStatus('error', 'No selected campaign is available for downloads.');
    return;
  }
  context.cancelDownloads.next();
  context.downloadFallbackUrl.set('');
  context.downloadingAsset.set(true);
  context.started(session, campaignId);
  context.clearCode();
  context.setStatus('info', 'Preparing download...');
  context.service
    .getOrganizationDownload(organizationId, eventType.toLowerCase(), campaignId)
    .pipe(
      switchMap((response) => {
        if (!currentContext()) return EMPTY;
        if (resultType === 'poster' && response instanceof Blob) return of(response);
        const value = downloadValue(
          response,
          resultType === 'poster' || resultType === 'qrcode' ? resultType : 'html',
        );
        if (!value.trim())
          throw new Error('The server did not return this download. Please retry.');
        if (resultType === 'poster' || resultType === 'qrcode') {
          return fetchAssetWithFallback(context.assetDownloads, value, {
            isCurrent: currentContext,
            onFallback: (url) => {
              context.downloadFallbackUrl.set(url);
              context.setStatus('info', 'If the file opens in your browser, save it from there.');
            },
          });
        }
        context.setCode(value, resultType);
        context.downloadSnippet.set({ code: value, filename: eventType });
        context.setStatus('success', 'Code snippet ready to copy or download.');
        return EMPTY;
      }),
      takeUntil(context.cancelDownloads),
      takeUntilDestroyed(context.downloadDestroyRef),
      finalize(() => context.downloadingAsset.set(false)),
    )
    .subscribe({
      next: (blob) => {
        if (!currentContext() || (resultType !== 'poster' && resultType !== 'qrcode')) return;
        try {
          context.assetDownloads.save(blob, resultType);
          context.setStatus('success', 'Download started.');
        } catch {
          context.setStatus('error', 'Unable to save this file. Please retry.');
        }
      },
      error: (error: unknown) => {
        if (currentContext()) {
          context.setStatus(
            'error',
            error instanceof Error ? error.message : 'Unable to download this asset.',
          );
        }
      },
    });
}

/** Clipboard lifecycle shared by all Campaign and Home code-snippet actions. */
