import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { DownloadsComponent } from '../downloads/downloads.component';
import { DownloadCardComponent } from '../downloads/download-card.component';
import { TeamEditorComponent } from './team-editor.component';
import { UpdateEditorComponent } from '../campaign-updates/update-editor.component';
import { CampaignUpdatesComponent } from '../campaign-updates/campaign-updates.component';
import { OutsideContributionComponent } from '../outside-contribution/outside-contribution.component';
import {
  createTeamForm,
  createUpdateForm,
  createContributionForm,
  syncTeamGoal,
  teamRequest,
} from './campaign-admin-forms';

describe('shared campaign administration', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DownloadsComponent,
        DownloadCardComponent,
        TeamEditorComponent,
        CampaignUpdatesComponent,
        OutsideContributionComponent,
      ],
    }).compileComponents();
  });
  it.each([false, true])(
    'keeps the download catalogue scoped to generalFund=%s',
    async (generalFund) => {
      const fixture = TestBed.createComponent(DownloadsComponent);
      fixture.componentRef.setInput('generalFund', generalFund);
      fixture.detectChanges();
      await fixture.whenStable();
      const cards = fixture.debugElement.queryAll(By.directive(DownloadCardComponent));
      expect(cards.length).toBe(generalFund ? 7 : 4);
      const requested = vi.fn();
      fixture.componentInstance.downloadRequested.subscribe(requested);
      cards[0].nativeElement.querySelector('button').click();
      expect(requested).toHaveBeenCalledWith({
        eventType: 'campaign_poster',
        resultType: 'poster',
      });
      fixture.componentRef.setInput('busy', true);
      fixture.detectChanges();
      await fixture.whenStable();
      await vi.waitFor(() =>
        expect(
          [...fixture.nativeElement.querySelectorAll('button')].every(
            (button: any) => button.disabled,
          ),
        ).toBe(true),
      );
    },
  );

  it('keeps unavailable downloads inert and preserves external link semantics', async () => {
    const fixture = TestBed.createComponent(DownloadCardComponent);
    fixture.componentRef.setInput('available', false);
    fixture.componentRef.setInput('href', 'https://example.org/qr');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('a, button')).toBeNull();
    fixture.componentRef.setInput('available', true);
    fixture.detectChanges();
    const link = fixture.nativeElement.querySelector('a');
    expect(link.getAttribute('target')).toBe('_blank');
    expect(link.getAttribute('rel')).toBe('noopener');
    expect(link.getAttribute('href')).toBe('https://example.org/qr');
  });

  it('uses the same team fields without exposing identity editing to external captains', async () => {
    const fixture = TestBed.createComponent(TeamEditorComponent);
    const form = new FormBuilder().group({ tagline: ['Together'], message: ['Join us'] });
    fixture.componentRef.setInput('form', form);
    fixture.componentRef.setInput('externalIdentity', {
      name: 'Read only team',
      captain_name: 'Captain',
      captain_email: 'captain@example.org',
    });
    fixture.componentRef.setInput('ready', true);
    fixture.componentRef.setInput('showCancel', false);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Read only team');
    expect(fixture.nativeElement.querySelector('[formControlName="name"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('[formControlName="goal_amount"]')).toBeNull();
    expect(fixture.nativeElement.querySelector('[formControlName="tagline"]')).not.toBeNull();
    expect(fixture.nativeElement.querySelector('button.pinkBtn')).toBeNull();
    const save = vi.fn();
    fixture.componentInstance.saveRequested.subscribe(save);
    fixture.nativeElement
      .querySelector('form')
      .dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    expect(save).toHaveBeenCalledOnce();
  });

  it('retains target goal validation and staff ownership in a single request builder', () => {
    const form = createTeamForm(new FormBuilder());
    form.patchValue({
      name: ' Team ',
      captain_name: ' Captain ',
      captain_email: 'captain@example.org',
      tagline: ' Together ',
      message: ' Join us ',
      has_target_goal: true,
      goal_amount: 0,
    });
    syncTeamGoal(form);
    expect(form.controls.goal_amount.invalid).toBe(true);
    form.controls.goal_amount.setValue(100);
    expect(form.valid).toBe(true);
    const request = teamRequest(form, '', 'staff-1', 'staff', 'org-1');
    expect(request).toMatchObject({
      account_id: 'staff-1',
      owner_account_id: 'org-1',
      team: { name: 'Team', goal_amount: 100 },
    });
    expect(teamRequest(form, 'team-1', 'staff-1', 'staff', 'org-1')).not.toHaveProperty(
      'account_id',
    );
    form.controls.has_target_goal.setValue(false);
    syncTeamGoal(form);
    expect(form.controls.goal_amount.disabled).toBe(true);
    expect(teamRequest(form, '', 'org-1', 'organization', 'org-1').team.goal_amount).toBe(0);
  });

  it('binds offline contribution controls to the owner form and blocks invalid submission', async () => {
    const fixture = TestBed.createComponent(OutsideContributionComponent);
    const form = createContributionForm(new FormBuilder());
    fixture.componentRef.setInput('form', form);
    fixture.componentRef.setInput('ready', true);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('button[type="submit"]').disabled).toBe(true);
    form.patchValue({
      source: 'Grant',
      amount: 25,
      giver_name: 'Donor',
      giver_email: 'donor@example.org',
    });
    fixture.detectChanges();
    await fixture.whenStable();
    await vi.waitFor(() =>
      expect(fixture.nativeElement.querySelector('button[type="submit"]').disabled).toBe(false),
    );
    expect(fixture.componentInstance.form.getRawValue()).toEqual(form.getRawValue());
  });

  it('shares the update editor and forwards the selected update unchanged', async () => {
    const fixture = TestBed.createComponent(CampaignUpdatesComponent);
    const row = {
      update_id: 'update-1',
      name: 'News',
      description: 'Details',
      create_date: '2026-09-01T00:00:00Z',
    };
    fixture.componentRef.setInput('form', createUpdateForm(new FormBuilder()));
    fixture.componentRef.setInput('rows', Object.freeze([row]));
    fixture.componentRef.setInput('showForm', true);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.debugElement.queryAll(By.directive(UpdateEditorComponent)).length).toBe(1);
    const edited = vi.fn();
    fixture.componentInstance.editRequested.subscribe(edited);
    await vi.waitFor(() =>
      expect(
        fixture.nativeElement.querySelector('button[title="Edit Campaign Update"]'),
      ).not.toBeNull(),
    );
    fixture.nativeElement.querySelector('button[title="Edit Campaign Update"]').click();
    expect(edited).toHaveBeenCalledWith(expect.objectContaining({ update_id: 'update-1' }));
  });
});
