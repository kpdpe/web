import { SaveNoticeService } from '../../shared/ui/save-notice.service';
import { GuidedDetailsRequired } from '../../shared/ui/guided-required-details';
import { EventGuidedCreationService } from './event-guided-creation.service';
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { EventEditPage } from './event-edit.page';
import { EventService } from './event.service';
import { CampaignService } from '../campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
describe('Create Event compatibility', () => {
  const save = vi.fn((_request: object) => of({ event_id: 'new-event' }));
  const navigate = vi.fn();
  const recommend = vi.fn(() => of({ recommended_values: { name: 'Community Dinner', description: 'Support local families' } }));
  const publish = vi.fn(() => of({ event_id: 'published-event' }));
  let page: EventEditPage;
  beforeEach(() => {
    save.mockClear();
    navigate.mockClear();
    recommend.mockClear();
    publish.mockClear();
    TestBed.configureTestingModule({
      providers: [
        { provide: EventGuidedCreationService, useValue: { recommend, publish } },
        { provide: EventService, useValue: { saveOrganizationEvent: save, getOrganizationEventDetails: vi.fn(() => of({ event_end_datetime: "0001-01-01T00:00:00", recurring_end_datetime: "0001-01-01T00:00:00" })) } },
        { provide: CampaignService, useValue: {} },
        {
          provide: AuthSessionService,
          useValue: {
            session: () => ({
              accountType: 'staff',
              accountId: 'staff-1',
              organizationId: 'org-1',
            }),
          },
        },
        { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({}) } } },
        { provide: Router, useValue: { navigate } },
      ],
    });
    page = TestBed.runInInjectionContext(() => new EventEditPage());
    page.eventForm.patchValue({
      name: 'Event',
      description: 'Description',
      campaign_id: 'campaign-1',
      location_name: 'Venue',
      street_1: '123 Main St',
      city: 'Irvine',
      state: 'CA',
      postal_code: '92620',
      event_start_date: new Date(2030, 0, 1),
      event_start_time: new Date(2030, 0, 1, 12),
      event_end_date: new Date(2030, 0, 1),
      event_end_time: new Date(2030, 0, 1, 14),
    });
  });
  it('stays on Step 1 for required fields, blocks incomplete answers, then advances in place', () => {
    const data = { ui: { fields: [{ name: 'event_type', required: true, options: [{ label: 'Gala', value: 'gala' }] }] } };
    recommend.mockReturnValueOnce(throwError(() => new GuidedDetailsRequired(data)));
    page.eventPurpose.setValue('Host a community dinner to raise funds for local families in need.');
    page.startEventRecommendation();
    expect(page.requestedDetails()).toBe(data);
    expect(page.recommendationStep()).toBe(1);
    expect(page.startingRecommendation()).toBe(false);
    page.requiredDetails = { values: () => null } as any;
    page.startEventRecommendation();
    expect(recommend).toHaveBeenCalledTimes(1);
    page.requiredDetails = { values: () => ({ event_type: 'gala' }) } as any;
    page.startEventRecommendation();
    expect(recommend).toHaveBeenLastCalledWith(expect.anything(), page.eventPurpose.value, { event_type: 'gala' });
    expect(page.recommendationStep()).toBe(2);
    expect(navigate).not.toHaveBeenCalled();
  });
  it('blocks Publish when a requested Event image has not been displayed', () => {
    page.eventRecommendation.set({ name: 'Gala', description: 'Support', event_date: '2030-01-01', event_location: 'Hall', recommendation_id: 'rec', image_status: 'pending' });
    page.publishEventRecommendation();
    expect(publish).not.toHaveBeenCalled();
    expect(page.eventImagePending).toBe(true);
    page.eventImageReady.set(true);
    page.publishEventRecommendation();
    expect(publish).toHaveBeenCalledOnce();
  });
  it('generates on the Event page and advances to editable Step 2 without navigation', () => {
    expect(page.expertMode.value).toBe(false);
    const purpose = 'Host a community dinner to raise funds for local families in need.';
    page.eventPurpose.setValue(purpose);
    page.startEventRecommendation();
    expect(recommend).toHaveBeenCalledWith(expect.objectContaining({ organizationId: 'org-1' }), purpose, {});
    expect(navigate).not.toHaveBeenCalled();
    expect(page.recommendationStep()).toBe(2);
    expect(page.eventRecommendation()?.['name']).toBe('Community Dinner');
    expect(page.startingRecommendation()).toBe(false);
  });
  it('publishes the edited recommendation in place without saving a manual draft', () => {
    page.eventRecommendation.set({ name: 'Edited Dinner', description: 'Support families', event_date: '2030-12-01T18:00', event_location: 'Town Hall' });
    page.publishEventRecommendation();
    expect(publish).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ name: 'Edited Dinner' }));
    expect(save).not.toHaveBeenCalled();
    expect(navigate).not.toHaveBeenCalled();
    expect(page.publishedEvent()).toEqual({ event_id: 'published-event' });
    page.publishEventRecommendation();
    expect(publish).toHaveBeenCalledTimes(1);
  });
  it('does not start a journey for a short purpose or an existing event', async () => {
    page.eventPurpose.setValue('Dinner');
    await page.startEventRecommendation();
    expect(navigate).not.toHaveBeenCalled();
    expect(page.recommendationMessage()).toContain('Tell us more about your event');
    expect(page.recommendationMessage()).toContain('10 words');
    expect(recommend).not.toHaveBeenCalled();
    page.eventId = 'existing-event';
    page.eventPurpose.setValue('Host a community dinner to raise funds for local families in need.');
    await page.startEventRecommendation();
    expect(navigate).not.toHaveBeenCalled();
  });
  it('provides every control required by the shared address fields and saves the country', () => {
    for (const field of ['location_name', 'street_1', 'street_2', 'city', 'state', 'postal_code', 'country_code']) {
      expect(page.eventForm.get(field)).not.toBeNull();
    }
    expect(page.eventForm.controls.country_code.value).toBe('US');
    page.saveEvent();
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ location: expect.objectContaining({ country_code: 'US' }) }));
  });
  it('saves an event without any sponsorship packages', () => {
    page.saveEvent();
    expect(save).toHaveBeenCalledTimes(1);
    expect(save.mock.calls[0][0]).toMatchObject({
      owner_account_id: 'org-1',
      recurring_settings: { frequency: 'onetime' },
      require_additional_info: false,
    });
    expect(save.mock.calls[0][0]).not.toHaveProperty('sponsorship_package');
    expect(navigate).toHaveBeenCalledWith(['/event'], { queryParams: {} });
    expect(TestBed.inject(SaveNoticeService).notice()?.type).toBe('success');
  });
  it('uses persisted event ID before configuring packages', () => {
    page.saveEvent(true);
    expect(page.eventId).toBe('new-event');
    expect(navigate).toHaveBeenCalledWith(['/event/edit', 'new-event'], {
      queryParams: { section: 'sponsorshippackages' },
      replaceUrl: true,
    });
  });
  it('blocks invalid date ranges before API calls', () => {
    page.eventForm.patchValue({ event_end_time: new Date(2030, 0, 1, 10) });
    page.saveEvent();
    expect(save).not.toHaveBeenCalled();
  });

  it('sends raw image base64 while retaining a data URL for preview', async () => {
    page.clickUpload(new File(['image-bytes'], 'logo.png', { type: 'image/png' }));
    await vi.waitFor(() =>
      expect(page.previewUrl()).toBe('data:image/png;base64,aW1hZ2UtYnl0ZXM='),
    );
    page.saveEvent();
    expect(save.mock.calls[0][0]).toMatchObject({ base64_image: 'aW1hZ2UtYnl0ZXM=' });
  });
  it('matches Web create fields and omits edit-only and redundant identity fields', () => {
    page.saveEvent();
    const request = save.mock.calls[0][0];
    expect(request).not.toHaveProperty('account_id');
    expect(request).not.toHaveProperty('organization_id');
    expect(request).not.toHaveProperty('event_id');
    expect(request).not.toHaveProperty('delete_image');
    expect(request).toMatchObject({ location: { street_2: null } });
  });
  it('shows server validation feedback and retains the form after a rejected save', () => {
    save.mockReturnValueOnce(throwError(() => ({ error: { Message: 'Invalid image data' } })));
    page.saveEvent();
    expect(page.statusMessage()).toBe('Invalid image data');
    expect(page.saving()).toBe(false);
    expect(page.eventForm.controls.name.value).toBe('Event');
    expect(navigate).not.toHaveBeenCalled();
  });

  it('retains the generated S3 URI through detail loading and an edit save', () => {
    const update = vi.fn(() => of({ event_id: 'saved-event' }));
    const service = TestBed.inject(EventService) as unknown as Record<string, unknown>;
    service['updateOrganizationEvent'] = update;
    service['getOrganizationEventDetails'] = () =>
      of({
        event: {
          event_id: 'saved-event',
          image_uri: 's3://generated-assets/event.png',
          image_url: 'https://preview.example/event.png',
          name: 'Event',
          description: 'Description',
          campaign_id: 'campaign-1',
          location_name: 'Venue',
          location: { street_1: '123 Main St', city: 'Irvine', state: 'CA', postal_code: '92620' },
          event_datetime: '2030-01-01T12:00:00Z',
          event_end_datetime: '2030-01-01T14:00:00Z',
        },
      });
    const route = TestBed.inject(ActivatedRoute);
    Object.defineProperty(route.snapshot, 'paramMap', { value: convertToParamMap({ eventid: 'saved-event' }), configurable: true });
    page.ngOnInit();
    expect(page.previewUrl()).toBe('https://preview.example/event.png');
    page.saveEvent();
    expect(update).toHaveBeenCalledTimes(1);
    const payload = update.mock.calls[0] as unknown as [string, Record<string, unknown>];
    expect(payload[1]['image_uri']).toBe('s3://generated-assets/event.png');
    expect(payload[1]['base64_image']).toBeUndefined();
    expect(payload[1]['image_url']).toBeUndefined();
  });
  it('shows required-field feedback without sending an invalid save', () => {
    page.eventForm.patchValue({ name: '' });
    page.saveEvent();
    expect(save).not.toHaveBeenCalled();
    expect(TestBed.inject(SaveNoticeService).notice()?.type).toBe('error');
  });

  it('sends null when no event end date is set', () => {
    page.eventForm.patchValue({ event_end_date: null, event_end_time: null });
    page.saveEvent();
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ event_end_datetime: null, recurring_end_datetime: null }));
  });
  it('normalizes legacy minimum end dates to null before saving', () => {
    page.eventForm.patchValue({ event_end_date: new Date('0001-01-01T00:00:00Z'), event_end_time: new Date('0001-01-01T00:00:00Z'), recurring_end_datetime: new Date('0001-01-01T00:00:00Z') });
    page.saveEvent();
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ event_end_datetime: null, recurring_end_datetime: null }));
  });
  it('sends a null recurrence end when no end date is set', () => {
    page.eventForm.patchValue({ recurrence: 'daily', recurring_end_datetime: null });
    page.saveEvent();
    expect(save).toHaveBeenCalledWith(expect.objectContaining({ recurring_settings: expect.objectContaining({ recurring_end_date: null }) }));
  });

  it('loads minimum API dates as empty event and recurrence fields', () => {
    Object.assign(TestBed.inject(ActivatedRoute).snapshot, { paramMap: convertToParamMap({ eventid: 'existing-event' }) });
    page.ngOnInit();
    expect(page.eventForm.controls.event_end_date.value).toBeNull();
    expect(page.eventForm.controls.event_end_time.value).toBeNull();
    expect(page.eventForm.controls.recurring_end_datetime.value).toBeNull();
  });
});

