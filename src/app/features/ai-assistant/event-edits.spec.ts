import { EventRecommendationComponent } from '../event/event-recommendation.component';
import { OutreachDonorSelectorComponent } from './outreach-donor-selector.component';
import { DialogUtility } from '@syncfusion/ej2-popups';
vi.mock('@syncfusion/ej2-popups', () => ({ DialogUtility: { confirm: vi.fn() } }));
vi.mock('@syncfusion/ej2-angular-navigations', () => ({ AccordionComponent: class {}, AccordionItemsDirective: class {}, AccordionItemDirective: class {}, AccordionModule: class {} }));
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AiAssistantPage } from './ai-assistant.page';
import { vi } from 'vitest';
import { of, throwError } from 'rxjs';

// These checks exercise editing state, without loading Syncfusion's browser widgets.
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ SwitchComponent: class {}, SwitchModule: class {}, ButtonComponent: class {}, CheckBoxComponent: class {}, RadioButtonComponent: class {}, ButtonModule: class {}, CheckBoxModule: class {}, RadioButtonModule: class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => ({ DateTimePickerComponent: class {}, DateTimePickerModule: class {}, DatePickerComponent: class {}, DatePickerModule: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListComponent: class {}, MultiSelectComponent: class {}, DropDownListModule: class {}, MultiSelectModule: class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => ({ GridComponent: class {}, ColumnsDirective: class {}, ColumnDirective: class {}, AggregateColumnDirective: class {}, AggregateColumnsDirective: class {}, AggregateDirective: class {}, AggregatesDirective: class {}, RowDDService: class {}, GridModule: class {}, PageService: class {}, SearchService: class {}, SortService: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ NumericTextBoxComponent: class {}, TextBoxComponent: class {}, NumericTextBoxModule: class {}, TextBoxModule: class {}, UploaderModule: class {}, UploaderComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogUtility: { confirm: vi.fn() }, DialogComponent: class {}, DialogModule: class {} }));

describe('Event recommendation edits', () => {
  it('prefills the landing purpose once and keeps other required intake fields', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const confirm = vi.spyOn(page, 'confirmJourney').mockImplementation(() => {});
    page.journeyForm.patchValue({ type: 'event' });
    const purpose = 'Host a community dinner to raise funds for local families in need.';
    (page as any).pendingEventPurpose = purpose;
    (page as any).createJourneyForm({ blocks: [{ data: { ui: { fields: [
      { name: 'purpose', required: true }, { name: 'location', required: true },
    ] } } }] });
    page.journeyStep.set(2);
    (page as any).applyEventCreationPurpose();
    expect(page.journeyForm.get('purpose')?.value).toBe(purpose);
    expect(confirm).not.toHaveBeenCalled();
    page.journeyForm.get('purpose')?.setValue('Changed purpose');
    (page as any).applyEventCreationPurpose();
    expect(page.journeyForm.get('purpose')?.value).toBe('Changed purpose');
  });
  it('continues automatically when the transferred purpose completes intake', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const confirm = vi.spyOn(page, 'confirmJourney').mockImplementation(() => {});
    page.journeyForm.patchValue({ type: 'event' });
    (page as any).pendingEventPurpose = 'Host a community dinner to raise funds for local families in need.';
    (page as any).createJourneyForm({ blocks: [{ data: { ui: { fields: [{ name: 'purpose', required: true }] } } }] });
    page.journeyStep.set(2);
    (page as any).applyEventCreationPurpose();
    (page as any).applyEventCreationPurpose();
    expect(confirm).toHaveBeenCalledTimes(1);
  });
  it('keeps the existing AI Assistant Create Draft action and edited payload', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    vi.spyOn(page as any, 'requireSession').mockReturnValue({ accountId: 'org-1', organizationId: 'org-1', accountType: 'organization' });
    const send = vi.spyOn(page as any, 'sendRequest').mockImplementation(() => {});
    const event = { name: 'Edited Gala', tickets: [{ name: 'VIP', price: 100 }], sponsorships: [] };
    page.actionEvent({ action_type: 'generate_event_draft', label: 'Create Event Draft' }, event);
    expect(send).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
      action_type: 'generate_event_draft',
      action_payload: { 'channel-data-updates': event },
    }), false, false);
    expect(send).toHaveBeenCalledTimes(1);
  });
  it('preserves explicit event lifecycle cards even when they contain recommendation fields', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    for (const type of ['event_publish_success', 'event_publish_failed', 'event_draft', 'event_recommendation_processing']) {
      const block = { type, data: { parameters: { name: 'Golf Event', event_type: 'golf', tickets: [{ name: 'Player', price: 175 }], sponsorships: [] }, result: { actions: [{ action_type: 'create_outreach_plan' }] } } };
      expect((page as any).normalizeAiBlock(block)).toBe(block);
    }
  });

  it('does not let empty parameters hide event result or draft details', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const event = page.eventValues({ parameters: {}, result: {
      name: 'Gala', recommended_values: {}, sponsorships: [{ name: 'Presenting' }]
    }});
    expect(event['name']).toBe('Gala');
    expect((event['sponsorships'] as unknown[]).length).toBe(1);
    expect(page.hasEventChanges(event)).toBe(false);
    expect(page.eventValues({ parameters: {}, result: { draft: { name: 'Draft Gala' } } })['name']).toBe('Draft Gala');
  });

  it('retains campaign edits, submits edited values, validates and restores the original', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const data = { result: { name: 'Campaign', story: 'Original story', goal_amount: 100,
      donation_tiers: [{ amount: 25, description: 'Support', frequency: 'onetime' }] } };
    const campaign = page.campaignValues(data);
    campaign['story'] = 'Edited story';
    const action = vi.spyOn(page, 'actionEvent').mockImplementation(() => {});
    page.submitCampaignAction({ action_type: 'publish_campaign' }, campaign);
    expect(action).toHaveBeenCalledWith(expect.objectContaining({ payload: expect.objectContaining({ story: 'Edited story' }) }));
    expect(page.campaignValues(data)).toBe(campaign);
    expect(data.result.story).toBe('Original story');
    campaign['goal_amount'] = -1;
    page.submitCampaignAction({ action_type: 'publish_campaign' }, campaign);
    expect(action).toHaveBeenCalledTimes(1);
    page.undoEventChanges(campaign);
    expect(campaign['story']).toBe('Original story');
    expect(page.hasEventChanges(campaign)).toBe(false);
  });
  it('submits validated channel inputs directly without an intake review screen', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const confirm = vi.spyOn(page, 'confirmJourney').mockImplementation(() => {});
    for (const channel of ['campaign', 'event', 'store', 'raffle', 'auction', 'class']) {
      page.journeyForm.patchValue({ type: channel });
      page.journeyStep.set(2);
      page.nextStep();
      expect(page.journeyStep()).toBe(2);
    }
    expect(confirm).toHaveBeenCalledTimes(6);
  });
  it('retains edits across rendering and undoes edits and removals without changing the response', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const data = { recommended_values: { name: 'Original', image_url: '/image.png',
      tickets: [{ name: 'General', price: 10 }, { name: 'VIP', price: 50 }],
      sponsorships: [{ name: 'Gold', price: 100 }] } };
    const event = page.eventValues(data);
    expect(page.hasEventChanges(event)).toBe(false);
    event['name'] = 'Edited';
    const card = TestBed.runInInjectionContext(() => new EventRecommendationComponent());
    card.removeEventItem(event, 'tickets', 0);
    expect(page.eventValues(data)).toBe(event);
    expect(page.hasEventChanges(event)).toBe(true);
    expect(data.recommended_values.name).toBe('Original');
    expect(data.recommended_values.tickets.length).toBe(2);
    const undo = { action_type: 'modify_event_recommendation', label: 'Update Changes' };
    expect(page.eventActionLabel(undo)).toBe('Undo Changes');
    page.actionEvent(undo, event);
    expect(event['name']).toBe('Original');
    expect((event['tickets'] as unknown[]).length).toBe(2);
    expect(page.hasEventChanges(event)).toBe(false);
  });
});

describe('Outreach recommendation Undo', () => {
  it('restores all recommendation edits, keeps source intact, and submits current or restored state', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const data = { result: { duration_weeks: 6, email_count: 4, social_post_count: 2, recommendation: 'Original summary', donor_groups: [{group_id:'a',selected:true},{group_id:'b',selected:true}], social_platforms:[{platform:'facebook',selected:true}], sms:{count:2}, emails:[{title:'Launch'},{title:'Update'}] } };
    const value = page.outreachValues(data);
    const original = JSON.stringify(value);
    expect(page.hasEventChanges(value)).toBe(false);
    const edits = [
      () => (value['donor_groups'] as any[])[0].selected = false,
      () => value['duration_weeks'] = 4,
      () => (value['emails'] as any[])[0].title = 'Edited',
      () => (value['emails'] as any[]).pop(),
      () => (value['emails'] as any[]).push({title:'New'}),
      () => (value['social_platforms'] as any[])[0].selected = false,
      () => (value['sms'] as any).count = 3,
      () => value['recommendation'] = 'Edited summary',
    ];
    for (const edit of edits) { edit(); expect(page.hasEventChanges(value)).toBe(true); page.undoEventChanges(value); expect(JSON.stringify(value)).toBe(original); expect(page.hasEventChanges(value)).toBe(false); }
    const send = vi.spyOn(page, 'actionEvent').mockImplementation(() => {});
    value['duration_weeks'] = 4;
    page.submitOutreachAction({action_type:'generate_outreach_assets'}, value);
    expect((send.mock.calls[0][0]['payload'] as any).outreach_recommendation.duration_weeks).toBe(4);
    page.undoEventChanges(value);
    page.submitOutreachAction({action_type:'generate_outreach_assets'}, value);
    expect((send.mock.calls[1][0]['payload'] as any).outreach_recommendation.duration_weeks).toBe(6);
    expect(JSON.stringify(data.result)).toBe(original);
    const resumed = page.outreachValues(JSON.parse(JSON.stringify(data)));
    resumed['email_count'] = 2; page.undoEventChanges(resumed);
    expect(JSON.stringify(resumed)).toBe(original);
    expect(page.allOutreachGroupsSelected(resumed['donor_groups'] as any[])).toBe(true);
  });
});

describe('Outreach assets review', () => {
  it('restores edited, disabled and deleted assets and emits only selected current assets', async () => {
    // Install this suite's confirmation mock before loading the shared helper.
    // Angular test chunks can otherwise retain another suite's popup factory.
    vi.resetModules();
    const { OutreachAssetsComponent } = await import('./outreach-assets.component');
    TestBed.configureTestingModule({providers:[provideHttpClient()]});
    const card=TestBed.runInInjectionContext(()=>new OutreachAssetsComponent());
    card.data={result:{emails:[{asset_id:'one',subject:'Launch',body:'Original',week_number:1,approved:true},{asset_id:'two',subject:'Update',body:'Update body',week_number:2,approved:true}],tasks:[{asset_id:'one',approved:true,day_number:1},{asset_id:'two',approved:true,day_number:2}],actions:[{action_type:'schedule_outreach_tasks',payload:{}}]}};
    card.ngOnChanges();expect(card.dirty).toBe(false);
    card.edit(card.items('emails')[0],'emails');card.editValue.content='Edited';card.editValue.week_number=3;card.saveEdit();
    card.toggle(card.items('emails')[1],false);
    const emitted=vi.spyOn(card.schedule,'emit');card.submit();
    expect(emitted.mock.calls[0]![0]!['payload'].crm_outreach_assets).toHaveLength(1);
    expect(emitted.mock.calls[0]![0]!['payload'].crm_outreach_assets[0].body).toBe('Edited');
    expect(card.dirty).toBe(true);
    answerConfirmation(true);await card.remove('emails',card.items('emails')[0]);expect(card.count).toBe(0);expect(card.validation).toBeTruthy();
    card.undo();expect(card.count).toBe(2);expect(card.items('emails')[0].body).toBe('Original');expect(card.dirty).toBe(false);
    card.scheduled=true;card.ngOnChanges();card.toggle(card.items('emails')[0],false);expect(card.count).toBe(2);card.submit();expect(emitted).toHaveBeenCalledTimes(1);
  });
});

function answerConfirmation(accepted: boolean): void {
  vi.mocked(DialogUtility.confirm).mockImplementation((options: any) => {
    queueMicrotask(() => accepted ? options.okButton.click() : options.cancelButton.click());
    return { hide: vi.fn(), destroy: vi.fn() } as any;
  });
}


describe('Campaign inline Update and Cancel', () => {
  function setup() {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const campaign = page.campaignValues({ result: { name: 'Campaign', story: 'Story', goal_amount: 100,
      donation_tiers: [{ amount: 25, description: 'Support', frequency: 'onetime' }] } });
    return { page, campaign };
  }
  it('refreshes after one confirmed deletion without submitting to the API', async () => {
    const { page, campaign } = setup();
    const revision = page.campaignEditRevision();
    const action = vi.spyOn(page, 'actionEvent').mockImplementation(() => {});
    const tier = page.campaignTiers(campaign, 'onetime')[0];
    answerConfirmation(false);
    await page.deleteCampaignTier(campaign, tier);
    expect(page.campaignTiers(campaign, 'onetime')).toHaveLength(1);
    expect(page.campaignEditRevision()).toBe(revision);
    answerConfirmation(true);
    await page.deleteCampaignTier(campaign, tier);
    expect(page.campaignTiers(campaign, 'onetime')).toHaveLength(0);
    expect(page.campaignEditRevision()).toBe(revision + 1);
    expect(action).not.toHaveBeenCalled();
    page.undoEventChanges(campaign);
    expect(page.campaignTiers(campaign, 'onetime')).toHaveLength(1);
  });
  it('stages detail changes, cancels without mutation and commits only on Update', () => {
    const { page, campaign } = setup();
    page.openCampaignDetails(campaign);
    page.campaignDetailDraft['name'] = 'Cancelled';
    page.cancelCampaignDetails();
    expect(campaign['name']).toBe('Campaign');
    page.openCampaignDetails(campaign);
    page.campaignDetailDraft['name'] = 'Updated';
    const action = vi.spyOn(page, 'actionEvent').mockImplementation(() => {});
    page.submitCampaignAction({ action_type: 'generate_campaign_draft' }, campaign);
    expect(action).not.toHaveBeenCalled();
    page.saveCampaignDetails();
    expect(campaign['name']).toBe('Updated');
    page.submitCampaignAction({ action_type: 'generate_campaign_draft' }, campaign);
    expect(action).toHaveBeenCalledOnce();
  });
  it('cancels tier edits and preserves frequency and metadata on Update', () => {
    const { page, campaign } = setup();
    const tier = page.campaignTiers(campaign, 'onetime')[0]!;
    tier['id'] = 'tier-1';
    page.openCampaignTier(campaign, tier);
    page.campaignTierForm.patchValue({ amount: 50 });
    page.cancelCampaignTier();
    expect(tier['amount']).toBe(25);
    page.openCampaignTier(campaign, tier);
    page.campaignTierForm.patchValue({ amount: 75 });
    page.saveCampaignTier();
    expect(tier).toMatchObject({ amount: 75, frequency: 'onetime', id: 'tier-1' });
    expect(page.campaignTierVisible()).toBe(false);
  });
});


describe('Outreach popup edits', () => {
  it('stages nested selections, discards Cancel, validates Update and blocks submission while editing', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const value = { duration_weeks: 2, email_count: 1, donor_groups: [{ selected: true, group_name: 'Supporters' }] };
    const submit = vi.spyOn(page, 'actionEvent').mockImplementation(() => {});
    page.openOutreachEditor(value);
    (page.outreachEditDraft['donor_groups'] as any[])[0].selected = false;
    page.submitOutreachAction({}, value);
    expect(submit).not.toHaveBeenCalled();
    page.saveOutreachEditor();
    expect(page.outreachEditVisible()).toBe(true);
    expect(value.donor_groups[0].selected).toBe(true);
    page.cancelOutreachEditor();
    expect(value.duration_weeks).toBe(2);
    page.openOutreachEditor(value);
    page.outreachEditDraft['duration_weeks'] = 4;
    page.saveOutreachEditor();
    expect(page.outreachEditVisible()).toBe(false);
    expect(value.duration_weeks).toBe(4);
  });
});


describe('Campaign outreach donor selector', () => {
  function setup(count = 20) {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const selector = TestBed.runInInjectionContext(() => new OutreachDonorSelectorComponent());
    const response = { result: { duration_weeks: 8, email_count: 4, donor_groups:
      Array.from({ length: count }, (_, index) => ({ group_id: `group-${index}`,
        group_name: `Donor ${index}`, selected: index === 0 })) } };
    const outreach = page.outreachValues(response);
    selector.donorGroups = outreach['donor_groups'];
    selector.selectionChange.subscribe(event => page.selectOutreachGroups(event.groups, event));
    return { page, selector, outreach, response };
  }

  it('keeps canonical selection through searches and filters; bulk selection includes hidden groups', () => {
    const { selector } = setup(500);
    expect(selector.partiallySelected()).toBe(true);
    selector.setSearch('DONOR 499');
    expect(selector.visible().length).toBe(1);
    selector.select(selector.visible(), true);
    expect(selector.selected().length).toBe(2);
    selector.filter.set('unselected');
    expect(selector.visible()).toEqual([]);
    selector.select(selector.groups(), true);
    expect(selector.selected().length).toBe(500);
    expect(selector.allSelected()).toBe(true);
    expect(selector.partiallySelected()).toBe(false);
    selector.setSearch('');
    selector.filter.set('selected');
    expect(selector.visible().length).toBe(500);
    selector.select(selector.groups(), false);
    expect(selector.selected()).toEqual([]);
  });

  it('retains IDs, flags and other settings in the existing draft payload and restores Undo', () => {
    const { selector, page, outreach, response } = setup();
    selector.select([selector.groups()[1]], true);
    const action = vi.spyOn(page, 'actionEvent').mockImplementation(() => {});
    page.submitOutreachAction({ action_type: 'generate_outreach_assets', payload: { existing: 'keep' } }, outreach);
    expect(action).toHaveBeenCalledWith(expect.objectContaining({ payload: expect.objectContaining({
      existing: 'keep', outreach_recommendation: expect.objectContaining({ duration_weeks: 8,
        donor_groups: expect.arrayContaining([expect.objectContaining({ group_id: 'group-1', selected: true })]) })
    }) }), outreach['donor_groups']);
    expect(response.result.donor_groups[1].selected).toBe(false);
    page.undoEventChanges(outreach);
    selector.donorGroups = outreach['donor_groups'];
    expect(selector.selected().length).toBe(1);
  });

  it('stages popup selection and supports Cancel and Update without losing recommendation selection', () => {
    const { selector, page, outreach } = setup();
    page.openOutreachEditor(outreach);
    selector.donorGroups = page.outreachEditDraft['donor_groups'];
    selector.select(selector.groups(), true);
    page.cancelOutreachEditor();
    selector.donorGroups = outreach['donor_groups'];
    expect(selector.selected().length).toBe(1);
    page.openOutreachEditor(outreach);
    selector.donorGroups = page.outreachEditDraft['donor_groups'];
    selector.select(selector.groups(), true);
    page.saveOutreachEditor();
    selector.donorGroups = outreach['donor_groups'];
    expect(selector.selected().length).toBe(20);
  });

  it('handles no groups, one group, unavailable counts and blocked interaction', () => {
    const { selector } = setup(0);
    expect(selector.allSelected()).toBe(false);
    expect(selector.hasEstimates()).toBe(false);
    expect(selector.selectedEstimate()).toBeNull();
    selector.donorGroups = [{ group_id: 'one', selected: true, estimated_recipient_count: 12 }];
    expect(selector.allSelected()).toBe(true);
    expect(selector.selectedEstimate()).toBe(12);
    selector.loading = true;
    selector.select(selector.groups(), false);
    expect(selector.selected().length).toBe(1);
    selector.loading = false;
    selector.disabled = true;
    selector.select(selector.groups(), false);
    expect(selector.selected().length).toBe(1);
    selector.donorGroups = [{ selected: true, estimated_recipient_count: 12 }, { selected: true }];
    expect(selector.hasEstimates()).toBe(true);
    expect(selector.selectedEstimate()).toBeNull();
  });
});


describe('Outreach draft response compatibility', () => {
  it('renders fresh and restored draft variants through the same asset review without changing payloads', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const assets = { emails: [{ asset_id: 'email-1', subject: 'Thank you', approved: false }],
      social_posts: [], tasks: [], actions: [{ action_type: 'schedule_outreach_tasks',
        payload: { journey_instance_id: 'journey-1', resource_id: 'campaign-1', crm_donor_groups: ['group-1'] } }] };
    for (const type of ['outreach_draft', 'outreach_draft_review']) {
      for (const key of ['draft', 'result']) {
        const block = { type, data: { [key]: assets, parameters: { resource_type: 'campaign' } } };
        const [normalized] = page.normalizedBlocks({ blocks: [block] });
        expect(normalized.type).toBe('outreach_assets');
        expect(normalized.data?.['result']).toBe(assets);
        expect(page.normalizedBlocks({ blocks: [block] })[0]).toBe(normalized);
        expect(block.type).toBe(type);
        const restored = page.normalizedBlocks({ content: JSON.stringify({ blocks: [block] }) })[0];
        expect(restored.type).toBe('outreach_assets');
        expect(restored.data?.['result']).toEqual(assets);
      }
    }
    for (const type of ['outreach_assets', 'outreach_schedule', 'outreach_schedule_failed']) {
      const block = { type, data: { result: assets } };
      expect(page.normalizedBlocks({ blocks: [block] })[0]).toBe(block);
    }
  });
});


describe('Outreach donor count columns', () => {
  it('shows actual counts, preserves unavailable values and labels overlapping group totals', () => {
    const selector = TestBed.runInInjectionContext(() => new OutreachDonorSelectorComponent());
    selector.donorGroups = [
      { selected: true, contact_count: 4, email_eligible_count: 2, sms_eligible_count: 1 },
      { selected: true, contact_count: 3, email_eligible_count: 1, sms_eligible_count: null }
    ];
    expect(selector.metrics().map(metric => metric.label)).toEqual(['Contacts', 'Email Eligible', 'SMS Eligible']);
    expect(selector.selectedTotal('contact_count')).toBe(7);
    expect(selector.selectedTotal('email_eligible_count')).toBe(3);
    expect(selector.selectedTotal('sms_eligible_count')).toBeNull();
    selector.donorGroups = [{ selected: true, contact_count: 0, email_eligible_count: 0, sms_eligible_count: 0 }];
    expect(selector.selectedTotal('contact_count')).toBe(0);
  });
});


describe('Outreach channel identity', () => {
  for (const channel of ['campaign', 'event', 'raffle', 'auction', 'class']) {
    it(`keeps ${channel} outreach attached to its saved resource`, () => {
      TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
      const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
      page.messages.set([{ blocks: [{ type: 'campaign_publish_success', data: { result: { name: 'Older campaign' } } }] }] as any);
      const summary = page.outreachCampaignSummary({ parameters: { source_type: channel, source_name: 'Saved resource', source_id: 'saved-id' } });
      expect(summary['resource_type']).toBe(channel);
      expect(summary['resource_name']).toBe('Saved resource');
      expect(summary['source_id']).toBe('saved-id');
    });
  }
});

describe('Class image progress', () => {
  it('releases journey actions while the image continues processing', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    page.messages.set([{ role: 'assistant', session_id: 'class-session', isloading: true }]);
    page.isLoading.set(true);
    const background = vi.spyOn(page as any, 'pollWorkshopImages').mockImplementation(() => {});
    vi.spyOn((page as any).ai, 'getSessionStatus').mockReturnValue(of({
      session_state: 'processing', blocks: [{ type: 'workshop_recommendation', data: {
        result: { recommendation_id: 'class-rec', image_status: 'pending', recommended_values: { name: 'Money Smart' } },
      } }],
    }));
    (page as any).pollStatus({}, 'class-session', false, false);
    expect(page.isLoading()).toBe(false);
    expect(page.messages()[0].isloading).toBe(false);
    expect(background).toHaveBeenCalledWith({}, 'class-session', 0);
  });
});


describe('Journey request recovery', () => {
  function createPage() {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    page.isLoading.set(true);
    page.messages.set([{ role: 'assistant', session_id: 'pending', isloading: true }]);
    (page as any).pendingRequest = { session: {}, sessionId: 'pending', fromJourney: true, refreshSchedule: false };
    return page;
  }
  it('stops on an intake failure and preserves the form for correction', () => {
    const page = createPage();
    page.journeyStep.set(3);
    vi.spyOn((page as any).ai, 'getSessionStatus').mockReturnValue(of({ session_state: 'failed', blocks: [{ type: 'error', data: { text: 'Schedule is invalid' } }] }));
    (page as any).pollStatus({}, 'pending', true, false);
    expect(page.isLoading()).toBe(false);
    expect(page.journeyStep()).toBe(2);
    expect(page.statusMessage()).toBe('Schedule is invalid');
    expect(page.canCheckRequest()).toBe(false);
  });
  it('pauses prolonged polling and checks the same request without resubmitting', () => {
    const page = createPage();
    (page as any).requestStartedAt = Date.now() - 121000;
    const status = vi.spyOn((page as any).ai, 'getSessionStatus').mockReturnValue(of({ session_state: 'processing', blocks: [] }));
    const create = vi.spyOn((page as any).ai, 'createSession');
    (page as any).pollStatus({}, 'pending', true, false);
    expect(page.isLoading()).toBe(false);
    expect(page.canCheckRequest()).toBe(true);
    expect(page.messages()[0].isloading).toBe(false);
    status.mockReturnValue(of({ session_state: 'failed', blocks: [] }));
    page.checkRequestStatus();
    expect(status).toHaveBeenLastCalledWith({}, 'pending');
    expect(create).not.toHaveBeenCalled();
  });
  it('reports a connection problem as unconfirmed, not a failed server job', () => {
    const page = createPage();
    vi.spyOn((page as any).ai, 'getSessionStatus').mockReturnValue(throwError(() => new Error('offline')));
    (page as any).pollStatus({}, 'pending', true, false);
    expect(page.canCheckRequest()).toBe(true);
    expect(page.statusMessage()).toContain('may still be working');
    expect(page.messages()[0].state).toBe('status_unconfirmed');
  });
});


describe('Shared recommendation additions', () => {
  for (const kind of ['ticket', 'sponsorship'] as const) {
    it(`stages, validates, cancels and saves a new event ${kind}`, () => {
      TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
      const card = TestBed.runInInjectionContext(() => new EventRecommendationComponent());
      const key = kind === 'ticket' ? 'tickets' : 'sponsorships';
      card.event = { name: 'Gala', [key]: [] };
      card.addEventItem(kind);
      card.saveEventEditor();
      expect(card.event[key]).toEqual([]);
      expect(card.eventEditVisible()).toBe(true);
      card.eventEditForm.patchValue({ name: 'New item', description: 'Details', price: 25 });
      card.closeEventEditor();
      expect(card.event[key]).toEqual([]);
      card.addEventItem(kind);
      card.eventEditForm.patchValue({ name: 'New item', description: 'Details', price: 25 });
      card.saveEventEditor();
      expect(card.event[key]).toEqual([expect.objectContaining({ name: 'New item', price: 25 })]);
      expect(card.eventEditVisible()).toBe(false);
      card.busy = true;
      card.addEventItem(kind);
      expect(card.eventEditVisible()).toBe(false);
    });
  }
  for (const frequency of ['onetime', 'weekly', 'bi-weekly', '1st and 16th', 'monthly', 'annually']) {
    it(`adds a ${frequency} campaign tier without changing existing tiers`, () => {
      TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
      const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
      const existing = { name: 'Original', amount: 10, description: 'Original', frequency: 'onetime' };
      const campaign = { donation_tiers: [existing] };
      page.openCampaignTier(campaign, undefined, frequency);
      page.campaignTierForm.patchValue({ name: 'New', amount: 25, description: 'New giving option' });
      page.cancelCampaignTier();
      expect(campaign.donation_tiers).toEqual([existing]);
      page.openCampaignTier(campaign, undefined, frequency);
      page.campaignTierForm.patchValue({ name: 'New', amount: 25, description: 'New giving option' });
      page.saveCampaignTier();
      expect(campaign.donation_tiers).toEqual([existing, expect.objectContaining({ frequency, amount: 25 })]);
      expect(campaign).toMatchObject({
        giving_model: frequency === 'onetime' ? 'one_time' : 'both',
        supports_recurring: frequency !== 'onetime',
      });
    });
  }
});


describe('Campaign requested-image guard', () => {
  it('allows draft creation while pending, blocks only Publish, and releases after display or failure', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const campaign = { recommendation_id: 'rec', image_status: 'pending' };
    const publish = { action_type: 'publish_campaign' };
    expect(page.campaignPublishBlocked({ action_type: 'generate_campaign_draft' }, campaign)).toBe(false);
    expect(page.campaignPublishBlocked(publish, campaign)).toBe(true);
    page.setCampaignImageReady(campaign, true);
    expect(page.campaignPublishBlocked(publish, campaign)).toBe(false);
    page.setCampaignImageReady(campaign, false);
    campaign.image_status = 'failed';
    expect(page.campaignPublishBlocked(publish, campaign)).toBe(false);
    expect(page.campaignPublishBlocked(publish, { generate_images: false })).toBe(false);
  });
  it('retains image request metadata from draft extracted parameters', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const value = page.campaignValues({ draft: { name: 'Draft', extracted_parameters: { recommendation_id: 'rec', image_status: 'pending' } } });
    expect(value['recommendation_id']).toBe('rec');
    expect(page.campaignPublishBlocked({ action_type: 'publish_campaign' }, value)).toBe(true);
  });
});

describe('Event Journey publication availability', () => {
  for (const actionType of ['publish_event', 'generate_event_draft', 'approve_event_draft']) {
    it(`uses explicit availability only for ${actionType}`, () => {
      TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
      const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
      vi.spyOn(page as any, 'requireSession').mockReturnValue({ account_id: 'org' });
      const send = vi.spyOn(page as any, 'sendRequest').mockImplementation(() => {});
      const payload = { event_id: 'event-1' };
      page.actionEvent({ action_type: actionType, payload });
      const request = send.mock.calls[0][1] as any;
      expect(request.action_payload.event_id).toBe('event-1');
      expect(request.action_payload.guided_make_available).toBe(actionType === 'publish_event' ? true : undefined);
      expect(payload).toEqual({ event_id: 'event-1' });
    });
  }
});


describe('Campaign cards restored from conversation content', () => {
  const original = {
    name: 'Original campaign', story: 'Original story', headline: 'Original headline',
    goal_amount: 1000, end_date: '2026-12-01',
    donation_tiers: [{ amount: 25, description: 'Original giving option', frequency: 'onetime' }],
  };

  function setup(type: string) {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const message = { content: JSON.stringify({ blocks: [{ type, data: { result: original } }] }) };
    const values = () => page.campaignValues(page.normalizedBlocks(message)[0].data);
    return { page, message, values };
  }

  for (const type of ['campaign_recommendation', 'campaign_draft_review']) {
    it(type + ' retains saved details and tiers across renders and submits them', () => {
      const { page, message, values } = setup(type);
      const sourceContent = message.content;
      const action = vi.spyOn(page, 'actionEvent');
      page.openCampaignDetails(values());
      Object.assign(page.campaignDetailDraft, {
        name: 'Updated campaign', story: 'Updated story', headline: 'Updated headline',
        goal_amount: 2500, end_date: '2026-12-15',
      });
      page.saveCampaignDetails();
      expect(values()).toMatchObject({ name: 'Updated campaign', goal_amount: 2500,
        story: 'Updated story', headline: 'Updated headline', end_date: '2026-12-15' });
      const tier = page.arrayData(values()['donation_tiers'])[0];
      page.openCampaignTier(values(), tier);
      page.campaignTierForm.setValue({ name: 'Supporter', amount: 75, description: 'Updated giving option' });
      page.saveCampaignTier();
      expect(values()['donation_tiers']).toEqual([
        expect.objectContaining({ amount: 75, description: 'Updated giving option' }),
      ]);
      expect(action).not.toHaveBeenCalled();
      vi.spyOn(page as any, 'requireSession').mockReturnValue({ accountId: 'org-1', organizationId: 'org-1', accountType: 'organization' });
      const send = vi.spyOn(page as any, 'sendRequest').mockImplementation(() => {});
      page.submitCampaignAction({ action_type: type === 'campaign_recommendation' ? 'generate_campaign_draft' : 'publish_campaign',
        payload: { journey_instance_id: 'journey-1' } }, values());
      expect(send).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({
        action_payload: expect.objectContaining({ journey_instance_id: 'journey-1',
          goal_amount: 2500, name: 'Updated campaign', story: 'Updated story',
          donation_tiers: [expect.objectContaining({ amount: 75 })] }),
      }), false, false);
      expect(message.content).toBe(sourceContent);
      page.undoEventChanges(values());
      expect(values()).toMatchObject(original);
      expect(page.hasEventChanges(values())).toBe(false);
    });

    it(type + ' discards cancelled edits and accepts a new server response', () => {
      const { page, message, values } = setup(type);
      page.openCampaignDetails(values());
      page.campaignDetailDraft['goal_amount'] = 9999;
      page.cancelCampaignDetails();
      expect(values()['goal_amount']).toBe(1000);
      message.content = JSON.stringify({ blocks: [{ type, data: { result: { ...original, goal_amount: 4000 } } }] });
      expect(values()['goal_amount']).toBe(4000);
      expect(page.hasEventChanges(values())).toBe(false);
      const separateMessage = { content: message.content };
      expect(page.campaignValues(page.normalizedBlocks(separateMessage)[0].data)).not.toBe(values());
      const structured = { ...message, blocks: [{ type, data: { result: { ...original, goal_amount: 5000 } } }] };
      expect(page.campaignValues(page.normalizedBlocks(structured)[0].data)['goal_amount']).toBe(5000);
    });
  }
});


describe('Campaign calendar dates', () => {
  it('keeps the selected day in the editor and serialized action payload', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    expect(page.campaignEndDate({ end_date: '2026-12-20' })).toEqual(new Date(2026, 11, 20));
    page.setCampaignEndDate(new Date(2026, 11, 20));
    expect(page.campaignDetailDraft).toEqual({ end_date: '2026-12-20', deadline: '2026-12-20' });
    expect(JSON.parse(JSON.stringify(page.campaignDetailDraft))['end_date']).toBe('2026-12-20');
    page.setCampaignEndDate(null);
    expect(page.campaignDetailDraft['end_date']).toBe('');
  });
});

describe('Campaign saved journey snapshots', () => {
  it('shares the latest persisted card across recommendation and draft, isolating other journeys', () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const page = TestBed.runInInjectionContext(() => new AiAssistantPage());
    const recommendation = { journey_instance_id: 'one', result: { name: 'Old', goal_amount: 1000 } };
    const draft = { journey_instance_id: 'one', result: { name: 'Saved', story: 'Saved story', goal_amount: 2750, donation_tiers: [{ amount: 25, description: 'Supplies', frequency: 'onetime' }] } };
    const other = { journey_instance_id: 'two', result: { name: 'Other', goal_amount: 50 } };
    page.messages.set([{ blocks: [{ type: 'campaign_recommendation', data: recommendation },
      { type: 'campaign_recommendation', data: other }, { type: 'campaign_draft_review', data: draft }] }]);
    expect(page.campaignValues(recommendation)).toBe(page.campaignValues(draft));
    expect(page.campaignValues(recommendation)['goal_amount']).toBe(2750);
    expect(page.campaignValues(other)['goal_amount']).toBe(50);
    const submit = vi.spyOn(page, 'submitCampaignAction').mockImplementation(() => {});
    page.openCampaignDetails(page.campaignValues(draft));
    page.campaignDetailDraft['goal_amount'] = 3200;
    page.saveCampaignDetails();
    expect(page.campaignValues(recommendation)['goal_amount']).toBe(3200);
    expect(submit).not.toHaveBeenCalled();
    const refreshed = { journey_instance_id: 'one', result: { name: 'Saved', goal_amount: 3200 } };
    page.messages.set([...page.messages(), { blocks: [{ type: 'campaign_draft_review', data: refreshed }] }]);
    expect(page.campaignValues(recommendation)['goal_amount']).toBe(3200);
    expect(page.hasEventChanges(page.campaignValues(recommendation))).toBe(false);
    page.openCampaignDetails(page.campaignValues(draft));
    page.campaignDetailDraft['goal_amount'] = 9999;
    page.cancelCampaignDetails();
    expect(submit).not.toHaveBeenCalled();
    expect(page.campaignValues(recommendation)['goal_amount']).toBe(3200);
  });
});


describe('Shared journey email editor persistence', () => {
  async function setup() {
    localStorage.clear();
    const { OutreachAssetsComponent } = await import('./outreach-assets.component');
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    const card = TestBed.runInInjectionContext(() => new OutreachAssetsComponent());
    vi.spyOn(card, 'editorEnabled', 'get').mockReturnValue(true);
    const { newEmailBlock } = await import('../../shared/email-builder/email-document');
    const document = { schemaVersion: 1, previewText: '', blocks: [{ ...newEmailBlock('text'), text: 'Editable draft' }] };
    card.data = { result: { emails: [{ asset_id: 'email-a', subject: 'Appeal', body: 'Original body', editor_json: JSON.stringify(document), editor_revision: 4, week_number: 1 }], tasks: [{ asset_id: 'email-a', day_number: 1 }], actions: [{ action_type: 'schedule_outreach_tasks', payload: { journey_instance_id: 'journey-a' } }] } };
    card.ngOnChanges();
    return card;
  }
  it('opens plain text directly as a detached email draft', async () => {
    const card = await setup();
    const item = card.items('emails')[0];
    delete item.editor_json;
    card.edit(item, 'emails');
    expect(card.editDocument!.blocks[0].text).toBe('Original body');
    card.editDocument!.blocks[0].text = 'Discard this';
    card.cancelEdit();
    expect(item.body).toBe('Original body');
    expect(item.editor_json).toBeUndefined();
    card.edit(item, 'emails');
    const emit = vi.spyOn(card.schedule, 'emit');
    card.saveEdit();
    expect(emit).not.toHaveBeenCalled();
    expect(item.editor_converted_plain_text).toBe(true);
  });
  it('stages edits locally and sends the original revision only on approval', async () => {
    const card = await setup();
    const item = card.items('emails')[0]; card.edit(item, 'emails');
    card.editDocument!.blocks[0].text = 'Manual revision';
    const emit = vi.spyOn(card.schedule, 'emit'); card.saveEdit();
    expect(emit).not.toHaveBeenCalled();
    expect(item.editor_revision).toBe(4); expect(item.editor_staged).toBe(true);
    expect(JSON.parse(item.editor_json).blocks[0].text).toBe('Manual revision');
    expect(item.body).toBe('Original body'); card.toggle(item, true); expect(card.validation).toBe('');
    card.submit();
    expect(emit).toHaveBeenCalledTimes(1);
    expect(emit.mock.calls[0]![0]!['payload'].crm_outreach_assets[0]).toMatchObject({ editor_revision: 4, editor_staged: true, editor_json: item.editor_json });
  });
  it('allows a saved visual email to be selected for scheduling', async () => {
    const card = await setup();
    card.toggle(card.items('emails')[0], true);
    expect(card.validation).toBe('');
  });
  it('discards visual edits on Cancel and reopens the saved document without changing the asset', async () => {
    const card = await setup();
    const item = card.items('emails')[0];
    item.body = '<p>Saved email</p>';
    const saved = JSON.stringify(card.working);
    const emit = vi.spyOn(card.schedule, 'emit');
    const persist = vi.spyOn(card, 'persist');
    card.edit(item, 'emails');
    card.editDocument!.blocks[0].text = 'Discard this change';
    card.editValue.subject = 'Discard this subject';
    card.cancelEdit();
    expect(JSON.stringify(card.working)).toBe(saved);
    expect(card.editDocument).toBeNull();
    expect(card.editing).toBeNull();
    expect(emit).not.toHaveBeenCalled();
    expect(persist).not.toHaveBeenCalled();
    expect(card.isHtmlEmail(item)).toBe(true);
    card.edit(item, 'emails');
    expect(card.editDocument!.blocks[0].text).toBe('Editable draft');
    expect(card.editValue.subject).toBe('Appeal');
  });
  it('does not fall back to destructive HTML editing for an unsupported document', async () => {
    const card = await setup(); const item = card.items('emails')[0];
    item.editor_json = '{"schemaVersion":99,"blocks":[]}'; card.edit(item, 'emails');
    const emit = vi.spyOn(card.schedule, 'emit'); card.editValue.content = 'Overwrite'; card.saveEdit();
    expect(card.editError).toContain('Original content is preserved'); expect(item.body).toBe('Original body'); expect(emit).not.toHaveBeenCalled();
  });
  it('does not submit structured drafts when the organization feature is disabled', async () => {
    const card = await setup(); vi.spyOn(card, 'editorEnabled', 'get').mockReturnValue(false);
    card.edit(card.items('emails')[0], 'emails'); const emit = vi.spyOn(card.schedule, 'emit'); card.saveEdit();
    expect(emit).not.toHaveBeenCalled(); expect(card.items('emails')[0].editor_pending).toBeUndefined();
  });
});


describe('SMS outreach Journey review', () => {
  async function setupSms() {
    localStorage.clear();
    const { OutreachAssetsComponent } = await import('./outreach-assets.component');
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([])] });
    const card = TestBed.runInInjectionContext(() => new OutreachAssetsComponent());
    card.data = { result: { sms_messages: [{ asset_id: 'sms-a', body: 'Original SMS', week_number: 1, day_number: 2, donor_groups: ['group-a'] }],
      tasks: [{ asset_id: 'sms-a', task_type: 'send_sms', day_number: 2, title: 'Send SMS' }],
      actions: [{ action_type: 'schedule_outreach_tasks', payload: { journey_instance_id: 'journey-a' } }] } };
    card.ngOnChanges();
    return card;
  }
  it('edits and submits an SMS-only plan with the persisted audience and day', async () => {
    const card = await setupSms();
    const item = card.items('sms_messages')[0];
    card.edit(item, 'sms_messages');
    card.editValue.content = 'Updated SMS';
    card.editValue.day_number = 4;
    card.saveEdit();
    expect(item.body).toBe('Updated SMS');
    expect(card.validation).toBe('');
    const emit = vi.spyOn(card.schedule, 'emit');
    card.submit();
    expect(emit).toHaveBeenCalledWith(expect.objectContaining({ payload: expect.objectContaining({
      crm_outreach_assets: [], sms_messages: [expect.objectContaining({ body: 'Updated SMS', day_number: 4, task_type: 'send_sms', asset_type: 'sms', donor_groups: ['group-a'] })]
    }) }));
  });
  it('discards canceled SMS edits and blocks an empty selection', async () => {
    const card = await setupSms();
    const item = card.items('sms_messages')[0];
    card.edit(item, 'sms_messages'); card.editValue.content = 'Discard me'; card.editing = null;
    expect(item.body).toBe('Original SMS');
    card.toggleItem(item, { checked: false });
    expect(card.validation).toContain('Select at least one');
  });
  it('blocks oversized SMS bodies', async () => {
    const card = await setupSms(); card.items('sms_messages')[0].body = 'x'.repeat(1601);
    expect(card.validation).not.toBe('');
  });
});
describe('Social outreach Journey scheduling', () => {
  async function setupSocial(platform = 'facebook') {
    localStorage.clear();
    const { OutreachAssetsComponent } = await import('./outreach-assets.component');
    const { CrmOutreachService } = await import('../crm/crm-outreach.service');
    const { AuthSessionService } = await import('../../core/auth/auth-session.service');
    let session: any = { organizationId: 'org', accountId: 'staff', accountType: 'staff' };
    const api = {
      getSocialConnections: vi.fn(() => of({ social_connections: [
        { social_connection_id: 'connection', platform, status: 'connected', display_name: 'Nonprofit account' },
        { social_connection_id: 'disconnected', platform, status: 'disconnected' },
        { social_connection_id: 'wrong-platform', platform: 'unknown', status: 'connected' },
      ] })),
      getSocialConnection: vi.fn(() => of({ facebook_pages: [{ ID: 'page', Name: 'Nonprofit Page' }], linkedin_pages: [{ ID: 'page', Name: 'Nonprofit Page' }] })),
    };
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideRouter([]),
      { provide: CrmOutreachService, useValue: api }, { provide: AuthSessionService, useValue: { session: () => session } }] });
    const card = TestBed.runInInjectionContext(() => new OutreachAssetsComponent());
    card.data = { result: { social_posts: [{ asset_id: 'social-a', platform, content: 'Support our neighbors', week_number: 1, day_number: 2 }],
      tasks: [{ asset_id: 'social-a', task_type: 'social_post', day_number: 2 }],
      actions: [{ action_type: 'schedule_outreach_tasks', payload: { journey_instance_id: 'journey-a' } }] } };
    card.ngOnChanges();
    return { card, api, switchOrganization: () => { session = { ...session, organizationId: 'other' }; } };
  }
  it('loads the nonprofit accounts and Pages and submits a social-only schedule', async () => {
    const { card, api } = await setupSocial();
    card.edit(card.items('social_posts')[0], 'social_posts');
    await vi.waitFor(() => expect(card.socialLoading).toBe(false));
    expect(api.getSocialConnections).toHaveBeenCalledWith('org');
    expect(api.getSocialConnection).toHaveBeenCalledWith('org', 'connection');
    expect(card.socialConnections.map(item => item.id)).toEqual(['connection']);
    card.editValue.content = 'Approved post'; card.editValue.day_number = 4; card.saveEdit();
    expect(card.editError).toBe('');
    expect(card.validation).toBe('');
    const emit = vi.spyOn(card.schedule, 'emit'); card.submit();
    expect(emit).toHaveBeenCalledWith(expect.objectContaining({ payload: expect.objectContaining({
      crm_outreach_assets: [], sms_messages: [], social_posts: [expect.objectContaining({ content: 'Approved post',
        connection_id: 'connection', page_id: 'page', day_number: 4, platform: 'facebook', approved: true })]
    }) }));
  });
  it('requires an account, a Page for Facebook, and an image for Instagram', async () => {
    const { card } = await setupSocial();
    const post = card.items('social_posts')[0];
    expect(card.validation).toContain('connected nonprofit account');
    post.connection_id = 'connection'; expect(card.validation).toContain('Page');
    post.page_id = 'page'; expect(card.validation).toBe('');
    post.platform = 'instagram'; expect(card.validation).not.toBe('');
    post.image_url = 'https://example.org/image.jpg'; expect(card.validation).toBe('');
    post.platform = 'tiktok'; expect(card.validation).toContain('privacy consent');
  });
  it('blocks saving when account lookup fails', async () => {
    const { card, api } = await setupSocial();
    api.getSocialConnections.mockReturnValue(throwError(() => new Error('unavailable')));
    card.edit(card.items('social_posts')[0], 'social_posts');
    await vi.waitFor(() => expect(card.socialError).toContain('could not be loaded'));
    card.saveEdit(); expect(card.editing).not.toBeNull();
    expect(card.items('social_posts')[0].connection_id).toBeUndefined();
  });
  it('discards a late connection response after the organization changes', async () => {
    const { Subject } = await import('rxjs');
    const { card, api, switchOrganization } = await setupSocial();
    const response = new Subject<any>(); api.getSocialConnections.mockReturnValue(response);
    card.edit(card.items('social_posts')[0], 'social_posts'); switchOrganization();
    response.next({ social_connections: [{ social_connection_id: 'old-account', platform: 'facebook', status: 'connected' }] });
    await vi.waitFor(() => expect(card.socialLoading).toBe(false));
    expect(card.socialConnections).toEqual([]);
  });
  it('discards a late Page response when the selected account is cleared', async () => {
    const { Subject } = await import('rxjs');
    const { card, api } = await setupSocial();
    const response = new Subject<any>(); api.getSocialConnection.mockReturnValue(response);
    card.edit(card.items('social_posts')[0], 'social_posts');
    await vi.waitFor(() => expect(api.getSocialConnection).toHaveBeenCalled());
    card.editValue.connection_id = ''; await card.loadSocialPages();
    response.next({ facebook_pages: [{ ID: 'stale-page', Name: 'Old Page' }] });
    await Promise.resolve();
    expect(card.socialPages).toEqual([]); expect(card.editValue.page_id).toBe('');
    card.saveEdit(); expect(card.editing).not.toBeNull();
  });
  it('ignores a late response after closing the editor', async () => {
    const { Subject } = await import('rxjs');
    const { card, api } = await setupSocial();
    const response = new Subject<any>(); api.getSocialConnections.mockReturnValue(response);
    card.edit(card.items('social_posts')[0], 'social_posts'); card.editing = null;
    response.next({ social_connections: [{ social_connection_id: 'late', platform: 'facebook', status: 'connected' }] });
    await Promise.resolve(); expect(card.socialConnections).toEqual([]);
  });
});
