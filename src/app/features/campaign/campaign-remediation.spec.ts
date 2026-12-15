import { MyAccountService } from '../my-account/my-account.service';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, Subject } from 'rxjs';
import { CampaignEditPage } from './campaign-edit.page';
import { CampaignService } from './campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);

// The embedded captain imports DialogModule; mock its vendor package as well.
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () =>
    new Proxy({}, { has: () => true, get: (_, name) => (name === 'then' ? undefined : class {}) }),
);

describe('Spreadsheet campaign workflow fixes', () => {
  const service = {
    generateCampaignRecommendation: vi.fn(),
    getCampaignRecommendationStatus: vi.fn(),
    getCampaignInfo: vi.fn(),
    createCampaign: vi.fn(),
    updateCampaign: vi.fn(),
  };
  let page: CampaignEditPage;
  beforeEach(() => {
    vi.resetAllMocks();
    service.getCampaignInfo.mockReturnValue(of({}));
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'campaign', children: [] }]),
        { provide: MyAccountService, useValue: { getProfile: () => of({ types: [] }) } },
        { provide: CampaignService, useValue: service },
        {
          provide: AuthSessionService,
          useValue: {
            session: signal({
              accountType: 'organization',
              accountId: 'organization',
              organizationId: 'organization',
            }),
          },
        },
      ],
    });
    page = TestBed.runInInjectionContext(() => new CampaignEditPage());
    TestBed.tick();
  });
  afterEach(() => vi.useRealTimers());

  it('shows required follow-up fields and submits answers against the same recommendation', async () => {
    vi.useFakeTimers();
    service.generateCampaignRecommendation.mockReturnValue(of({ recommendation_id: 'rec' }));
    service.getCampaignRecommendationStatus.mockReturnValueOnce(of({ recommendation_result: {
      status: 'needs_input', recommendation_ready: false, ui: { fields: [{ name: 'audience', required: true }] },
    } })).mockReturnValue(of({ recommendation_result: { status: 'generated', image_status: 'failed', recommended_values: { name: 'Ready', description: 'Story', goal_amount: 100 } } }));
    page.campaignForm.controls.campaign_ai_input.setValue('Provide food for families in our community who need nutritious meals every day');
    page.generateAiRecommendation();
    await vi.advanceTimersByTimeAsync(0);
    expect(page.requestedDetails()).not.toBeNull();
    expect(page.currentCampaignStep()).toBe(1);
    expect(page.aiRecommendationLoading()).toBe(false);
    page.requiredDetails = { values: () => ({ audience: 'Local families' }) } as any;
    page.generateAiRecommendation();
    expect(service.generateCampaignRecommendation.mock.calls[1][1]).toMatchObject({ recommendation_id: 'rec', existing_values: { audience: 'Local families' } });
    await vi.advanceTimersByTimeAsync(0);
    expect(page.currentCampaignStep()).toBe(2);
    expect(page.requestedDetails()).toBeNull();
  });
  it('defaults details on and hides Pledge for a wildlife campaign', () => {
    expect(page.campaignForm.controls.show_details.value).toBe(true);
    page.campaignForm.patchValue({ name: 'Animal longevity', description: 'Research and conservation', pledge_future_donation: true });
    expect(page.showPledge).toBe(false);
    expect((page as any).toCampaignDetails(false).call_to_action_buttons.pledge_future_donation).toBe(false);
  });
  it('allows Pledge for religious campaigns or organizations', () => {
    page.campaignForm.patchValue({ name: 'Church building fund' });
    expect(page.showPledge).toBe(true);
    page.campaignForm.patchValue({ name: 'Food pantry' });
    page.religiousOrganization.set(true);
    expect(page.showPledge).toBe(true);
  });
  it.each([
    { model: 'one_time', frequencies: ['onetime'] },
    { model: 'recurring', frequencies: ['monthly'] },
    { model: 'both', frequencies: ['onetime', 'monthly'] },
  ])('preserves $model giving configuration when editing a published campaign', ({ model, frequencies }) => {
    const tiers = frequencies.map((frequency, index) => ({
      name: 'Food box', frequency, amount: index ? 50 : 25, description: 'Family meals', display_order: index,
    }));
    vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    const existing = {
      name: 'Food Drive',
      description: 'Feed families',
      giving_model: model,
      show_campaign: true,
      donation_tiers: structuredClone(tiers),
      has_target_goal: false,
    };
    (page as unknown as { applyCampaign: (campaign: object) => void }).applyCampaign(existing);
    page.campaignId.set('existing');
    service.updateCampaign.mockReturnValue(of({ campaign_id: 'existing' }));
    page.saveCampaign(false);
    expect(service.updateCampaign).toHaveBeenCalledWith(
      expect.anything(),
      'existing',
      expect.objectContaining({ giving_model: model, donation_tiers: tiers, show_campaign: true }),
    );
  });

  it('uses the source generation contract, polls until ready, and preserves generated image and giving fields', async () => {
    vi.useFakeTimers();
    service.generateCampaignRecommendation.mockReturnValue(
      of({ recommendation_id: 'recommendation' }),
    );
    service.getCampaignRecommendationStatus
      .mockReturnValueOnce(of({ recommendation_result: null }))
      .mockReturnValueOnce(
        of({
          recommendation_result: {
            status: 'generated',
            image_status: 'completed',
            recommended_values: {
              campaign_name: 'Food Drive',
              description: 'Feed families',
              tagline: 'Give food',
              goal_amount: 1000,
              giving_model: 'one_time',
              donation_tiers: [25],
            },
            images: [
              { image_uri: 's3://campaign/image.png', image_url: 'https://example.org/image.png' },
            ],
          },
        }),
      );
    page.campaignForm.controls.campaign_ai_input.setValue(
      'Provide food for families in our community who need nutritious meals every day',
    );
    page.generateAiRecommendation();
    expect(service.generateCampaignRecommendation).toHaveBeenCalledWith(
      'organization',
      expect.objectContaining({
        channel: 'campaign',
        cause_statement: 'Provide food for families in our community who need nutritious meals every day',
        generate_images: true,
      }),
    );
    await vi.advanceTimersByTimeAsync(0);
    expect(page.aiCampaignDataReady()).toBe(false);
    await vi.advanceTimersByTimeAsync(3000);
    expect(page.campaignForm.controls.name.value).toBe('Food Drive');
    expect(page.imagePreview()).toBe('https://example.org/image.png');
    expect(page.currentCampaignStep()).toBe(2);
    expect(page.aiRecommendationLoading()).toBe(false);
    expect(page.publishImagePending()).toBe(true);
    const loadedImage = { naturalWidth: 1024, getAttribute: () => page.imagePreview() };
    page.campaignImageLoaded({ target: loadedImage } as unknown as Event);
    expect(page.publishImagePending()).toBe(false);
    service.createCampaign.mockReturnValue(of({ campaign_id: 'created' }));
    page.saveCampaign(true);
    expect(service.createCampaign).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        image_uri: 's3://campaign/image.png',
        giving_model: 'one_time',
        donation_tiers: [25],
        show_campaign: true,
      }),
    );
  });

  it.each([false, true])('advances before images and preserves edits (image removed: %s)', async remove => {
    vi.useFakeTimers();
    service.generateCampaignRecommendation.mockReturnValue(of({ recommendation_id: 'image-later' }));
    const recommendation = { status: 'generated', recommended_values: { name: 'Food drive', description: 'Feed families' } };
    service.getCampaignRecommendationStatus
      .mockReturnValueOnce(of({ recommendation_result: { ...recommendation, image_status: 'processing', images: [] } }))
      .mockReturnValueOnce(of({ recommendation_result: { ...recommendation, image_status: 'generated', images: [{ image_url: 'https://example.org/later.png', image_uri: 's3://campaign/later.png' }] } }));
    page.campaignForm.controls.campaign_ai_input.setValue('Provide food for families in our community who need nutritious meals every day');
    page.generateAiRecommendation();
    await vi.advanceTimersByTimeAsync(0);
    expect(page.currentCampaignStep()).toBe(2);
    expect(page.aiRecommendationLoading()).toBe(false);
    expect(page.imagePreview()).toBe(page.defaultCampaignImage);
    page.campaignForm.controls.name.setValue('My edited campaign');
    if (remove) page.removeImage();
    await vi.advanceTimersByTimeAsync(3000);
    expect(page.campaignForm.controls.name.value).toBe('My edited campaign');
    expect(page.imagePreview()).toBe(remove ? '' : 'https://example.org/later.png');
  });

  it('saves an end-date update with a zero amount when the target goal is off', () => {
    page.ngOnInit();
    page.campaignId.set('existing-campaign');
    page.campaignForm.patchValue({
      name: 'Campaign', tagline: 'Help our community', description: 'Campaign story',
      campaign_ai_input: 'Provide food for families in our community who need nutritious meals every day',
      has_target_goal: false, goal_amount: 0, has_target_timeframe: true,
      start_date: new Date(2026, 7, 14), end_date: new Date(2027, 5, 30),
    });
    service.updateCampaign.mockReturnValue(of({ success: true }));
    expect(page.campaignForm.valid).toBe(true);
    page.saveCampaign(true);
    expect(service.updateCampaign).toHaveBeenCalledWith(
      expect.anything(), 'existing-campaign',
      expect.objectContaining({ has_target_goal: false, goal_amount: 0, end_date: '6/30/2027' }),
    );
  });

  it('requires a positive amount only while the target goal is enabled', () => {
    page.ngOnInit();
    const controls = page.campaignForm.controls;
    controls.goal_amount.setValue(0);
    controls.has_target_goal.setValue(true);
    expect(controls.goal_amount.invalid).toBe(true);
    controls.has_target_goal.setValue(false);
    expect(controls.goal_amount.valid).toBe(true);
    controls.has_target_goal.setValue(true);
    expect(controls.goal_amount.invalid).toBe(true);
    controls.goal_amount.setValue(null);
    expect(controls.goal_amount.hasError('required')).toBe(true);
    controls.goal_amount.setValue(100);
    expect(controls.goal_amount.valid).toBe(true);
  });
  it('saves selected giving model, matching buttons and edited tiers without losing descriptions', () => {
    page.generatedDonationTiers = [
      { amount: 25, frequency: 'onetime', description: 'Immediate support', display_order: 1 },
      { amount: 10, frequency: 'monthly', description: 'Ongoing support', display_order: 1 },
    ];
    page.selectGivingModel('recurring');
    page.updateGivingAmount({ index: 1, amount: 15 });
    const recurring = (page as any).toCampaignDetails(false);
    expect(recurring.giving_model).toBe('recurring');
    expect(recurring.call_to_action_buttons).toEqual(expect.objectContaining({ give_now: false, recurring_donation: true }));
    expect(recurring.donation_tiers).toEqual([{ amount: 15, frequency: 'monthly', description: 'Ongoing support', display_order: 1 }]);
    page.selectGivingModel('both');
    expect((page as any).toCampaignDetails(false).donation_tiers).toHaveLength(2);
    page.campaignForm.patchValue({ give_now: false, recurring_donation: false });
    expect((page as any).toCampaignDetails(false).call_to_action_buttons).toEqual(expect.objectContaining({ give_now: false, recurring_donation: false }));
  });

  it.each([0, -1, 25.50, null])('blocks invalid suggested amount %s before saving', amount => {
    page.generatedDonationTiers = [{ amount, frequency: 'onetime' }];
    page.selectGivingModel('one_time');
    page.saveCampaign(false);
    expect(service.createCampaign).not.toHaveBeenCalled();
  });

  it.each(['placeholder', 'loading', 'failed'])('blocks pending images and permits failed-image fallback: %s', state => {
    page.campaignForm.patchValue({ name: 'Campaign', tagline: 'Help our community', description: 'Campaign story', goal_amount: 1000, campaign_ai_input: 'Provide food for families in our community who need nutritious meals every day' });
    page.requiresRecommendationImage.set(true);
    page.imagePreview.set(state === 'placeholder' ? page.defaultCampaignImage : 'https://example.org/pending.png');
    if (state === 'failed') page.campaignImageFailed();
    (page as any).imageRecommendationId = 'recommendation-image';
    service.createCampaign.mockReturnValue(of({ campaign_id: 'published' }));
    page.saveCampaign(true);
    if (state !== 'failed') {
      expect(service.createCampaign).not.toHaveBeenCalled();
      return;
    }
    expect(service.createCampaign).toHaveBeenCalledTimes(1);
    expect(service.createCampaign.mock.calls[0][1]).toMatchObject({ show_campaign: true, recommendation_id: 'recommendation-image' });
    expect(page.campaignPublished()).toBe(true);
  });

  it('reports generation failures and restores retry', async () => {
    vi.useFakeTimers();
    service.generateCampaignRecommendation.mockReturnValue(
      of({ recommendation_id: 'recommendation' }),
    );
    service.getCampaignRecommendationStatus.mockReturnValue(
      of({ success: false, message: 'Generation failed' }),
    );
    page.campaignForm.controls.campaign_ai_input.setValue(
      'Provide food for families in our community who need nutritious meals every day',
    );
    page.generateAiRecommendation();
    await vi.advanceTimersByTimeAsync(0);
    expect(page.aiRecommendationLoading()).toBe(false);
    expect(page.aiCampaignDataReady()).toBe(false);
    expect(page.aiRecommendationMessage()).toContain('Generation failed');
  });

  it('does not request recommendations for a purpose below 30 trimmed characters', () => {
    page.campaignForm.controls.campaign_ai_input.setValue('  ' + 'x'.repeat(29) + '  ');
    page.generateAiRecommendation();
    expect(service.generateCampaignRecommendation).not.toHaveBeenCalled();
  });

  it('returns to purpose without losing recommended details and cannot leave while saving', () => {
    page.currentCampaignStep.set(2);
    page.campaignForm.controls.name.setValue('Recommended campaign');
    page.saving.set(true);
    page.backCampaignStep();
    expect(page.currentCampaignStep()).toBe(2);
    page.saving.set(false);
    page.backCampaignStep();
    expect(page.currentCampaignStep()).toBe(1);
    expect(page.campaignForm.controls.name.value).toBe('Recommended campaign');
    page.currentCampaignStep.set(3);
    page.backCampaignStep();
    expect(page.currentCampaignStep()).toBe(3);
  });

  it('saves a draft only once and accepts the source id response', () => {
    const response = new Subject<Record<string, unknown>>();
    service.createCampaign.mockReturnValue(response);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    page.saveCampaign(false);
    page.saveCampaign(false);
    expect(service.createCampaign).toHaveBeenCalledTimes(1);
    response.next({ id: 'saved-draft' });
    response.complete();
    expect(page.campaignId()).toBe('saved-draft');
    expect(page.saving()).toBe(false);
    expect(navigate).not.toHaveBeenCalled();
    expect(page.guidedSavedOnly()).toBe(true);
    expect(page.campaignPublished()).toBe(true);
  });

  it('retains Expert Mode Save navigation', () => {
    page.setCampaignMode(true);
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    (page as any).handleSaveSuccess({ id: 'expert-draft' }, false);
    expect(navigate).toHaveBeenCalledWith(['/campaign']);
    expect(page.campaignPublished()).toBe(false);
  });

  it('preserves intake descriptions, intervals, payment options and selected bank', () => {
    const access = page as unknown as {
      patchIntakeSettings(settings: Record<string, unknown>): void;
      intakePayload(): Record<string, unknown>;
    };
    const settings = {
      predefined_amounts: [{ amount: 25, description: 'A meal' }],
      campaign_bank_account: { id: 'bank' },
      recurring_frequencies: ['onetime', 'monthly'],
      default_frequency: 'monthly',
      recommended_frequency: 'monthly',
      button_label: 'give',
      allow_crypto_payment: true,
      allow_paypal_commerce_paypal_payment: true,
      allow_tracking_code: true,
      tracking_code: { label: 'Team', code_list: ['ONE'] },
    };
    access.patchIntakeSettings(settings);
    page.intakeForm.controls.backgroundColor.setValue('#ffffff');
    expect(access.intakePayload()).toMatchObject(settings);
  });
  it.each([
    { info: { tiny_url_code: 'saved123' }, expected: 'https://tinyurl.gogiveanywhere.com/saved123' },
    { info: {}, expected: 'https://example.com/full' },
  ])('publishes a new campaign with the resolved link $expected', ({ info, expected }) => {
    service.getCampaignInfo.mockReturnValue(of(info));
    (page as any).handleSaveSuccess({ campaign_id: 'created', campaign_url: 'https://example.com/full' }, true);
    expect(service.getCampaignInfo).toHaveBeenCalledWith('created');
    expect(page.publicCampaignUrl()).toBe(expected);
  });

  it('returns to management on update without resolving another creation link', () => {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    page.campaignId.set('existing');
    (page as any).handleSaveSuccess({ campaign_id: 'existing' }, true);
    expect(navigate).toHaveBeenCalledWith(['/campaign']);
    expect(service.getCampaignInfo).not.toHaveBeenCalled();
  });

  it('guided Save creates a private campaign and displays the saved completion', () => {
    page.campaignForm.controls.show_campaign.setValue(true);
    expect((page as any).toCampaignDetails(false).show_campaign).toBe(false);
    expect((page as any).toCampaignDetails(true).show_campaign).toBe(true);
    (page as any).handleSaveSuccess({ campaign_id: 'saved' }, false);
    expect(page.guidedSavedOnly()).toBe(true);
    expect(page.campaignPublished()).toBe(true);
    expect(page.currentCampaignStep()).toBe(3);
  });
  it('Undo restores the generated campaign and giving tiers after multiple edits', () => {
    page.campaignForm.patchValue({ name: 'Original', description: 'Story' });
    page.generatedDonationTiers = [{ amount: 25, frequency: 'monthly' }];
    (page as any).undoGuidedRecommendationChanges = (page as any).captureGuidedCampaignState();
    page.campaignForm.patchValue({ name: 'Changed' });
    page.updateGivingAmount({ index: 0, amount: 99 });
    page.undoGuidedCampaignChanges();
    expect(page.campaignForm.controls.name.value).toBe('Original');
    expect(page.generatedDonationTiers[0]).toMatchObject({ amount: 25 });
  });
  it('stages recommendation details and restores values and tiers on Cancel', () => {
    page.campaignForm.patchValue({ name: 'Original', description: 'Original story' });
    page.generatedDonationTiers = [{ amount: 25, frequency: 'onetime', description: 'Meals' }];
    page.openGuidedCampaignDetails();
    page.campaignForm.patchValue({ name: 'Changed', description: 'Changed story' });
    page.updateGivingAmount({ index: 0, amount: 50 });
    page.cancelGuidedCampaignDetails();
    expect(page.campaignForm.controls.name.value).toBe('Original');
    expect(page.campaignForm.controls.description.value).toBe('Original story');
    expect(page.generatedDonationTiers[0]).toMatchObject({ amount: 25 });
  });
  it('keeps generated artwork arriving during a canceled details edit', () => {
    page.openGuidedCampaignDetails();
    page.campaignForm.patchValue({ image_uri: 'https://example.org/generated.png' });
    page.imagePreview.set('https://example.org/generated.png');
    page.cancelGuidedCampaignDetails();
    expect(page.campaignForm.controls.image_uri.value).toBe('https://example.org/generated.png');
    expect(page.imagePreview()).toBe('https://example.org/generated.png');
  });
  it('updates giving card text and amounts without losing frequency or accepting decimals', () => {
    page.generatedDonationTiers = [{ amount: 25, frequency: 'onetime', description: 'Meals' }];
    page.openGuidedCampaignTier({ source_index: 0, amount: 25, description: 'Meals' });
    page.guidedTierForm.patchValue({ amount: 25.5 });
    page.saveGuidedCampaignTier();
    expect(page.guidedTierEditing()).toBe(true);
    expect(page.generatedDonationTiers[0]).toMatchObject({ amount: 25 });
    page.guidedTierForm.patchValue({ amount: 50, description: 'Feeds two families' });
    page.saveGuidedCampaignTier();
    expect(page.guidedTierEditing()).toBe(false);
    expect(page.generatedDonationTiers[0]).toMatchObject({ amount: 50, frequency: 'onetime', description: 'Feeds two families' });
  });
  it('adds one-time giving to a recurring campaign and preserves its monthly tiers', () => {
    page.selectGivingModel('recurring');
    page.generatedDonationTiers = [{ amount: 25, frequency: 'monthly', description: 'Monthly' }];
    page.openGuidedCampaignTier(undefined, 'onetime');
    expect(page.generatedDonationTiers).toHaveLength(1);
    page.guidedTierForm.patchValue({ name: 'One-time', amount: 50, description: 'Meals' });
    page.saveGuidedCampaignTier();
    expect(page.generatedDonationTiers).toEqual([
      expect.objectContaining({ amount: 25, frequency: 'monthly' }),
      expect.objectContaining({ amount: 50, frequency: 'onetime' }),
    ]);
    expect(page.givingModel).toBe('both');
  });
  it('maps existing numeric tiers into the shared card without changing stored values', () => {
    page.generatedDonationTiers = [25, 50];
    expect(page.guidedCampaignCard['donation_tiers']).toEqual([
      { amount: 25, frequency: 'onetime', source_index: 0 },
      { amount: 50, frequency: 'onetime', source_index: 1 },
    ]);
    expect(page.generatedDonationTiers).toEqual([25, 50]);
  });

  const intervals = ['onetime', 'weekly', 'bi-weekly', '1st and 16th', 'monthly', 'annually', 'daily', 'quarterly'];
  it.each(intervals)('retains %s intake tiers when a campaign is edited', interval => {
    const amounts = [
      { id: 'small', amount: 15, description: 'Second', display_order: 1 },
      { id: 'large', amount: 80, description: 'First', display_order: 0 },
    ];
    (page as any).applyCampaign({ giving_model: 'both' });
    (page as any).intakeWorkflow.normalize({
      recurring_frequencies: [interval],
      interval_configurations: [{ interval, amounts }],
    });
    const expected = [amounts[1], amounts[0]].map(item => ({ ...item, frequency: interval }));
    expect((page as any).toCampaignDetails(false)).toMatchObject({
      giving_model: interval === 'onetime' ? 'one_time' : 'recurring', donation_tiers: expected,
    });
    expect(page.guidedCampaignCard['donation_tiers']).toEqual(
      expected.map((item, source_index) => ({ ...item, source_index })),
    );
  });

  it('filters mixed tiers without renumbering the guided edits or discarding hidden amounts', () => {
    const tiers = intervals.map((frequency, i) => ({ frequency, amount: i + 10 }));
    page.generatedDonationTiers = tiers;
    page.selectGivingModel('recurring');
    expect((page as any).toCampaignDetails(false).donation_tiers).toEqual(tiers.slice(1));
    expect(page.guidedCampaignCard['donation_tiers']).toEqual(
      tiers.slice(1).map((tier, i) => ({ ...tier, source_index: i + 1 })),
    );
    page.selectGivingModel('one_time');
    expect((page as any).toCampaignDetails(false).donation_tiers).toEqual([tiers[0]]);
    page.selectGivingModel('both');
    expect((page as any).toCampaignDetails(false).donation_tiers).toEqual(tiers);
  });

  for (const intakeFirst of [true, false]) {
    it(`loads saved giving options regardless of response order (intake first: ${intakeFirst})`, () => {
      const intake = { intake_settings: { recurring_frequencies: ['onetime', 'monthly'],
        predefined_amounts: [{ amount: 35, description: 'Meals' }, { amount: 15, description: 'Monthly meals', frequency: 'monthly' }] } };
      if (intakeFirst) (page as any).intakeWorkflow.normalize(intake);
      (page as any).applyCampaign({ name: 'Saved campaign' });
      if (!intakeFirst) (page as any).intakeWorkflow.normalize(intake);
      expect(page.givingModel).toBe('both');
      expect(page.generatedDonationTiers).toEqual([
        { amount: 35, description: 'Meals', frequency: 'onetime' },
        { amount: 15, description: 'Monthly meals', frequency: 'monthly' },
      ]);
    });
  }
  it('restores recurring-only intake and preserves it in the campaign update payload', () => {
    (page as any).applyCampaign({ name: 'Saved' });
    (page as any).intakeWorkflow.normalize({ recurring_frequencies: ['monthly'], predefined_amounts: [{ amount: 20, frequency: 'monthly' }] });
    expect(page.givingModel).toBe('recurring');
    expect(page.campaignForm.controls.give_now.value).toBe(false);
    expect((page as any).toCampaignDetails(false)).toMatchObject({ giving_model: 'recurring', donation_tiers: [{ amount: 20, frequency: 'monthly' }] });
  });
  it('uses intake amounts instead of stale AI campaign tiers', () => {
    (page as any).applyCampaign({ giving_model: 'one_time', donation_tiers: [{ amount: 75, frequency: 'onetime' }] });
    (page as any).intakeWorkflow.normalize({ recurring_frequencies: ['monthly'], predefined_amounts: [{ amount: 20, frequency: 'monthly' }] });
    expect(page.givingModel).toBe('recurring');
    expect(page.generatedDonationTiers).toEqual([{ amount: 20, frequency: 'monthly' }]);
  });
  for (const intakeFirst of [true, false]) {
    it(`uses saved intake interval amounts and order over AI tiers (intake first: ${intakeFirst})`, () => {
      const intake = { recurring_frequencies: ['onetime', 'monthly'], interval_configurations: [
        { interval: 'onetime', amounts: [
          { id: 'b', amount: 100, description: 'Second', display_order: 1 },
          { id: 'a', amount: 25, description: 'First', display_order: 0 },
        ] },
        { interval: 'monthly', amounts: [{ id: 'm', amount: 10, description: 'Monthly', display_order: 0 }] },
        { interval: 'weekly', amounts: [{ id: 'w', amount: 5, display_order: 0 }] },
      ] };
      if (intakeFirst) (page as any).intakeWorkflow.normalize(intake);
      (page as any).applyCampaign({ giving_model: 'both', donation_tiers: [{ amount: 999, frequency: 'onetime' }] });
      if (!intakeFirst) (page as any).intakeWorkflow.normalize(intake);
      expect(page.generatedDonationTiers).toEqual([
        { id: 'a', amount: 25, description: 'First', display_order: 0, frequency: 'onetime' },
        { id: 'b', amount: 100, description: 'Second', display_order: 1, frequency: 'onetime' },
        { id: 'm', amount: 10, description: 'Monthly', display_order: 0, frequency: 'monthly' },
      ]);
      expect((page as any).toCampaignDetails(false).donation_tiers).toEqual(page.generatedDonationTiers);
    });
  }
  it('keeps custom-only intake empty instead of resurrecting AI amounts', () => {
    (page as any).applyCampaign({ giving_model: 'both', donation_tiers: [25, 50] });
    (page as any).intakeWorkflow.normalize({ recurring_frequencies: ['onetime'],
      interval_configurations: [{ interval: 'onetime', amounts: [], allow_custom_amount: true }] });
    expect(page.generatedDonationTiers).toEqual([]);
  });
  it('does not overwrite giving edits when intake finishes loading', () => {
    (page as any).applyCampaign({ name: 'Saved' });
    page.selectGivingModel('one_time');
    page.generatedDonationTiers = [{ amount: 90, frequency: 'onetime' }];
    (page as any).intakeWorkflow.normalize({ recurring_frequencies: ['monthly'], predefined_amounts: [{ amount: 20, frequency: 'monthly' }] });
    expect(page.givingModel).toBe('one_time');
    expect(page.generatedDonationTiers).toEqual([{ amount: 90, frequency: 'onetime' }]);
  });


  it('sends null dates when the target timeframe is disabled', () => {
    page.ngOnInit();
    page.campaignId.set('existing-campaign');
    page.campaignForm.patchValue({ name: 'Campaign', tagline: 'Help our community', description: 'Campaign story',
      campaign_ai_input: 'Provide food for families in our community who need nutritious meals every day',
      has_target_goal: false, goal_amount: 0, has_target_timeframe: false, start_date: null, end_date: null });
    service.updateCampaign.mockReturnValue(of({ success: true }));
    page.saveCampaign(true);
    expect(service.updateCampaign).toHaveBeenCalledWith(expect.anything(), 'existing-campaign',
      expect.objectContaining({ start_date: null, end_date: null }));
  });

});
