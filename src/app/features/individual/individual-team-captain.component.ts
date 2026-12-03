import { performTeamAction } from '../../shared/teams/team-action';
import { IndividualFeatureShellComponent } from './individual-feature-shell.component';

import { Component, DestroyRef, Input, OnChanges, OnInit, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { TeamsGeneralInformationComponent } from './teams-general-information.component';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';

import { ActivatedRoute, RouterLink, convertToParamMap } from '@angular/router';
import {
  catchError,
  combineLatest,
  finalize,
  of,
  switchMap,
  Subject,
  Observable,
  BehaviorSubject,
  map,
} from 'rxjs';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { confirmAction } from '../../shared/ui/confirm-action';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

import {
  GridModule,
  PageService,
  SearchService,
  SortService,
  ToolbarService,
} from '@syncfusion/ej2-angular-grids';

import { IndividualService } from './individual.service';

@Component({
  selector: 'app-individual-team-captain',
  imports: [
    NgTemplateOutlet,
    TabModule,
    TeamsGeneralInformationComponent,
    ButtonModule,
    GridModule,
    IndividualFeatureShellComponent,
    RouterLink,
    ReactiveFormsModule,
    TextBoxModule,
    DialogModule,
  ],
  providers: [PageService, SearchService, SortService, ToolbarService],
  templateUrl: './individual-team-captain.component.html',
  styleUrl: './individual-team-captain.component.css',
})
export class IndividualTeamCaptainComponent implements OnInit, OnChanges {
  // Hosts reuse these member actions without the individual dashboard shell.
  @Input() embedded = false;
  @Input() memberCampaignId = '';
  @Input() memberTeamId = '';
  private readonly inputContext = new BehaviorSubject<void>(undefined);
  readonly activeTab = signal(0);
  private readonly route = inject(ActivatedRoute);
  private readonly individual = inject(IndividualService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly refreshVersion = signal(0);
  private readonly refreshChanges = toObservable(this.refreshVersion);
  readonly rows = signal<Record<string, unknown>[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  private readonly sessions = inject(AuthSessionService);
  private readonly sessionChanges = toObservable(this.sessions.session);
  private readonly cancelAction = new Subject<void>();
  private contextVersion = 0;
  campaignId = '';
  teamId = '';
  private readonly forms = inject(FormBuilder);
  readonly busy = signal(false);
  readonly actionError = signal('');
  readonly actionMessage = signal('');
  readonly editing = signal(false);
  readonly inviteForm = this.forms.nonNullable.group({
    emails: ['', Validators.required],
  });
  readonly memberForm = this.forms.nonNullable.group({
    memberId: ['', Validators.required],
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    message: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  ngOnChanges(): void {
    this.inputContext.next();
  }

  ngOnInit(): void {
    const context = combineLatest([this.route.paramMap, this.inputContext]).pipe(
      map(([params]) =>
        this.embedded
          ? convertToParamMap({
              campaignid: this.memberCampaignId,
              teamid: this.memberTeamId,
            })
          : params,
      ),
    );
    // Route/account changes invalidate open confirmations and cancel in-flight actions.
    combineLatest([context, this.sessionChanges])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([params]) => {
        this.contextVersion++;
        this.cancelAction.next();
        this.campaignId = params.get('campaignid')?.trim() ?? '';
        this.teamId = params.get('teamid')?.trim() ?? '';
        this.busy.set(false);
        this.editing.set(false);
        this.inviteForm.reset();
        this.memberForm.reset();
        this.actionError.set('');
        this.actionMessage.set('');
      });
    this.destroyRef.onDestroy(() => {
      this.contextVersion++;
    });
    combineLatest([context, this.refreshChanges])
      .pipe(
        switchMap(([params]) => {
          this.rows.set([]);
          this.errorMessage.set('');
          const campaignId = params.get('campaignid')?.trim();
          const teamId = params.get('teamid')?.trim();
          if (!campaignId || !teamId) {
            this.errorMessage.set('This team link is missing its campaign or team ID.');
            this.loading.set(false);
            return of(null);
          }
          this.loading.set(true);
          return this.individual.getCampaignTeamMembers(campaignId, teamId).pipe(
            catchError(() => {
              this.errorMessage.set('Unable to load team members. Please retry.');
              return of(null);
            }),
            finalize(() => this.loading.set(false)),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((response) => {
        if (response === null && this.errorMessage()) return;
        if (
          !Array.isArray(response) ||
          response.some((member) => !member || typeof member !== 'object' || Array.isArray(member))
        ) {
          this.errorMessage.set('The server returned invalid team member data. Please retry.');
          return;
        }
        this.rows.set(response);
      });
  }

  retry(): void {
    this.refreshVersion.update((value) => value + 1);
  }

  addSemicolon(event: Event): void {
    event.preventDefault();
    const value = this.inviteForm.controls.emails.value.trimEnd();
    if (value && !value.endsWith(';')) this.inviteForm.controls.emails.setValue(value + '; ');
  }

  sendInvitations(): void {
    if (!this.canAct()) return;
    this.inviteForm.markAllAsTouched();
    const emails = this.inviteForm.controls.emails.value
      .split(';')
      .map((email) => email.trim())
      .filter(Boolean);
    if (!emails.length || emails.some((email) => Validators.email(this.forms.control(email)))) {
      this.inviteForm.controls.emails.setErrors({ invalidEmails: true });
      return;
    }
    this.performAction(
      this.individual.inviteCampaignTeamMembers(this.campaignId, this.teamId, emails),
      () => {
        this.inviteForm.reset();
        this.actionMessage.set('Invitations sent successfully.');
      },
    );
  }

  editMember(member: Record<string, unknown>): void {
    if (!this.canAct() || !this.belongsToCurrentTeam(member)) return;
    if (!this.sessions.isAuthenticated()) {
      this.actionError.set('Sign in to update a team member.');
      return;
    }
    this.memberForm.reset({
      memberId: String(member['team_member_id']),
      name: String(member['name'] ?? ''),
      message: String(member['message'] ?? ''),
    });
    this.actionError.set('');
    this.editing.set(true);
  }

  cancelEdit(): void {
    if (this.busy()) return;
    this.editing.set(false);
    this.memberForm.reset();
  }

  updateMember(): void {
    if (!this.canAct() || !this.editing() || !this.sessions.isAuthenticated()) return;
    this.memberForm.markAllAsTouched();
    if (this.memberForm.invalid) return;
    const { memberId, name, message } = this.memberForm.getRawValue();
    if (!this.rows().some((member) => member['team_member_id'] === memberId)) return;
    this.performAction(
      this.individual.updateCampaignTeamMember(
        this.campaignId,
        this.teamId,
        memberId,
        name.trim(),
        message.trim(),
      ),
      () => {
        this.editing.set(false);
        this.memberForm.reset();
        this.actionMessage.set('Team member updated successfully.');
        this.retry();
      },
    );
  }

  async deleteMember(member: Record<string, unknown>): Promise<void> {
    if (!this.canAct() || !this.belongsToCurrentTeam(member)) return;
    const version = this.contextVersion;
    this.busy.set(true);
    const confirmed = await confirmAction('Delete this team member?');
    if (version !== this.contextVersion) return;
    this.busy.set(false);
    if (!confirmed) return;
    this.performAction(
      this.individual.deleteCampaignTeamMember(
        this.campaignId,
        this.teamId,
        String(member['team_member_id']),
      ),
      () => {
        this.actionMessage.set('Team member deleted successfully.');
        this.retry();
      },
    );
  }

  private canAct(): boolean {
    return (
      !this.busy() &&
      !this.loading() &&
      !this.errorMessage() &&
      Boolean(this.campaignId && this.teamId)
    );
  }

  private belongsToCurrentTeam(member: Record<string, unknown>): boolean {
    // Syncfusion templates can supply a copy of a data row. Match its stable
    // identifier against the loaded team, rather than JavaScript object identity.
    const loadedMember = this.rows().find(
      (row) => row['team_member_id'] === member['team_member_id'],
    );
    return (
      !!loadedMember &&
      typeof member['team_member_id'] === 'string' &&
      Boolean(member['team_member_id'].trim()) &&
      (!loadedMember['team_id'] || loadedMember['team_id'] === this.teamId) &&
      (!member['team_id'] || member['team_id'] === this.teamId)
    );
  }

  private performAction(request: Observable<unknown>, onSuccess: () => void): void {
    performTeamAction({
      request,
      busy: this.busy,
      error: this.actionError,
      message: this.actionMessage,
      cancel: this.cancelAction,
      destroyRef: this.destroyRef,
      validateResponse: false,
      success: onSuccess,
      failure: 'Unable to complete this action. Your entries are retained; please retry.',
    });
  }
}
