import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { performTeamAction } from '../../shared/teams/team-action';
import { teamDetails } from '../../shared/teams/team-response';

import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { Component, DestroyRef, Input, OnChanges, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridModule,
  PageService,
  SearchService,
  SortService,
  ToolbarService,
} from '@syncfusion/ej2-angular-grids';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { Observable, Subject, finalize, takeUntil } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { confirmAction } from '../../shared/ui/confirm-action';
import { IndividualService } from './individual.service';
import { IndividualTeamCaptainComponent } from './individual-team-captain.component';

@Component({
  selector: 'app-sponsor-team-fundraising',
  imports: [NonprofitDatePipe,
    ButtonModule,
    CheckBoxModule,
    GridModule,
    NumericTextBoxModule,
    TextBoxModule,
    ReactiveFormsModule,
    TabModule,
    IndividualTeamCaptainComponent,
  ],
  providers: [ScreenZones, PageService, SearchService, SortService, ToolbarService],
  templateUrl: './sponsor-team-fundraising.component.html',
  styleUrl: './sponsor-team-fundraising.component.css',
})
export class SponsorTeamFundraisingComponent implements OnChanges {
  readonly compareGridDates = compareGridDates;
  @Input() campaignId = '';
  private readonly individual = inject(IndividualService);
  private readonly sessions = inject(AuthSessionService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cancel = new Subject<void>();
  private contextVersion = 0;
  readonly rows = signal<Record<string, unknown>[]>([]);
  readonly loading = signal(false);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly message = signal('');
  readonly editing = signal(false);
  readonly editingTeamId = signal('');
  readonly activeTab = signal(0);
  readonly detailsReady = signal(false);
  readonly form = new FormBuilder().nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    tagline: ['', Validators.pattern(/\S/)],
    message: ['', Validators.pattern(/\S/)],
    has_target_goal: [false],
    goal_amount: [0],
  });

  constructor() {
    // Account changes also invalidate open confirmations, saved-team selection and requests.
    toObservable(this.sessions.session)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.load());
    this.form.controls.has_target_goal.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((enabled) => this.updateGoalValidation(enabled));
    this.destroyRef.onDestroy(() => this.contextVersion++);
  }

  ngOnChanges(): void {
    this.load();
  }

  load(): void {
    this.contextVersion++;
    this.cancel.next();
    this.busy.set(false);
    this.rows.set([]);
    this.closeEditor();
    this.error.set('');
    const individualId = this.sessions.session()?.accountId?.trim();
    if (!individualId || !this.sessions.isAuthenticated() || !this.campaignId.trim()) return;
    this.loading.set(true);
    this.individual
      .getIndividualSponsoredTeams(individualId)
      .pipe(
        takeUntil(this.cancel),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (response) => {
          const data = response as { teams?: unknown; data?: unknown } | null;
          const rows = Array.isArray(response) ? response : (data?.teams ?? data?.data);
          if (
            !Array.isArray(rows) ||
            rows.some((row) => !row || typeof row !== 'object' || Array.isArray(row))
          ) {
            this.error.set('The server returned invalid team data. Please retry.');
            return;
          }
          this.rows.set(rows.filter((row) => this.teamCampaignId(row) === this.campaignId.trim()));
        },
        error: () => this.error.set('Unable to load sponsored teams. Please retry.'),
      });
  }

  teamId(row: Record<string, unknown>): string {
    return String(row['team_id'] || row['teamid'] || row['id'] || '').trim();
  }

  teamCampaignId(row: Record<string, unknown>): string {
    return String(
      row['campaign_id'] || row['campaignId'] || row['qrcode_id'] || row['qrcodeId'] || '',
    ).trim();
  }

  teamUrl(row: Record<string, unknown>): string {
    const organizationId = String(
      row['account_id'] || row['organization_id'] || row['owner_account_id'] || '',
    ).trim();
    if (!organizationId || !this.teamId(row) || !this.teamCampaignId(row)) return '';
    const url = new URL('/team', appEnvironment.campaignSiteUrl);
    url.search = new URLSearchParams({
      teamid: this.teamId(row),
      qrcode_id: this.teamCampaignId(row),
      organizationid: organizationId,
    }).toString();
    return url.href;
  }

  add(): void {
    if (!this.canAct()) return;
    this.closeEditor();
    this.editing.set(true);
  }

  edit(row: Record<string, unknown>, members = false): void {
    if (
      !this.canAct() ||
      !this.rows().some((item) => this.teamId(item) === this.teamId(row)) ||
      !this.teamId(row)
    )
      return;
    this.closeEditor();
    this.editingTeamId.set(this.teamId(row));
    this.editing.set(true);
    this.activeTab.set(members ? 1 : 0);
    this.perform(
      this.individual.getIndividualSponsoredTeam(
        this.sessions.session()!.accountId,
        this.teamId(row),
      ),
      (response) => {
        const team = teamDetails(response);
        if (
          !team ||
          !String(team['name'] ?? '').trim() ||
          typeof team !== 'object' ||
          Array.isArray(team) ||
          (this.teamId(team) && this.teamId(team) !== this.editingTeamId()) ||
          (this.teamCampaignId(team) && this.teamCampaignId(team) !== this.campaignId.trim())
        ) {
          this.closeEditor();
          this.error.set('The server returned invalid team information.');
          return;
        }
        this.form.reset({
          name: String(team['name'] ?? ''),
          tagline: String(team['tagline'] ?? ''),
          message: String(team['message'] ?? ''),
          has_target_goal: Boolean(team['has_target_goal']),
          goal_amount: Number(team['goal_amount'] ?? 0),
        });
        this.updateGoalValidation(Boolean(team['has_target_goal']));
        this.detailsReady.set(true);
      },
    );
  }

  save(): void {
    if (!this.canAct() || !this.editing() || (this.editingTeamId() && !this.detailsReady())) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) return;
    const values = this.form.getRawValue();
    const teamId = this.editingTeamId();
    this.perform(
      this.individual.saveIndividualSponsoredTeam(this.sessions.session()!.accountId, teamId, {
        campaign_id: this.campaignId.trim(),
        team: {
          ...values,
          name: values.name.trim(),
          message: values.message.trim(),
          tagline: values.tagline.trim(),
          goal_amount: values.has_target_goal ? values.goal_amount : 0,
        },
      }),
      () => {
        this.message.set(teamId ? 'Team updated successfully.' : 'Team created successfully.');
        this.load();
      },
    );
  }

  async delete(row: Record<string, unknown>): Promise<void> {
    if (
      !this.canAct() ||
      !this.rows().some((item) => this.teamId(item) === this.teamId(row)) ||
      !this.teamId(row)
    )
      return;
    const version = this.contextVersion;
    this.busy.set(true);
    const confirmed = await confirmAction('Delete this sponsored team?');
    if (version !== this.contextVersion) return;
    this.busy.set(false);
    if (!confirmed) return;
    this.perform(
      this.individual.deleteIndividualSponsoredTeam(
        this.sessions.session()!.accountId,
        this.teamId(row),
      ),
      () => {
        this.message.set('Team deleted successfully.');
        this.load();
      },
    );
  }

  closeEditor(): void {
    this.editing.set(false);
    this.editingTeamId.set('');
    this.detailsReady.set(false);
    this.activeTab.set(0);
    this.form.reset();
    this.updateGoalValidation(false);
  }

  private updateGoalValidation(enabled: boolean): void {
    const goal = this.form.controls.goal_amount;
    if (enabled) {
      goal.setValidators([Validators.required, Validators.min(1)]);
      goal.enable({ emitEvent: false });
    } else {
      goal.clearValidators();
      goal.disable({ emitEvent: false });
    }
    goal.updateValueAndValidity({ emitEvent: false });
  }

  private canAct(): boolean {
    return (
      !this.busy() &&
      !this.loading() &&
      this.sessions.isAuthenticated() &&
      Boolean(this.sessions.session()?.accountId && this.campaignId.trim())
    );
  }

  private perform(request: Observable<unknown>, success: (response: unknown) => void): void {
    performTeamAction({
      request,
      busy: this.busy,
      error: this.error,
      message: this.message,
      cancel: this.cancel,
      destroyRef: this.destroyRef,
      validateResponse: true,
      success: success,
      failure: 'Unable to complete the team action. Your entries are retained; please retry.',
    });
  }
}
