import { TeamEditorComponent } from '../../shared/teams/team-editor.component';
import { Component, DestroyRef, Input, OnChanges, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, Validators } from '@angular/forms';
import { Subject, finalize, takeUntil } from 'rxjs';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { IndividualService } from './individual.service';

/** The external captain editor preserves the source's read-only identity and goal fields. */
@Component({
  selector: 'app-teams-general-information',
  imports: [TeamEditorComponent, ButtonModule],
  templateUrl: './teams-general-information.component.html',
  styleUrl: './teams-general-information.component.css',
})
export class TeamsGeneralInformationComponent implements OnChanges {
  @Input() campaignId = '';
  @Input() teamId = '';
  private readonly individual = inject(IndividualService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly cancel = new Subject<void>();
  readonly loading = signal(false);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly message = signal('');
  readonly team = signal<Record<string, unknown> | null>(null);
  readonly form = new FormBuilder().nonNullable.group({
    tagline: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(20)]],
    message: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(65)]],
  });

  ngOnChanges(): void {
    this.load();
  }

  load(): void {
    this.cancel.next();
    this.team.set(null);
    this.form.reset();
    this.error.set('');
    this.message.set('');
    if (!this.campaignId.trim() || !this.teamId.trim()) {
      this.error.set('This team link is missing its campaign or team ID.');
      return;
    }
    this.loading.set(true);
    this.individual
      .getCampaignTeamDetails(this.campaignId.trim(), this.teamId.trim())
      .pipe(
        takeUntil(this.cancel),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (team) => {
          if (
            !team ||
            typeof team !== 'object' ||
            Array.isArray(team) ||
            (team['team_id'] && team['team_id'] !== this.teamId.trim()) ||
            (team['campaign_id'] && team['campaign_id'] !== this.campaignId.trim())
          ) {
            this.error.set('The server returned invalid team information.');
            return;
          }
          this.team.set(team);
          this.form.reset({
            tagline: String(team['tagline'] ?? ''),
            message: String(team['message'] ?? ''),
          });
        },
        error: () => this.error.set('Unable to load team information. Please retry.'),
      });
  }

  save(): void {
    this.form.markAllAsTouched();
    const team = this.team();
    if (!team || this.form.invalid || this.busy() || this.loading()) return;
    const values = this.form.getRawValue();
    const request = {
      name: team['name'],
      captain_name: team['captain_name'],
      captain_email: team['captain_email'],
      has_target_goal: team['has_target_goal'],
      goal_amount: team['has_target_goal'] ? team['goal_amount'] : 0,
      tagline: values.tagline.trim(),
      message: values.message.trim(),
    };
    this.busy.set(true);
    this.error.set('');
    this.message.set('');
    this.individual
      .updateCampaignTeam(this.campaignId.trim(), this.teamId.trim(), request)
      .pipe(
        takeUntil(this.cancel),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.busy.set(false)),
      )
      .subscribe({
        next: () => {
          this.team.set({ ...team, ...request });
          this.message.set('Team updated successfully.');
        },
        error: () =>
          this.error.set('Unable to update the team. Your entries are retained; please retry.'),
      });
  }
}
