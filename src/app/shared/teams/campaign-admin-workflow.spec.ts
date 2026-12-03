import { deleteCampaignUpdate as deleteUpdateRequest } from './campaign-admin-api';
import { signal } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Observable, Subject, of, throwError } from 'rxjs';
import { AuthSession } from '../../core/auth/auth-session.service';
import { CampaignTeam, CampaignUpdate } from './campaign-admin.models';
import { createContributionForm, createTeamForm, createUpdateForm } from './campaign-admin-forms';
import {
  CampaignAdminWorkflow,
  cancelTeamEdit,
  deleteTeam,
  deleteUpdate,
  editTeam,
  editUpdate,
  loadTeams,
  loadUpdates,
  saveContribution,
  saveTeam,
  saveUpdate,
} from './campaign-admin-workflow';

const session: AuthSession = {
  username: 'staff',
  token: '',
  accessToken: '',
  refreshToken: '',
  accountId: 'staff-1',
  organizationId: 'org-1',
  accountType: 'staff',
  statusOfAccount: 'active',
  expiresIn: 3600,
  timeIssue: '',
};
const team: CampaignTeam = {
  team_id: 'team-1',
  name: 'Team',
  captain_name: 'Captain',
  captain_email: 'captain@example.test',
  tagline: 'Give together',
  message: 'Help us',
  has_target_goal: true,
  goal_amount: 100,
};

function setup(context: 'campaign' | 'home') {
  const fb = new FormBuilder();
  const id = signal('campaign-1');
  const account = signal<AuthSession | null>(session);
  const service = {
    getCampaignUpdates: vi.fn((): Observable<readonly CampaignUpdate[]> => of([])),
    getCampaignTeams: vi.fn((): Observable<readonly CampaignTeam[]> => of([])),
    getCampaignTeamDetails: vi.fn((): Observable<CampaignTeam> => of(team)),
    saveCampaignUpdate: vi.fn(() => of({})),
    updateCampaignUpdate: vi.fn(() => of({})),
    deleteCampaignUpdate: vi.fn(() => of({})),
    saveCampaignTeam: vi.fn(() => of({})),
    updateCampaignTeam: vi.fn(() => of({})),
    deleteCampaignTeam: vi.fn(() => of({})),
    addOutsideContribution: vi.fn(() => of({})),
  };
  const status = vi.fn();
  const workflow: CampaignAdminWorkflow = {
    context,
    campaignId: id,
    sessions: { session: account },
    saving: signal(false),
    updateForm: createUpdateForm(fb),
    editingUpdateId: signal(''),
    showUpdateForm: signal(false),
    updates: signal([]),
    teamForm: createTeamForm(fb),
    editingTeamId: signal(''),
    teamEditorTab: signal(0),
    showTeamForm: signal(false),
    teamLoadFailed: signal(false),
    teamLoading: signal(false),
    teams: signal([]),
    contributionForm: createContributionForm(fb),
    service,
    setStatus: status,
    normalizeUpdates: (rows) => rows as readonly CampaignUpdate[],
    normalizeTeams: (rows) => rows as readonly CampaignTeam[],
    formatTeam: (row) => row,
    compareTeams: (a, b) => (b.goal_amount ?? 0) - (a.goal_amount ?? 0),
    selectedUpdateId: () => '',
    teamLoadVersion: 0,
  };
  return { workflow, service, status, id, account };
}

describe.each(['campaign', 'home'] as const)('%s shared administration', (context) => {
  it('preserves update source type, create/update transport, and editor reset', () => {
    const { workflow, service } = setup(context);
    editUpdate(workflow, { update_id: 'update-1', name: 'News', description: 'Update' });
    saveUpdate(workflow);
    expect(service.updateCampaignUpdate).toHaveBeenCalledWith('campaign-1', 'update-1', {
      name: 'News',
      description: 'Update',
      source_type: context === 'home' ? 'offering' : 'donate',
      method: '',
    });
    expect(service.saveCampaignUpdate).not.toHaveBeenCalled();
    expect(workflow.editingUpdateId()).toBe('');
    expect(workflow.showUpdateForm()).toBe(false);
    expect(service.getCampaignUpdates).toHaveBeenCalledWith('campaign-1');
  });

  it('prevents repeated team saves and preserves staff ownership and goal validation', () => {
    const { workflow, service } = setup(context);
    workflow.teamForm.patchValue({ ...team, goal_amount: 0 });
    saveTeam(workflow);
    expect(service.saveCampaignTeam).not.toHaveBeenCalled();
    workflow.teamForm.controls.goal_amount.setValue(100);
    const response = new Subject<Record<string, unknown>>();
    service.saveCampaignTeam.mockReturnValue(response);
    saveTeam(workflow);
    saveTeam(workflow);
    expect(service.saveCampaignTeam).toHaveBeenCalledTimes(1);
    expect(service.saveCampaignTeam).toHaveBeenCalledWith(
      'campaign-1',
      expect.objectContaining({
        account_id: 'staff-1',
        owner_account_id: 'org-1',
        team: expect.objectContaining({ goal_amount: 100 }),
      }),
    );
    response.next({});
    response.complete();
    expect(workflow.saving()).toBe(false);
    expect(workflow.showTeamForm()).toBe(false);
    expect(service.getCampaignTeams).toHaveBeenCalledWith('campaign-1');
  });

  it('does not save incomplete team details and ignores a cancelled detail response', () => {
    const { workflow, service } = setup(context);
    service.getCampaignTeamDetails.mockReturnValue(throwError(() => new Error('unavailable')));
    editTeam(workflow, { team_id: 'team-1' });
    workflow.teamForm.patchValue(team);
    saveTeam(workflow);
    expect(service.updateCampaignTeam).not.toHaveBeenCalled();
    expect(workflow.teamLoadFailed()).toBe(true);
    const details = new Subject<CampaignTeam>();
    service.getCampaignTeamDetails.mockReturnValue(details);
    editTeam(workflow, { team_id: 'team-1' });
    cancelTeamEdit(workflow);
    details.next(team);
    expect(workflow.teamForm.controls.name.value).toBe('');
    expect(workflow.showTeamForm()).toBe(false);
  });

  it('ignores an older team selection and clears the disabled goal on successful load', () => {
    const { workflow, service } = setup(context);
    const old = new Subject<CampaignTeam>();
    const latest = new Subject<CampaignTeam>();
    service.getCampaignTeamDetails.mockReturnValueOnce(old).mockReturnValueOnce(latest);
    editTeam(workflow, { team_id: 'team-1' });
    editTeam(workflow, { team_id: 'team-2' });
    latest.next({
      ...team,
      team_id: 'team-2',
      name: 'Latest',
      has_target_goal: false,
      goal_amount: 100,
    });
    old.next(team);
    expect(workflow.teamForm.controls.name.value).toBe('Latest');
    expect(workflow.teamForm.controls.goal_amount.disabled).toBe(true);
    expect(workflow.teamForm.getRawValue().goal_amount).toBe(0);
  });

  it('suppresses team and update lists from a previous account or campaign', () => {
    const { workflow, service, account, id } = setup(context);
    const teams = new Subject<readonly CampaignTeam[]>();
    const updates = new Subject<readonly CampaignUpdate[]>();
    service.getCampaignTeams.mockReturnValue(teams);
    service.getCampaignUpdates.mockReturnValue(updates);
    loadTeams(workflow);
    loadUpdates(workflow);
    account.set({ ...session, accountId: 'staff-2' });
    id.set('campaign-2');
    teams.next([team]);
    updates.next([{ name: 'Stale' }]);
    expect(workflow.teams()).toEqual([]);
    expect(workflow.updates()).toEqual([]);
  });

  it('keeps contribution edits on failure and resets them after a successful save', () => {
    const { workflow, service } = setup(context);
    const values = {
      source: 'Check',
      amount: 25,
      giver_name: 'Donor',
      giver_email: 'donor@example.test',
    };
    workflow.contributionForm.patchValue(values);
    service.addOutsideContribution.mockReturnValue(throwError(() => new Error('failure')));
    saveContribution(workflow);
    expect(workflow.contributionForm.getRawValue()).toEqual(values);
    expect(workflow.saving()).toBe(false);
    service.addOutsideContribution.mockReturnValue(of({}));
    saveContribution(workflow);
    expect(service.addOutsideContribution).toHaveBeenLastCalledWith('campaign-1', values);
    expect(workflow.contributionForm.controls.amount.value).toBe(0);
  });

  it('does not clear a newly selected editor after a stale update save', () => {
    const { workflow, service, id, status } = setup(context);
    const response = new Subject<Record<string, unknown>>();
    service.saveCampaignUpdate.mockReturnValue(response);
    workflow.updateForm.patchValue({ name: 'News', description: 'Update' });
    saveUpdate(workflow);
    id.set('campaign-2');
    workflow.updateForm.patchValue({ name: 'New campaign edit' });
    response.next({});
    response.complete();
    expect(workflow.updateForm.controls.name.value).toBe('New campaign edit');
    expect(status).not.toHaveBeenCalled();
    expect(service.getCampaignUpdates).not.toHaveBeenCalled();
  });

  it('does not delete after declined confirmation or an account change', async () => {
    const { workflow, service, account } = setup(context);
    await deleteTeam(workflow, team, async () => false);
    await deleteUpdate(workflow, { update_id: 'update-1' }, async () => {
      account.set(null);
      return true;
    });
    expect(service.deleteCampaignTeam).not.toHaveBeenCalled();
    expect(service.deleteCampaignUpdate).not.toHaveBeenCalled();
  });

  it('deletes using the captured campaign and refreshes the correct list', async () => {
    const { workflow, service } = setup(context);
    await deleteTeam(workflow, team, async () => true);
    await deleteUpdate(workflow, { update_id: 'update-1' }, async () => true);
    expect(service.deleteCampaignTeam).toHaveBeenCalledWith('campaign-1', 'team-1');
    expect(service.deleteCampaignUpdate).toHaveBeenCalledWith('campaign-1', 'update-1');
    expect(service.getCampaignTeams).toHaveBeenCalledTimes(1);
    expect(service.getCampaignUpdates).toHaveBeenCalledTimes(1);
  });
});

it('preserves Campaign deep-linked update editing and module id aliases', () => {
  const { workflow, service } = setup('campaign');
  service.getCampaignUpdates.mockReturnValue(of([{ update_id: 'selected', name: 'Deep link' }]));
  loadUpdates({ ...workflow, selectedUpdateId: () => 'selected' });
  expect(workflow.editingUpdateId()).toBe('selected');
  editUpdate(workflow, { id: 'legacy' });
  expect(workflow.editingUpdateId()).toBe('legacy');
  const home = setup('home').workflow;
  editUpdate(home, { id: 'legacy' });
  expect(home.editingUpdateId()).toBe('legacy');
});

it('includes update identity in the DELETE body for proxy handlers', () => {
  const api = { requestWithBody: vi.fn(() => of({ success: true })) };
  deleteUpdateRequest(api as never, 'campaign-1', 'update-1').subscribe();
  expect(api.requestWithBody).toHaveBeenCalledWith('DELETE', '/campaign/campaign-1/updates/update-1', {
    source_id: 'campaign-1', update_id: 'update-1',
  });
});