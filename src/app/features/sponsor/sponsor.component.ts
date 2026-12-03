import { ChannelDownloadNoticeComponent } from '../../shared/downloads/channel-download-notice.component';
import { DownloadCardComponent } from '../../shared/downloads/download-card.component';
import { downloadValue } from '../../shared/downloads/download-response';
import { DownloadFallbackComponent } from '../../shared/downloads/download-fallback.component';
import { Component, DestroyRef, effect, inject, OnInit, signal } from '@angular/core';
import { ReadMoreComponent } from '../../shared/ui/read-more.component';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { EMPTY, finalize, Observable, of, Subject, switchMap, takeUntil } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import {
  AssetDownloadService,
  fetchAssetWithFallback,
} from '../../shared/downloads/asset-download.service';
import { SponsorshipService } from '../../shared/sponsorship/sponsorship.service';

@Component({
  selector: 'app-sponsor',
  imports: [ChannelDownloadNoticeComponent, 
    DownloadCardComponent,
    DownloadFallbackComponent,
    ReadMoreComponent,
    ButtonModule,
    TextBoxModule,
    DialogModule,
    ReactiveFormsModule,
    RouterLink,
  ],
  templateUrl: './sponsor.component.html',
  styleUrl: './sponsor.component.css',
})
export class SponsorComponent implements OnInit {
  readonly downloadFallbackUrl = signal('');

  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(SponsorshipService);
  private readonly downloads = inject(AssetDownloadService);
  private readonly destroyRef = inject(DestroyRef);
  readonly sessions = inject(AuthSessionService);
  private readonly cancelDownload = new Subject<void>();
  private readonly cancelCampaign = new Subject<void>();
  readonly campaign = signal<Record<string, unknown> | null>(null);
  readonly ownerName = signal('');
  readonly loading = signal(false);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly guestDialog = signal(false);
  readonly noteDialog = signal(false);
  readonly note = new FormGroup({ message: new FormControl('', { nonNullable: true }) });
  private qrcodeId = '';
  private pendingKind: 'poster' | 'qrcode' = 'poster';

  constructor() {
    effect(() => {
      this.sessions.session();
      this.downloadFallbackUrl.set('');
      this.cancelDownload.next();
      this.noteDialog.set(false);
      this.guestDialog.set(false);
      this.note.reset();
    });
  }

  ngOnInit(): void {
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.cancelDownload.next();
      this.cancelCampaign.next();
      this.qrcodeId = params.get('campaignId')?.trim() || '';
      this.campaign.set(null);
      this.ownerName.set('');
      this.error.set('');
      this.noteDialog.set(false);
      this.guestDialog.set(false);
      this.note.reset();
      if (!this.qrcodeId) return;
      this.loading.set(true);
      this.service
        .getSponsorCampaign(this.qrcodeId)
        .pipe(
          takeUntil(this.cancelCampaign),
          takeUntilDestroyed(this.destroyRef),
          finalize(() => this.loading.set(false)),
        )
        .subscribe({
          next: (response) => {
            const open = this.findCampaign(response['open_campaigns']);
            const individual = this.findCampaign(response['individual_campaigns']);
            this.campaign.set(individual || open);
            this.ownerName.set(
              String(
                individual ? response['owner_name'] || '' : response['organization'] || '',
              ).trim(),
            );
            if (!this.campaign()) this.error.set('No campaign details were returned. Reopen the campaign link or contact the organization for a current link.');
          },
          error: () => this.error.set('Unable to load this campaign. Please try again.'),
        });
    });
  }

  value(key: string): string {
    return String(this.campaign()?.[key] || '').trim();
  }

  requestDownload(kind: 'poster' | 'qrcode'): void {
    if (!this.campaign() || this.busy()) return;
    this.pendingKind = kind;
    this.error.set('');
    if (!this.sessions.isAuthenticated()) {
      this.guestDialog.set(true);
      return;
    }
    if (
      !['individual', 'user'].includes(this.sessions.session()?.accountType.toLowerCase() || '')
    ) {
      this.error.set('Sign in to an individual account to track sponsorship.');
      return;
    }
    if (kind === 'qrcode') {
      this.downloadPersonalized(kind);
      return;
    }
    this.busy.set(true);
    this.note.reset();
    this.service
      .getPersonalNote(this.qrcodeId)
      .pipe(
        takeUntil(this.cancelDownload),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: (response) => {
          this.note.controls.message.setValue(response?.message || '');
          this.noteDialog.set(true);
        },
        error: () => {
          this.error.set('Unable to load your previous personal note. You can enter a new note.');
          this.noteDialog.set(true);
        },
      });
  }

  continueDownload(): void {
    if (this.busy()) return;
    const kind = this.pendingKind;
    this.saveDownload(of(this.value(kind === 'poster' ? 'poster_url' : 'qrcode_url')), kind);
  }

  downloadPersonalized(kind: 'poster' | 'qrcode' = 'poster'): void {
    if (this.busy() || !this.campaign()) return;
    this.saveDownload(
      this.service.downloadSponsorCampaign(this.qrcodeId, kind, this.note.controls.message.value),
      kind,
    );
  }

  authenticate(kind: 'signin' | 'signup'): void {
    void this.router.navigate([kind === 'signin' ? '/auth/login' : '/signup'], {
      queryParams: { returnUrl: this.router.url },
    });
  }

  private saveDownload(request: Observable<unknown>, kind: 'poster' | 'qrcode'): void {
    this.downloadFallbackUrl.set('');
    this.busy.set(true);
    this.error.set('');
    const accountId = this.sessions.session()?.accountId;
    const qrcodeId = this.qrcodeId;
    request
      .pipe(
        switchMap((response) => {
          const assetUrl = downloadValue(response, kind);
          return fetchAssetWithFallback(this.downloads, assetUrl, {
            isCurrent: () =>
              accountId === this.sessions.session()?.accountId && qrcodeId === this.qrcodeId,
            onFallback: (url) => {
              this.downloadFallbackUrl.set(url);
              this.error.set('If the file opens in your browser, save it from there.');
              this.guestDialog.set(false);
              this.noteDialog.set(false);
            },
          });
        }),
        takeUntil(this.cancelDownload),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: (blob) => {
          if (accountId !== this.sessions.session()?.accountId || qrcodeId !== this.qrcodeId)
            return;
          try {
            this.downloads.save(blob, kind);
          } catch {
            this.error.set(
              'Unable to save this file. Please retry. Your personal note has been kept.',
            );
            return;
          }
          this.guestDialog.set(false);
          this.noteDialog.set(false);
          this.note.reset();
        },
        error: () =>
          this.error.set('Unable to download. Please try again. Your personal note has been kept.'),
      });
  }

  private findCampaign(value: unknown): Record<string, unknown> | null {
    return Array.isArray(value)
      ? value.find((row) => String(row?.qrcode_id || '').trim() === this.qrcodeId) || null
      : null;
  }
}
