import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { SponsorDownloadsComponent } from '../../shared/downloads/sponsor-downloads.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridModule,
  GridComponent,
  PageService,
  SortService,
  SearchService,
  ToolbarService,
} from '@syncfusion/ej2-angular-grids';
import { TextBoxModule, UploaderModule, SelectedEventArgs } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualGridRow, IndividualService } from './individual.service';
import { SponsorTeamFundraisingComponent } from './sponsor-team-fundraising.component';

@Component({
  selector: 'app-sponsorship-tracking',
  imports: [NonprofitDatePipe,
    TabModule,
    SponsorDownloadsComponent,
    RouterLink,
    SponsorTeamFundraisingComponent,
    ButtonModule,
    GridModule,
    TextBoxModule,
    UploaderModule,
    ReactiveFormsModule,
    DialogModule,
  ],
  providers: [ScreenZones, PageService, SortService, SearchService, ToolbarService],
  templateUrl: './sponsorship-tracking.component.html',
  styleUrl: './sponsorship-tracking.component.css',
})
export class SponsorshipTrackingComponent implements OnInit {
  @ViewChild('platformDateGrid1') grid?: GridComponent;
  searchSponsors(value: string | undefined): void {
    this.grid?.search(value ?? '');
  }
  readonly compareGridDates = compareGridDates;
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  readonly rows = signal<IndividualGridRow[]>([]);
  readonly selected = signal<IndividualGridRow | null>(null);
  readonly teamSponsor = signal<IndividualGridRow | null>(null);

  teamCampaignId(row: IndividualGridRow): string {
    return String(
      row['campaign_id'] || row['campaignId'] || row['qrcode_id'] || row['id'] || '',
    ).trim();
  }
  readonly pendingDelete = signal<IndividualGridRow | null>(null);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly message = signal('');
  private image: string | null = null;
  private deleteImage = false;
  private readonly defaultTagline = 'support my nonprofit';
  private readonly defaultMotivation =
    'Asking friends to support a nonprofit is also a powerful act of advocacy. A personal endorsement carries trust and credibility that no advertisement ever could. When people see someone they know and respect standing behind a cause, they are more likely to learn about it, believe in it, and take action themselves. I believe this nonprofit is doing good work. Help Me support them.';
  readonly form = inject(FormBuilder).nonNullable.group({
    tagline: [''],
    reason: ['', [Validators.required, Validators.pattern(/\S/)]],
    campaign_image_url: ['', Validators.required],
    campaign_video_url: [''],
  });
  ngOnInit(): void {
    this.load();
  }
  sponsorId(row: IndividualGridRow): string {
    return String(row['sponsored_campaign_id'] || row['campaign_id'] || '').trim();
  }
  sponsorUrl(row: IndividualGridRow): string {
    const value = String(row['learnmore_url'] || '').trim();
    if (!value) return '';
    try {
      const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value}`);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  }
  load(): void {
    const session = this.sessions.session();
    if (!session) return;
    this.busy.set(true);
    this.individual.loadSponsorships(session).subscribe({
      next: (rows) => {
        this.rows.set(
          rows.map((row) => ({
            ...row,
            create_date: row['create_date'] ? new Date(String(row['create_date'])) : null,
          })),
        );
        this.busy.set(false);
      },
      error: () => {
        this.error.set('Unable to load sponsorships. Please try again.');
        this.busy.set(false);
      },
    });
  }
  edit(row: IndividualGridRow): void {
    const session = this.sessions.session();
    if (!session || !this.sponsorId(row) || this.busy()) return;
    this.error.set('');
    this.message.set('');
    this.busy.set(true);
    this.individual.getSponsorship(session, this.sponsorId(row)).subscribe({
      next: (detail) => {
        this.image = null;
        this.deleteImage = false;
        this.selected.set({
          ...row,
          ...detail,
          sponsored_campaign_id: this.sponsorId(row),
        });
        this.form.reset({
          tagline: String(detail['tagline'] || this.defaultTagline),
          reason: String(detail['reason'] || this.defaultMotivation),
          campaign_image_url: String(detail['campaign_image_url'] || ''),
          campaign_video_url: String(detail['campaign_video_url'] || ''),
        });
        this.busy.set(false);
      },
      error: () => {
        this.error.set('Unable to load sponsorship details. Please try again.');
        this.busy.set(false);
      },
    });
  }
  save(): void {
    const session = this.sessions.session(),
      row = this.selected();
    if (!session || !row || this.busy() || this.form.invalid) return;
    this.busy.set(true);
    this.error.set('');
    this.individual
      .saveSponsorship(session, this.sponsorId(row), {
        campaign_id: row['campaign_id'],
        campaign_name: row['campaign_name'],
        ...this.form.getRawValue(),
        tagline: this.form.controls.tagline.value.trim() || this.defaultTagline,
        reason: this.form.controls.reason.value.trim(),
        delete_campaign_image: this.deleteImage,
        ...(this.image ? { campaign_image: this.image, campaign_image_url: '' } : {}),
      })
      .subscribe({
        next: () => {
          this.selected.set(null);
          this.message.set('Sponsorship updated successfully.');
          this.load();
        },
        error: () => {
          this.error.set('Unable to save sponsorship. Your edits have been kept.');
          this.busy.set(false);
        },
      });
  }
  selectImage(event: SelectedEventArgs): void {
    const file = event.filesData?.[0];
    if (!file || file.statusCode === '0' || !(file.rawFile instanceof Blob)) return;
    const reader = new FileReader();
    this.busy.set(true);
    reader.onload = () => {
      const data = String(reader.result || '');
      this.image = data.split(',')[1] || null;
      this.deleteImage = false;
      this.form.controls.campaign_image_url.setValue(data);
      this.busy.set(false);
    };
    reader.onerror = () => {
      this.error.set('Unable to read the image. Please try again.');
      this.busy.set(false);
    };
    reader.readAsDataURL(file.rawFile);
  }
  removeImage(): void {
    this.image = null;
    this.deleteImage = true;
    this.form.controls.campaign_image_url.setValue('');
  }
  confirmDelete(): void {
    const session = this.sessions.session(),
      row = this.pendingDelete();
    if (!session || !row || this.busy() || !this.sponsorId(row)) return;
    this.busy.set(true);
    this.error.set('');
    this.individual
      .deleteSponsorship(session, String(row['campaign_id'] || this.sponsorId(row)))
      .subscribe({
        next: () => {
          this.pendingDelete.set(null);
          this.message.set('Sponsorship deleted successfully.');
          this.load();
        },
        error: () => {
          this.error.set('Unable to delete sponsorship. Please try again.');
          this.busy.set(false);
        },
      });
  }
}
