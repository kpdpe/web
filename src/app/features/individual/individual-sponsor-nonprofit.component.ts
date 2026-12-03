import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { ReadMoreComponent } from '../../shared/ui/read-more.component';

import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';

import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SearchService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { SponsorshipService } from '../../shared/sponsorship/sponsorship.service';
import { IndividualOrganizationRow, IndividualService } from './individual.service';
import { activeSession, stringValue } from './individual-page-support';

@Component({
  selector: 'app-individual-sponsor-nonprofit',
  imports: [
    ReadMoreComponent,
    ButtonModule,
    DropDownListModule,
    GridModule,
    IndividualFeatureShellComponent,
    ReactiveFormsModule,
    TextBoxModule,
  ],
  providers: [PageService, SearchService, SortService],
  templateUrl: './individual-sponsor-nonprofit.component.html',
  styleUrl: './individual-sponsor-nonprofit.component.css',
})
export class IndividualSponsorNonprofitComponent {
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  private readonly sponsorship = inject(SponsorshipService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private selectionVersion = 0;
  readonly countries = ['United States'];
  // Source assets/states.json, sorted as SponsorNonproitComponent does.
  readonly states = [
    'AE',
    'AK',
    'AL',
    'AP',
    'AR',
    'AS',
    'AZ',
    'CA',
    'CO',
    'CT',
    'DC',
    'DE',
    'FL',
    'FM',
    'GA',
    'GU',
    'HI',
    'IA',
    'ID',
    'IL',
    'IN',
    'KS',
    'KY',
    'LA',
    'MA',
    'MD',
    'ME',
    'MI',
    'MN',
    'MO',
    'MP',
    'MS',
    'MT',
    'NC',
    'ND',
    'NE',
    'NH',
    'NJ',
    'NM',
    'NV',
    'NY',
    'OH',
    'OK',
    'OR',
    'PA',
    'PR',
    'PW',
    'RI',
    'SC',
    'SD',
    'TN',
    'TX',
    'UT',
    'VA',
    'VI',
    'VT',
    'WA',
    'WI',
    'WV',
    'WY',
  ];
  readonly organizationRows = signal<readonly IndividualOrganizationRow[]>([]);
  readonly campaigns = signal<readonly Record<string, unknown>[]>([]);
  readonly busy = signal(false);
  readonly loadingCampaigns = signal(false);
  readonly searched = signal(false);
  readonly selectedOrganization = signal(false);
  readonly error = signal('');
  readonly form = new FormBuilder().group({
    country: ['United States', Validators.required],
    state: ['CA', Validators.required],
    keyword: ['', Validators.pattern(/\S/)],
  });
  protected readonly stringValue = stringValue;

  searchOrganizations(): void {
    if (this.busy()) return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set('Select a country and state, and enter a keyword or leave it empty.');
      return;
    }
    this.orgRowDeselected();
    this.error.set('');
    this.organizationRows.set([]);
    this.searched.set(false);
    this.busy.set(true);
    const values = this.form.getRawValue();
    this.individual
      .searchOrganizations(values.country ?? '', values.state ?? '', values.keyword ?? '')
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: (rows) => {
          this.organizationRows.set(rows);
          this.searched.set(true);
        },
        error: () => this.error.set('Unable to search nonprofits. Please try again.'),
      });
  }

  async orgRowSelected(args: { data?: IndividualOrganizationRow }): Promise<void> {
    const row = args.data;
    if (!row) return;
    const version = ++this.selectionVersion;
    this.campaigns.set([]);
    this.selectedOrganization.set(true);
    this.error.set('');
    this.loadingCampaigns.set(true);
    try {
      // Existing Find & Give contract also implements Web's EIN import and bounded reload.
      const campaigns = await this.individual.getDonationCampaigns(row);
      if (version === this.selectionVersion && !this.destroyRef.destroyed)
        this.campaigns.set(campaigns);
    } catch {
      if (version === this.selectionVersion && !this.destroyRef.destroyed) {
        this.error.set('Unable to load nonprofit campaigns. Please try again.');
      }
    } finally {
      if (version === this.selectionVersion && !this.destroyRef.destroyed)
        this.loadingCampaigns.set(false);
    }
  }

  orgRowDeselected(): void {
    this.selectionVersion++;
    this.campaigns.set([]);
    this.selectedOrganization.set(false);
    this.loadingCampaigns.set(false);
  }

  sponsor(campaign: Record<string, unknown>): void {
    const session = activeSession(this.sessions);
    const organizationId = stringValue(campaign['owner_id'] ?? campaign['organization_id']);
    const qrcodeId = stringValue(campaign['qrcode_id']);
    if (this.busy()) return;
    if (!session || !['individual', 'user'].includes(session.accountType.toLowerCase())) {
      this.error.set('Please sign in to an individual account to sponsor a nonprofit.');
      return;
    }
    if (!organizationId || !qrcodeId) {
      this.error.set(
        'This campaign is missing its sponsorship information. Select the nonprofit again to retry.',
      );
      return;
    }
    this.busy.set(true);
    this.error.set('');
    this.sponsorship
      .sponsorNonprofit(organizationId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: () => void this.router.navigate(['/sponsor', organizationId, qrcodeId]),
        error: () => {
          this.error.set(
            'Unable to register sponsorship. Your selection has been kept. Please retry.',
          );
        },
      });
  }
}
