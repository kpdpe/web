import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  catchError,
  combineLatest,
  finalize,
  of,
  startWith,
  Subject,
  switchMap,
  takeUntil,
} from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { appEnvironment } from '../../core/config/app-environment';
import { IndividualService } from './individual.service';

interface InvitationTeam {
  team_id: string;
  campaign_id: string;
  account_id: string;
  name?: string;
  campaign_name?: string;
  captain_name?: string;
  captain_email?: string;
}
interface InvitationInfo {
  team: InvitationTeam;
  organization_logo?: string;
  organization_display_name?: string;
}

@Component({
  selector: 'app-individual-team-invite',
  imports: [
    ButtonModule,
    IndividualFeatureShellComponent,
    ReactiveFormsModule,
    TextBoxModule,
    NumericTextBoxModule,
    DialogModule,
    FilePickerComponent,
    RouterLink,
  ],
  templateUrl: './individual-team-invite.component.html',
  styleUrl: './individual-team-invite.component.css',
})
export class IndividualTeamInviteComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly individual = inject(IndividualService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cancelAction = new Subject<void>();
  private readonly reload = new Subject<void>();
  private imageVersion = 0;
  private image?: HTMLImageElement;
  readonly form = new FormBuilder().nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    message: ['', [Validators.required, Validators.pattern(/\S/)]],
    profile_image: [''],
  });
  readonly loading = signal(false);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly teamInfo = signal<InvitationInfo | null>(null);
  readonly joinedUrl = signal('');
  readonly preview = signal('');
  readonly cropPreview = signal('');
  readonly cropping = signal(false);
  readonly imageLoading = signal(false);
  cropX = 50;
  cropY = 50;
  cropZoom = 1;
  campaignId = '';
  teamId = '';

  ngOnInit(): void {
    this.destroyRef.onDestroy(() => this.imageVersion++);
    combineLatest([this.route.queryParamMap, this.reload.pipe(startWith(undefined))])
      .pipe(
        switchMap(([params]) => {
          this.cancelAction.next();
          this.removeImage();
          this.form.reset({ email: params.get('email')?.trim() ?? '' });
          this.campaignId = params.get('campaignid')?.trim() ?? '';
          this.teamId = params.get('teamid')?.trim() ?? '';
          this.teamInfo.set(null);
          this.joinedUrl.set('');
          this.error.set('');
          if (!this.campaignId || !this.teamId || this.form.controls.email.invalid) {
            this.error.set('This invitation is missing a valid email, campaign, or team ID.');
            return of(null);
          }
          this.loading.set(true);
          return this.individual.getCampaignTeamDashboardInfo(this.campaignId, this.teamId).pipe(
            catchError(() => {
              this.error.set(
                'Unable to load this invitation. Please reopen the invitation link to retry.',
              );
              return of(null);
            }),
            finalize(() => this.loading.set(false)),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((info) => {
        const team = info?.['team'] as Record<string, unknown> | undefined;
        if (
          !team ||
          team['team_id'] !== this.teamId ||
          team['campaign_id'] !== this.campaignId ||
          typeof team['account_id'] !== 'string' ||
          !team['account_id'].trim()
        ) {
          if (!this.error()) this.error.set('This invitation has no valid team information.');
          return;
        }
        this.teamInfo.set(info as unknown as InvitationInfo);
      });
  }

  retry(): void {
    this.reload.next();
  }

  accept(): void {
    this.form.markAllAsTouched();
    if (
      this.form.invalid ||
      !this.teamInfo() ||
      this.busy() ||
      this.loading() ||
      this.cropping() ||
      this.imageLoading() ||
      this.joinedUrl()
    )
      return;
    const values = this.form.getRawValue();
    this.busy.set(true);
    this.error.set('');
    this.individual
      .addCampaignTeamMember(this.campaignId, this.teamId, {
        email: values.email.trim(),
        name: values.name.trim(),
        message: values.message.trim(),
        profile_image: values.profile_image,
      })
      .pipe(
        takeUntil(this.cancelAction),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (
            typeof response?.['team_member_id'] !== 'string' ||
            !response['team_member_id'].trim()
          ) {
            this.error.set('The server did not confirm membership. Please retry.');
            return;
          }
          const team = this.teamInfo()!['team'];
          const url = new URL('/team', appEnvironment.campaignSiteUrl);
          url.search = new URLSearchParams({
            teamid: team.team_id,
            qrcode_id: team.campaign_id,
            organizationid: team.account_id,
            memberid: String(response['team_member_id']),
          }).toString();
          this.joinedUrl.set(url.href);
          this.navigateToTeam(url.href);
        },
        error: () =>
          this.error.set(
            'Unable to accept the invitation. Your entries are retained; please retry.',
          ),
      });
  }

  navigateToTeam(url: string): void {
    window.location.assign(url);
  }

  selectImage(file: File): void {
    if (this.busy() || this.joinedUrl()) return;
    this.cancelCrop();
    const version = ++this.imageVersion;
    if (!/\.(jpe?g|bmp|gif|png)$/i.test(file.name)) {
      this.error.set('Select a JPG, BMP, GIF, or PNG image.');
      return;
    }
    this.imageLoading.set(true);
    const reader = new FileReader();
    const fail = () => {
      if (version !== this.imageVersion) return;
      this.imageLoading.set(false);
      this.error.set('Unable to read this image. Please select another image.');
    };
    reader.onerror = fail;
    reader.onload = () => {
      if (version !== this.imageVersion) return;
      const image = new Image();
      image.onerror = fail;
      image.onload = () => {
        if (version !== this.imageVersion) return;
        this.imageLoading.set(false);
        if (Math.min(image.naturalWidth, image.naturalHeight) < 200) {
          this.error.set('Select an image at least 200 × 200 pixels.');
          return;
        }
        this.image = image;
        this.cropX = this.cropY = 50;
        this.cropZoom = 1;
        this.error.set('');
        this.cropping.set(true);
        this.updateCrop();
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  }

  updateCrop(): void {
    if (!this.image) return;
    const size =
      Math.min(this.image.naturalWidth, this.image.naturalHeight) / Math.max(1, this.cropZoom || 1);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 200;
    const context = canvas.getContext('2d');
    if (!context) return;
    context.fillStyle = '#fff';
    context.fillRect(0, 0, 200, 200);
    context.beginPath();
    context.arc(100, 100, 100, 0, Math.PI * 2);
    context.clip();
    context.drawImage(
      this.image,
      ((this.image.naturalWidth - size) * Math.min(100, Math.max(0, this.cropX || 0))) / 100,
      ((this.image.naturalHeight - size) * Math.min(100, Math.max(0, this.cropY || 0))) / 100,
      size,
      size,
      0,
      0,
      200,
      200,
    );
    this.cropPreview.set(canvas.toDataURL('image/jpeg'));
  }

  confirmCrop(): void {
    if (!this.cropPreview()) return;
    this.preview.set(this.cropPreview());
    this.form.controls.profile_image.setValue(this.cropPreview().split(',')[1]);
    this.cancelCrop();
  }

  cancelCrop(): void {
    this.imageVersion++;
    this.imageLoading.set(false);
    this.cropping.set(false);
    this.cropPreview.set('');
    this.image = undefined;
  }

  removeImage(): void {
    this.cancelCrop();
    this.preview.set('');
    this.form.controls.profile_image.setValue('');
  }
}
