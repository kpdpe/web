import { SocialAttributionService } from '../../core/query-params/social-attribution.service';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';
import { ReadMoreComponent } from '../../shared/ui/read-more.component';
import { CampaignService } from '../campaign/campaign.service';
import { firstValueFrom, from, mergeMap, map, toArray } from 'rxjs';
import { acceptsNewPledges } from './pledge-eligibility';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, RadioButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SearchService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import {
  IndividualGridRow,
  IndividualOrganizationRow,
  IndividualService,
} from './individual.service';

@Component({
  selector: 'app-individual-donate',
  imports: [
    ReadMoreComponent,
    ButtonModule,
    DropDownListModule,
    GridModule,
    IndividualFeatureShellComponent,
    RadioButtonModule,
    ReactiveFormsModule,
    RouterLink,
    TextBoxModule,
  ],
  providers: [PageService, SearchService, SortService],
  templateUrl: './donate.component.html',
  styleUrl: './donate.component.css',
})
export class IndividualDonateComponent implements OnInit {
  private readonly sessions = inject(AuthSessionService);
  private readonly socialAttribution = inject(SocialAttributionService);
  private readonly individual = inject(IndividualService);
  private readonly campaigns = inject(CampaignService);
  private selectionVersion = 0;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  readonly givingKind = signal<'pledge' | null>(null);

  get givingLabel(): string {
    return 'Pledge';
  }

  get backRoute(): string {
    return this.givingKind() === 'pledge'
      ? '/individualdashboard/pledgedonation'
      : '/individualdashboard';
  }

  selectGivingCampaign(campaign: IndividualGridRow): void {
    const kind = this.givingKind();
    if (!kind || this.busy()) return;
    const campaignId = String(campaign['qrcode_id'] || campaign['campaign_id'] || '').trim();
    if (!campaignId) {
      this.error.set(
        'This campaign is missing its giving information. Select the nonprofit again to retry.',
      );
      return;
    }
    if (!acceptsNewPledges(campaign)) {
      this.error.set('This campaign is not accepting pledges.');
      return;
    }
    void this.router.navigate(['/individual/pledgedonation', campaignId]);
  }

  readonly countries = ['United States'];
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
  readonly campaignCards = signal<readonly IndividualGridRow[]>([]);
  readonly selectedOrganization = signal<IndividualOrganizationRow | null>(null);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly notice = signal('');
  readonly form = new FormBuilder().group({
    type: ['support'],
    country: ['United States'],
    state: ['CA'],
    keyword: [''],
  });

  constructor() {
    this.form.controls.type.valueChanges.pipe(takeUntilDestroyed()).subscribe((type) => {
      this.selectionVersion++;
      this.campaignCards.set([]);
      this.selectedOrganization.set(null);
      this.organizationRows.set([]);
      this.error.set('');
      this.notice.set('');
      if (type === 'support') this.loadSupportedOrganizations();
    });
  }

  ngOnInit(): void {
    this.route.queryParamMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      const kind = params.get('givingKind');
      this.givingKind.set(kind === 'pledge' ? kind : null);
      const organization = this.selectedOrganization();
      if (organization) void this.selectOrganization({ data: organization });
    });
    this.loadSupportedOrganizations();
  }

  loadSupportedOrganizations(): void {
    const session = this.sessions.session();
    if (!session) return;
    this.busy.set(true);
    this.individual.getSupportedOrganizations(session).subscribe({
      next: (rows) => {
        if (this.form.controls.type.value === 'support') this.organizationRows.set(rows);
        this.busy.set(false);
      },
      error: () => {
        this.error.set('Unable to load supported organizations. Please try again.');
        this.busy.set(false);
      },
    });
  }

  searchOrganizations(): void {
    const values = this.form.getRawValue();
    if (!values.country || !values.state) {
      this.error.set('Select a country and state.');
      return;
    }
    this.selectionVersion++;
    this.campaignCards.set([]);
    this.selectedOrganization.set(null);
    this.busy.set(true);
    this.error.set('');
    this.notice.set('');
    this.individual
      .searchOrganizations(values.country, values.state, values.keyword ?? '')
      .subscribe({
        next: (rows) => {
          if (this.form.controls.type.value === 'other') this.organizationRows.set(rows);
          this.busy.set(false);
        },
        error: () => {
          this.error.set('Unable to search organizations. Please try again.');
          this.busy.set(false);
        },
      });
  }

  async selectOrganization(event: { data?: object | object[] }): Promise<void> {
    const organization = event.data as IndividualOrganizationRow | undefined;
    if (!organization || Array.isArray(organization)) return;
    const selection = ++this.selectionVersion;
    this.selectedOrganization.set(organization);
    this.campaignCards.set([]);
    this.error.set('');
    this.notice.set('');
    this.busy.set(true);
    try {
      let campaigns = await this.individual.getDonationCampaigns(organization);
      if (selection !== this.selectionVersion) return;
      if (this.givingKind() === 'pledge') {
        // Dashboard cards may omit button settings; verify the campaign details.
        const verified = await firstValueFrom(from(campaigns).pipe(
          mergeMap((campaign, index) => {
            const id = String(campaign['qrcode_id'] || campaign['campaign_id'] || '').trim();
            if (!id) return [];
            return this.individual.getGivingCampaign(id).pipe(
              map(details => ({ index, campaign: { ...campaign, call_to_action_buttons: details['call_to_action_buttons'] } })),
            );
          }, 6),
          toArray(),
        ));
        campaigns = verified.sort((a, b) => a.index - b.index)
          .map(row => row.campaign).filter(acceptsNewPledges);
      }
      if (selection !== this.selectionVersion) return;
      this.campaignCards.set(campaigns);
      if (!campaigns.length)
        this.notice.set(
          this.givingKind() === 'pledge'
            ? 'This nonprofit has no campaigns accepting pledges.'
            : organization.ein
            ? 'The organization import may still be in progress. Select the nonprofit again shortly.'
            : 'This nonprofit has no available campaigns.',
        );
    } catch {
      if (selection === this.selectionVersion)
        this.error.set('Unable to load this nonprofit’s campaigns. Please try again.');
    } finally {
      if (selection === this.selectionVersion) this.busy.set(false);
    }
  }

  async donate(campaign: IndividualGridRow): Promise<void> {
    const payerId = this.sessions.session()?.accountId;
    const qrcodeId = String(campaign['qrcode_id'] || campaign['campaign_id'] || '').trim();
    if (this.busy()) return;
    if (!payerId || !qrcodeId) {
      this.error.set(
        !payerId
          ? 'Please sign in before donating.'
          : 'This campaign has no donation link. Select another campaign or contact the nonprofit.',
      );
      return;
    }
    const selection = this.selectionVersion;
    this.busy.set(true);
    this.error.set('');
    try {
      const response = await firstValueFrom(this.campaigns.getQRCodeURL(qrcodeId));
      if (selection !== this.selectionVersion || payerId !== this.sessions.session()?.accountId)
        return;
      const url = new URL(response);
      if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password)
        throw new Error('Invalid donation URL');
      url.searchParams.set('payeraccountid', payerId);
      this.openDonationPage(this.socialAttribution.checkoutUrl(url.toString(), qrcodeId));
    } catch {
      this.error.set('Unable to open the donation page. Please try again.');
    } finally {
      this.busy.set(false);
    }
  }

  protected openDonationPage(url: string): void {
    const checkout = window.open(url, '_blank');
    if (checkout) {
      checkout.opener = null;
    } else {
      // Async QR lookup can outlast the browser's popup permission. Never leave
      // Donate looking inert when a new checkout tab has been blocked.
      window.location.assign(url);
    }
  }
}
