import { deleteRecord } from '../ui/delete-record';
import { WritableSignal } from '@angular/core';
import { finalize } from 'rxjs';
import { AuthSession, organizationIdFor } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import type { CampaignService } from '../../features/campaign/campaign.service';
import { CampaignTeam, CampaignUpdate } from './campaign-admin.models';
import {
  createUpdateForm,
  createTeamForm,
  createContributionForm,
  syncTeamGoal,
  teamRequest,
  resetTeamEditor,
} from './campaign-admin-forms';
import { teamDetails } from './team-response';
import { confirmAction } from '../ui/confirm-action';

export interface CampaignAdminWorkflow {
  readonly context: 'campaign' | 'home';
  readonly organizationId?: () => string;
  readonly campaignId: () => string;
  readonly sessions: { session(): AuthSession | null };
  readonly saving: WritableSignal<boolean>;
  readonly updateForm: ReturnType<typeof createUpdateForm>;
  readonly editingUpdateId: WritableSignal<string>;
  readonly showUpdateForm: WritableSignal<boolean>;
  readonly updates: WritableSignal<readonly CampaignUpdate[]>;
  readonly teamForm: ReturnType<typeof createTeamForm>;
  readonly editingTeamId: WritableSignal<string>;
  readonly teamEditorTab: WritableSignal<number>;
  readonly showTeamForm: WritableSignal<boolean>;
  readonly teamLoadFailed: WritableSignal<boolean>;
  readonly teamLoading: WritableSignal<boolean>;
  readonly teams: WritableSignal<readonly CampaignTeam[]>;
  readonly contributionForm: ReturnType<typeof createContributionForm>;
  readonly service: Pick<
    CampaignService,
    | 'getCampaignUpdates'
    | 'saveCampaignUpdate'
    | 'updateCampaignUpdate'
    | 'deleteCampaignUpdate'
    | 'getCampaignTeams'
    | 'getCampaignTeamDetails'
    | 'saveCampaignTeam'
    | 'updateCampaignTeam'
    | 'deleteCampaignTeam'
    | 'addOutsideContribution'
  >;
  readonly setStatus: (type: 'success' | 'info' | 'error', message: string) => void;
  readonly normalizeUpdates: (response: unknown) => readonly CampaignUpdate[];
  readonly normalizeTeams: (response: unknown) => readonly CampaignTeam[];
  readonly formatTeam: (team: CampaignTeam) => CampaignTeam;
  readonly compareTeams: (left: CampaignTeam, right: CampaignTeam) => number;
  readonly selectedUpdateId: () => string;
  teamLoadVersion: number;
}

function updateIdOf(context: CampaignAdminWorkflow, update: CampaignUpdate): string {
  const rawId =
    update.update_id ??
    update.id ??
    (update as Record<string, unknown>)['_id'] ??
    (update as Record<string, unknown>)['campaign_update_id'];
  return rawId ? String(rawId).trim() : '';
}

export function loadUpdates(context: CampaignAdminWorkflow): void {
  const current = currentCampaign(context);
  const campaignId = context.campaignId();
  if (!campaignId) {
    if (context.context === 'home') context.updates.set([]);
    return;
  }
  context.service.getCampaignUpdates(campaignId).subscribe({
    next: (response) => {
      if (!current()) return;
      const rows = context.normalizeUpdates(response);
      context.updates.set(rows);
      const selectedId = context.selectedUpdateId();
      const selected = selectedId
        ? rows.find((row) => updateIdOf(context, row) === selectedId)
        : undefined;
      if (selected) editUpdate(context, selected);
    },
    error: () => {
      if (!current()) return;
      context.updates.set([]);
      context.setStatus('error', 'Unable to load updates. Please retry.');
    },
  });
}

export function loadTeams(context: CampaignAdminWorkflow): void {
  const current = currentCampaign(context);
  const campaignId = context.campaignId();
  if (!campaignId) {
    if (context.context === 'home') context.teams.set([]);
    return;
  }
  context.service.getCampaignTeams(campaignId).subscribe({
    next: (response) => {
      if (current())
        context.teams.set(
          context.normalizeTeams(response).map(context.formatTeam).sort(context.compareTeams),
        );
    },
    error: () => {
      if (!current()) return;
      context.teams.set([]);
      context.setStatus('error', 'Unable to load teams. Please retry.');
    },
  });
}

export function saveUpdate(context: CampaignAdminWorkflow): void {
  const current = currentCampaign(context);
  if (context.saving()) return;
  if (!context.campaignId() || context.updateForm.invalid) {
    context.updateForm.markAllAsTouched();
    return;
  }
  const payload = {
    ...context.updateForm.getRawValue(),
    source_type: context.context === 'home' ? 'offering' : 'donate',
    method: '',
  };
  const updateId = context.editingUpdateId();
  const save$ = updateId
    ? context.service.updateCampaignUpdate(context.campaignId(), updateId, payload)
    : context.service.saveCampaignUpdate(context.campaignId(), payload);
  context.saving.set(true);
  save$.pipe(finalize(() => context.saving.set(false))).subscribe({
    next: () => {
      if (!current()) return;
      context.setStatus(
        'success',
        context.context === 'home'
          ? updateId
            ? 'Organization update updated successfully.'
            : 'Organization update created successfully.'
          : 'Campaign update saved.',
      );
      context.updateForm.reset();
      context.editingUpdateId.set('');
      context.showUpdateForm.set(false);
      loadUpdates(context);
    },
    error: () => {
      if (current())
        context.setStatus(
          'error',
          context.context === 'home'
            ? 'Unable to save organization update.'
            : 'Unable to save campaign update.',
        );
    },
  });
}

export function editUpdate(context: CampaignAdminWorkflow, update: CampaignUpdate): void {
  context.editingUpdateId.set(updateIdOf(context, update));
  context.updateForm.patchValue({
    name: update.name ?? '',
    description: update.description ?? '',
  });
  context.showUpdateForm.set(true);
}

export async function deleteUpdate(
  context: CampaignAdminWorkflow,
  update: CampaignUpdate,
  confirm: (message: string) => Promise<boolean> = confirmAction,
): Promise<void> {
  const campaignId = context.campaignId();
  const updateId = updateIdOf(context, update);
  if (!campaignId || !updateId) return;
  await deleteRecord(
    {
      message:
        context.context === 'home'
          ? 'Delete this organization update?'
          : 'Delete this campaign update?',
      request: () => context.service.deleteCampaignUpdate(campaignId, updateId),
      status: context.setStatus,
      reload: () => loadUpdates(context),
      success:
        context.context === 'home' ? 'Organization update deleted.' : 'Campaign update deleted.',
      failure:
        context.context === 'home'
          ? 'Unable to delete organization update.'
          : 'Unable to delete campaign update.',
      current: currentCampaign(context),
    },
    confirm,
  );
}

export function saveContribution(context: CampaignAdminWorkflow): void {
  const current = currentCampaign(context);
  if (context.saving()) return;
  if (!context.campaignId() || context.contributionForm.invalid) {
    context.contributionForm.markAllAsTouched();
    return;
  }
  context.saving.set(true);
  context.service
    .addOutsideContribution(context.campaignId(), context.contributionForm.getRawValue())
    .pipe(finalize(() => context.saving.set(false)))
    .subscribe({
      next: () => {
        if (!current()) return;
        context.setStatus('success', 'Contributor added successfully.');
        context.contributionForm.reset({
          source: '',
          amount: 0,
          giver_name: '',
          giver_email: '',
        });
      },
      error: () => {
        if (current()) context.setStatus('error', 'Unable to add offline contribution.');
      },
    });
}

export function saveTeam(context: CampaignAdminWorkflow, manageMembersAfterCreate = false): void {
  const current = currentCampaign(context);
  if (context.teamLoading() || context.teamLoadFailed()) return;
  syncTeamGoal(context.teamForm);

  if (context.saving() || !context.campaignId() || context.teamForm.invalid) {
    context.teamForm.markAllAsTouched();
    if (context.teamForm.invalid)
      context.setStatus(
        'error',
        'Complete the required team fields: names and tag line up to 20 characters, message up to 65, and a target goal of at least $1 when enabled.',
      );
    return;
  }
  const teamId = context.editingTeamId();
  const session = context.sessions.session();
  const organizationId = context.organizationId?.() ?? organizationIdFor(session);
  if (!session?.accountId || !organizationId) return;
  const request = teamRequest(
    context.teamForm,
    teamId,
    session.accountId,
    session.accountType,
    organizationId,
  );
  const save$ = teamId
    ? context.service.updateCampaignTeam(context.campaignId(), teamId, request)
    : context.service.saveCampaignTeam(context.campaignId(), request);
  context.saving.set(true);
  save$.pipe(finalize(() => context.saving.set(false))).subscribe({
    next: (response) => {
      if (!current()) return;
      if (manageMembersAfterCreate && !teamId) {
        const createdTeamId = String(teamDetails(response)['team_id'] ?? '').trim();
        if (createdTeamId) {
          context.editingTeamId.set(createdTeamId);
          context.teamEditorTab.set(1);
          context.showTeamForm.set(true);
          context.teamLoadFailed.set(false);
          context.teamLoading.set(false);
          context.setStatus('success', 'Team created. You can now manage its members.');
          loadTeams(context);
          return;
        }
        const targetName = String(context.teamForm.controls.name.value ?? '').trim().toLowerCase();
        context.service.getCampaignTeams(context.campaignId()).subscribe({
          next: (teamsResponse) => {
            if (!current()) return;
            const rows = context.normalizeTeams(teamsResponse).map(context.formatTeam).sort(context.compareTeams);
            context.teams.set(rows);
            const matched = rows.find((r) => (r.name ?? '').trim().toLowerCase() === targetName) || rows[0];
            const foundId = String(matched?.team_id ?? matched?.id ?? '').trim();
            if (foundId) {
              context.editingTeamId.set(foundId);
              context.teamEditorTab.set(1);
              context.showTeamForm.set(true);
              context.teamLoadFailed.set(false);
              context.teamLoading.set(false);
              context.setStatus('success', 'Team created. You can now manage its members.');
            } else {
              context.setStatus('success', 'Team created successfully.');
              cancelTeamEdit(context);
            }
          },
          error: () => {
            if (!current()) return;
            context.setStatus('success', 'Team created successfully.');
            cancelTeamEdit(context);
            loadTeams(context);
          },
        });
        return;
      }
      context.setStatus(
        'success',
        teamId ? 'Team updated successfully.' : 'Team created successfully.',
      );
      cancelTeamEdit(context);
      loadTeams(context);
    },
    error: () => {
      if (current()) context.setStatus('error', 'Unable to save team.');
    },
  });
}

export function editTeam(context: CampaignAdminWorkflow, team: CampaignTeam): void {
  const current = currentCampaign(context);
  if (context.saving()) return;
  const teamId = (team.team_id || team.id || '').trim();
  const campaignId = context.campaignId();
  if (!teamId || !campaignId) {
    context.setStatus('error', 'Team or campaign identifier is missing. Reload the team list.');
    return;
  }
  const version = ++context.teamLoadVersion;
  context.editingTeamId.set(teamId);
  context.teamEditorTab.set(0);
  context.showTeamForm.set(true);
  context.teamLoadFailed.set(false);
  context.teamLoading.set(true);
  context.setStatus('info', 'Loading team details…');
  context.service.getCampaignTeamDetails(campaignId, teamId).subscribe({
    next: (response) => {
      const details = teamDetails(response) as CampaignTeam;
      if (version !== context.teamLoadVersion || !current()) return;
      context.teamLoading.set(false);
      if (!details?.name) {
        context.teamLoadFailed.set(true);
        context.setStatus(
          'error',
          'Team details were not returned. Close and reopen the team editor.',
        );
        return;
      }
      context.teamForm.patchValue({
        name: details.name ?? '',
        captain_name: details.captain_name ?? '',
        captain_email: details.captain_email ?? '',
        has_target_goal: details.has_target_goal === true,
        goal_amount: details.has_target_goal ? (details.goal_amount ?? 0) : 0,
        tagline: details.tagline ?? '',
        message: details.message ?? details.description ?? '',
      });
      syncTeamGoal(context.teamForm);
      context.setStatus('info', '');
    },
    error: () => {
      if (version !== context.teamLoadVersion || !current()) return;
      context.teamLoading.set(false);
      context.teamLoadFailed.set(true);
      context.setStatus('error', 'Unable to load team details. Close and reopen the team editor.');
    },
  });
}

export function toggleTeamForm(context: CampaignAdminWorkflow): void {
  const opening = !context.showTeamForm();
  cancelTeamEdit(context);
  context.showTeamForm.set(opening);
}

export function cancelTeamEdit(context: CampaignAdminWorkflow): void {
  ++context.teamLoadVersion;
  resetTeamEditor(context);
}

export async function deleteTeam(
  context: CampaignAdminWorkflow,
  team: CampaignTeam,
  confirm: (message: string) => Promise<boolean> = confirmAction,
): Promise<void> {
  const campaignId = context.campaignId();
  const teamId = team.team_id ?? '';
  if (!campaignId || !teamId) return;
  await deleteRecord(
    {
      message: 'Delete this team?',
      request: () => context.service.deleteCampaignTeam(campaignId, teamId),
      status: context.setStatus,
      reload: () => loadTeams(context),
      success: 'Team deleted successfully.',
      failure: 'Unable to delete team.',
      current: currentCampaign(context),
    },
    confirm,
  );
}

export function openTeamHome(context: CampaignAdminWorkflow, team: CampaignTeam): void {
  const teamId = team.team_id ?? '';
  const campaignId = team.campaign_id ?? context.campaignId();
  const organizationId = team.account_id ?? context.organizationId?.() ?? organizationIdFor(context.sessions.session());
  if (teamId && campaignId && organizationId)
    window.open(
      `${appEnvironment.campaignSiteUrl}/team?teamid=${teamId}&qrcode_id=${campaignId}&organizationid=${organizationId}`,
      '_blank',
    );
}

/** Async results may only update the campaign and authenticated account that requested them. */
function currentCampaign(context: CampaignAdminWorkflow): () => boolean {
  const campaignId = context.campaignId();
  const session = context.sessions.session();
  return () => campaignId === context.campaignId() && session === context.sessions.session();
}
