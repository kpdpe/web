const confirmDialog = vi.hoisted(() => vi.fn());
vi.mock('@syncfusion/ej2-popups', () => ({ DialogUtility: { confirm: confirmDialog } }));
import { blankEmail, newEmailBlock } from '../../shared/email-builder/email-document';
import { organizationScheduleError } from '../../shared/ui/organization-schedule';
import { ClassService } from '../class/class.service';
import { CampaignService } from '../campaign/campaign.service';
import { ReportingService } from '../reporting/reporting.service';
import { ResourceCenterService } from '../../core/resource-center/resource-center.service';
import { AuctionService } from '../auction/auction.service';
import { StoreService } from '../store/store.service';
import { RaffleService } from '../raffle/raffle.service';
import { EventService } from '../event/event.service';
import { CrmOutreachService } from './crm-outreach.service';
import { ApiClientService } from '../../core/api/api-client.service';
// These tests exercise forms and HTTP contracts, not Syncfusion's browser rendering.
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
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
        get: (_target, name) => (name === 'then' ? undefined : class {}),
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
        get: (_target, name) => (name === 'then' ? undefined : class {}),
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
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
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
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-richtexteditor',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);

import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CrmEditPage } from './crm-edit.page';
import { CrmService } from './crm.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { of } from 'rxjs';
import { EmailResourceCatalogService } from '../../shared/email-builder/email-resource-catalog.service';

describe('CRM template editor persistence', () => {
  let page: CrmEditPage;
  let http: HttpTestingController;
  const navigate = vi.fn();
  const snapshot = {
    data: { editType: 'template', platformMarketingSender: false, platformCrmOrganizationId: '' },
    paramMap: convertToParamMap({}),
    queryParamMap: convertToParamMap({}),
  };
  const templatePath = 'organization/org-1/crm/emails/templates';

  function start(record?: Record<string, unknown>): void {
    // Existing send-workflow cases use a ready audience; summary HTTP behavior is tested below.
    if (snapshot.data.editType === 'email') {
      vi.spyOn(TestBed.inject(CrmService), 'getRecipientSummary').mockReturnValue(
        of({
          unique_contact_count: 1,
          eligible_recipient_count: 1,
          excluded_contact_count: 0,
          duplicate_destination_count: 0,
        }),
      );
    }
    page = TestBed.runInInjectionContext(() => new CrmEditPage());
    if (snapshot.data.editType === 'email') {
      vi.spyOn(page, 'initializeSendComposer').mockResolvedValue();
      vi.spyOn(page as unknown as { restoreScheduledSendTemplate(): Promise<void> }, 'restoreScheduledSendTemplate').mockResolvedValue();
    }
    page.ngOnInit();
    for (const request of http.match((request) => request.method === 'GET')) {
      request.flush(
        request.request.url.endsWith('/templates/template-1') ||
          request.request.url.endsWith('/emails/sender-1')
          ? (record ?? {})
          : [],
      );
    }
    if (snapshot.data.editType === 'template' && !page.form.controls.description.value)
      page.form.controls.description.setValue('Template description');
  }

  beforeEach(() => {
    snapshot.paramMap = convertToParamMap({});
    snapshot.queryParamMap = convertToParamMap({});
    snapshot.data.editType = 'template';
    snapshot.data.platformMarketingSender = false;
    snapshot.data.platformCrmOrganizationId = '';
    navigate.mockReset();
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ClassService,
          useFactory: (api: ApiClientService) => new ClassService(api),
          deps: [ApiClientService],
        },
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ReportingService,
          useFactory: (api: ApiClientService, http: HttpClient) => new ReportingService(api, http),
          deps: [ApiClientService, HttpClient],
        },
        {
          provide: CampaignService,
          useFactory: (api: ApiClientService, reporting: ReportingService) =>
            new CampaignService(api, reporting),
          deps: [ApiClientService, ReportingService],
        },
        {
          provide: ResourceCenterService,
          useFactory: (api: ApiClientService) => new ResourceCenterService(api),
          deps: [ApiClientService],
        },
        {
          provide: AuctionService,
          useFactory: (api: ApiClientService) => new AuctionService(api),
          deps: [ApiClientService],
        },
        {
          provide: StoreService,
          useFactory: (api: ApiClientService) => new StoreService(api),
          deps: [ApiClientService],
        },
        {
          provide: RaffleService,
          useFactory: (api: ApiClientService) => new RaffleService(api),
          deps: [ApiClientService],
        },
        {
          provide: EventService,
          useFactory: (api: ApiClientService) => new EventService(api),
          deps: [ApiClientService],
        },
        {
          provide: CrmOutreachService,
          useFactory: (api: ApiClientService) => new CrmOutreachService(api),
          deps: [ApiClientService],
        },
        {
          provide: CrmService,
          useFactory: (api: ApiClientService) => new CrmService(api),
          deps: [ApiClientService],
        },
        {
          provide: ApiClientService,
          useFactory: (client: HttpClient) => new ApiClientService(client),
          deps: [HttpClient],
        },
        { provide: ActivatedRoute, useValue: { snapshot } },
        { provide: Router, useValue: { navigate } },
        {
          provide: AuthSessionService,
          useValue: {
            isAuthenticated: () => true,
            session: () => ({
              accountType: 'staff',
              accountId: 'staff-1',
              organizationId: 'org-1',
            }),
          },
        },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => { try { http.verify(); } finally { TestBed.resetTestingModule(); } });

  it('loads the saved header preference, previews it, and can re-enable it', () => {
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start({ name: 'Custom header', subject: 'News', message: '<h1>Our header</h1>', hide_top_banner: true });
    expect(page.form.controls.show_organization_header.value).toBe(false);
    page.previewTemplate();
    const preview = http.expectOne(req => req.url.endsWith(templatePath + '/html'));
    expect(preview.request.body.hide_top_banner).toBe(true);
    preview.flush({ template_html: '<main>[MESSAGE]</main>', action_html: '' });
    expect(page.templatePreviewHtml()).toContain('Our header');
    page.form.controls.show_organization_header.setValue(true);
    page.save();
    const save = http.expectOne(req => req.method === 'PUT');
    expect(save.request.body.email_template.hide_top_banner).toBe(false);
    save.flush({});
  });

  it('offers complete swatch rows and custom colors for classic email text and highlights', () => {
    start();
    const { colorCode, columns, mode, modeSwitcher } = page.templateColors;
    expect(page.templateToolbar.items).toEqual(expect.arrayContaining(['FontColor', 'BackgroundColor']));
    expect(mode).toBe('Palette');
    expect(modeSwitcher).toBe(true);
    expect(colorCode.Custom.length % columns).toBe(0);
    expect(new Set(colorCode.Custom.filter(Boolean)).size).toBeGreaterThan(columns);
    expect(colorCode.Custom).toContain('');
  });

  it('keeps sender options stable across draft edits and refreshes verified senders when loaded', () => {
    start();
    page.fromEmailOptions.set([{ id: 'verified', status_state: 'verified' }, { id: 'pending', status_state: 'pending' }]);
    const options = page.verifiedEmailSenders();
    page.form.controls.name.setValue('Edited draft');
    expect(page.verifiedEmailSenders()).toBe(options);
    expect(options.map(sender => sender['id'])).toEqual(['verified']);
    page.fromEmailOptions.set([{ id: 'new', verified: true }]);
    expect(page.verifiedEmailSenders().map(sender => sender['id'])).toEqual(['new']);
  });
  it('preserves a non-default schedule time across rendering and rejects invalid input', () => {
    start();
    page.changeSendScheduleTime(new Date(2000, 0, 1, 14, 30));
    const value = page.sendScheduleTime();
    expect(page.sendContent.controls.schedule_time.value).toBe('14:30');
    page.form.controls.name.setValue('Another field edit');
    expect(page.sendScheduleTime()).toBe(value);
    expect(value?.getHours()).toBe(14);
    page.sendContent.controls.schedule_time.setValue('25:90');
    expect(page.sendScheduleTime()).toBeNull();
  });
  it('defaults legacy templates to visible branding and saves an opt-out', () => {
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start({ name: 'Legacy', subject: 'News', message: '<h1>Our header</h1>' });
    expect(page.form.controls.show_organization_header.value).toBe(true);
    page.form.controls.show_organization_header.setValue(false);
    page.save();
    const save = http.expectOne(req => req.method === 'PUT');
    expect(save.request.body.email_template.hide_top_banner).toBe(true);
    save.flush({});
  });


  it('uses resolved platform CRM context for a marketing sender', () => {
    snapshot.data.editType = 'fromEmail';
    snapshot.data.platformMarketingSender = true;
    snapshot.data.platformCrmOrganizationId = 'platform-owner';
    start();
    page.form.patchValue({
      first_name: 'Joe',
      last_name: 'Team',
      title: 'Director',
      from_email_address: 'sender@example.com',
    });
    page.save();
    const request = http.expectOne((req) =>
      req.url.endsWith('/organization/platform-owner/crm/emails/verify/identity'),
    );
    expect(request.request.body.email_info.organization_id).toBe('platform-owner');
    request.flush({ status_state: 'pending' });
    expect(page.backRoute()).toEqual(['/operations/marketing']);
  });
  it('creates a sender with the verification route and email_info envelope', () => {
    snapshot.data.editType = 'fromEmail';
    start();
    page.form.patchValue({
      first_name: 'Darryl',
      last_name: 'Brumfield',
      title: 'Director',
      from_email_address: 'sender@example.com',
    });
    page.save();
    const save = http.expectOne((request) =>
      request.url.endsWith('/organization/org-1/crm/emails/verify/identity'),
    );
    expect(save.request.method).toBe('POST');
    expect(save.request.body).toEqual({
      organization_id: 'org-1',
      email_info: {
        organization_id: 'org-1',
        email_address: 'sender@example.com',
        first_name: 'Darryl',
        last_name: 'Brumfield',
        title: 'Director',
      },
    });
    save.flush({ status_state: 'pending' });
    expect(navigate).not.toHaveBeenCalled();
    expect(page.senderVerificationRequested()).toBe(true);
    page.checkSenderStatus();
    const check = http.expectOne((request) => request.url.endsWith('/crm/emails/verify/status'));
    expect(check.request.method).toBe('GET');
    check.flush({ email_statuses: [{ Key: 'sender@example.com', Value: 'verified' }] });
    expect(page.senderStatus()).toBe('verified');
    page.form.controls.from_email_address.setValue('another@example.com');
    expect(page.senderVerificationRequested()).toBe(false);
  });

  it('requires a valid sender email address before verification', () => {
    snapshot.data.editType = 'fromEmail';
    start();
    page.form.patchValue({
      first_name: ' ',
      last_name: '',
      title: '',
      from_email_address: 'invalid',
    });
    page.save();
    http.expectNone((request) => request.method === 'POST');
    expect(page.statusType()).toBe('error');
  });

  it('loads and updates sender name and title using the API envelope', () => {
    snapshot.data.editType = 'fromEmail';
    snapshot.paramMap = convertToParamMap({ address_id: 'sender-1' });
    start({
      email_address: 'sender@example.com',
      first_name: 'Darryl',
      last_name: 'Brumfield',
      title: 'Director',
      status_state: 'verified',
    });
    expect(page.form.controls.from_email_address.value).toBe('sender@example.com');
    expect(page.senderStatus()).toBe('verified');
    page.form.controls.title.setValue('Executive Director');
    page.save();
    const save = http.expectOne(
      (request) => request.method === 'PUT' && request.url.endsWith('/emails/sender-1'),
    );
    expect(save.request.body).toEqual({
      organization_id: 'org-1',
      account_id: 'org-1',
      address_id: 'sender-1',
      email_info: {
        organization_id: 'org-1',
        email_address: 'sender@example.com',
        first_name: 'Darryl',
        last_name: 'Brumfield',
        title: 'Executive Director',
      },
    });
    save.flush({});
    expect(page.statusMessage()).toBe('Email updated successfully.');
    expect(page.form.pristine).toBe(true);
  });

  it.each([false, true])('allows blank optional sender fields when editing=%s', (editing) => {
    snapshot.data.editType = 'fromEmail';
    if (editing) snapshot.paramMap = convertToParamMap({ address_id: 'sender-1' });
    start(editing ? { email_address: 'sender@example.com', first_name: 'Old', last_name: 'Name', title: 'Director', status_state: 'verified' } : undefined);
    page.form.patchValue({ from_email_address: 'sender@example.com', first_name: ' ', last_name: '', title: '' });
    page.save();
    const save = http.expectOne(request => request.method === (editing ? 'PUT' : 'POST'));
    expect(save.request.body.email_info).toMatchObject({ email_address: 'sender@example.com', first_name: '', last_name: '', title: '' });
    save.flush({});
  });

  it('keeps sender changes dirty when made while a save is in flight', () => {
    snapshot.data.editType = 'fromEmail';
    snapshot.paramMap = convertToParamMap({ address_id: 'sender-1' });
    start({ email_address: 'sender@example.com', first_name: 'Darryl', last_name: 'Brumfield', title: 'Director', status_state: 'verified' });
    page.form.controls.title.setValue('Executive Director');
    page.form.markAsDirty();
    page.save();
    const save = http.expectOne(request => request.method === 'PUT' && request.url.endsWith('/emails/sender-1'));
    page.form.controls.title.setValue('Success Manager');
    save.flush({});
    expect(page.form.dirty).toBe(true);
  });

  it('keeps unsaved sender changes dirty when the request fails', () => {
    snapshot.data.editType = 'fromEmail';
    snapshot.paramMap = convertToParamMap({ address_id: 'sender-1' });
    start({ email_address: 'sender@example.com', first_name: 'Darryl', last_name: 'Brumfield', title: 'Director', status_state: 'verified' });
    page.form.controls.title.setValue('Success Manager');
    page.form.markAsDirty();
    page.save();
    http.expectOne(request => request.method === 'PUT' && request.url.endsWith('/emails/sender-1'))
      .flush({}, { status: 500, statusText: 'Server Error' });
    expect(page.form.dirty).toBe(true);
  });

  async function settleGroupSave(): Promise<void> {
    await Promise.resolve();
    await Promise.resolve();
  }

  function startGroup(members: string[] = []): void {
    snapshot.data.editType = 'group';
    snapshot.paramMap = convertToParamMap({ contact_group_id: 'group-1' });
    page = TestBed.runInInjectionContext(() => new CrmEditPage());
    page.ngOnInit();
    for (const request of http.match((request) => request.method === 'GET')) {
      request.flush(
        request.request.url.endsWith('/contactgroups/group-1/contacts')
          ? members.map((contact_id) => ({ contact_id }))
          : request.request.url.endsWith('/contactgroups/group-1')
            ? {
                contact_group_id: 'group-1',
                name: 'Volunteers',
                group_type: 'managed',
                privacy_state: 'public',
              }
            : [],
      );
    }
  }

  it('loads existing members and persists only membership changes', async () => {
    startGroup(['existing', 'remove']);
    expect(page.form.controls.contacts.value).toEqual(['existing', 'remove']);
    page.form.controls.contacts.setValue(['existing', 'new', 'new']);
    page.save();
    const update = http.expectOne((request) => request.method === 'PUT');
    expect(update.request.body.contact_group.name).toBe('Volunteers');
    expect(update.request.body.contact_group.privacy_state).toBe('public');
    update.flush({});
    await settleGroupSave();
    const add = http.expectOne((request) => request.method === 'POST');
    expect(add.request.url).toContain('/contactgroups/group-1/contacts');
    expect(add.request.body).toEqual({
      account_id: 'org-1',
      owner_account_id: 'org-1',
      group_id: 'group-1',
      contact_ids: ['new'],
    });
    add.flush({});
    await settleGroupSave();
    const remove = http.expectOne((request) => request.method === 'DELETE');
    expect(remove.request.body.contact_ids).toEqual(['remove']);
    remove.flush({});
    await settleGroupSave();
    expect(navigate).toHaveBeenCalledWith(['/crm/contact-groups']);
  });

  it('creates a group then adds selected contacts and retries without duplicating the group', async () => {
    snapshot.data.editType = 'group';
    start();
    page.form.patchValue({ name: 'Volunteers', contacts: ['contact-1'] });
    page.save();
    const create = http.expectOne((request) => request.method === 'POST');
    expect(create.request.body.contact_group).toMatchObject({
      name: 'Volunteers',
      group_type: 'managed',
    });
    create.flush('new-group');
    await settleGroupSave();
    const add = http.expectOne((request) => request.method === 'POST');
    expect(add.request.url).toContain('/contactgroups/new-group/contacts');
    add.flush('Failed', { status: 500, statusText: 'Server error' });
    await settleGroupSave();
    expect(navigate).not.toHaveBeenCalled();
    expect(page.form.controls.contacts.value).toEqual(['contact-1']);
    page.save();
    http.expectOne((request) => request.method === 'PUT').flush({});
    await settleGroupSave();
    const retry = http.expectOne((request) => request.method === 'POST');
    expect(retry.request.url).toContain('/contactgroups/new-group/contacts');
    retry.flush({});
    await settleGroupSave();
    expect(navigate).toHaveBeenCalled();
  });

  it('blocks group saves if membership loading fails', () => {
    snapshot.data.editType = 'group';
    snapshot.paramMap = convertToParamMap({ contact_group_id: 'group-1' });
    page = TestBed.runInInjectionContext(() => new CrmEditPage());
    page.ngOnInit();
    for (const request of http.match((request) => request.method === 'GET')) {
      if (request.request.url.endsWith('/contactgroups/group-1/contacts'))
        request.flush('Failed', { status: 500, statusText: 'Server error' });
      else
        request.flush(
          request.request.url.endsWith('/contactgroups/group-1') ? { name: 'Volunteers' } : [],
        );
    }
    page.save();
    http.expectNone((request) => request.method !== 'GET');
    expect(page.statusType()).toBe('error');
  });

  it('preserves loaded actions on save and validates newly added actions', () => {
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    const section = {
      title: 'Ways to help',
      actions: [
        {
          name: 'Give',
          description: 'Support us',
          action_label: 'Donate',
          action_url: 'https://example.invalid',
          action_id: '',
          trackable: false,
        },
      ],
    };
    start({ name: 'Template', subject: 'News', message: '<p>Hello</p>', action_section: section });
    page.save();
    const save = http.expectOne((req) => req.method === 'PUT');
    expect(save.request.body.email_template.action_section).toEqual(section);
    save.flush({});
    page.addTemplateAction(false);
    page.save();
    http.expectNone((req) => req.method === 'PUT');
    expect(page.statusMessage()).toContain('call to action');
    page.addTemplateAction(false);
    page.addTemplateAction(false);
    expect(page.callToActionForm.controls.actions.length).toBe(3);
  });

  it('inherits source template metadata without overwriting the new name', () => {
    start();
    page.form.controls.name.setValue('Our newsletter');
    page.templateOptions.set([
      {
        id: 'default-1',
        name: 'Default',
        subject: 'Welcome',
        message: '<p>[DONOR]</p>',
        description: 'Welcome donors',
        email_type: 'schedule',
        template_type: 'custom',
        tokens: '[DONOR]',
        event_type: 'welcome',
      },
    ]);
    page.selectInheritedTemplate({ value: 'default-1' });
    expect(page.form.getRawValue()).toMatchObject({
      name: 'Our newsletter',
      body: '<p>[DONOR]</p>',
      template_type_id: 'default-1',
      tokens: '[DONOR]',
    });
    page.save();
    const save = http.expectOne((request) => request.method === 'POST');
    expect(save.request.body.email_template.event_type).toBe('welcome');
    save.flush({});
  });

  it('loads token definitions without sending an email and keeps unknown tokens visible', () => {
    start();
    page.form.controls.tokens.setValue('[DONOR], [UNKNOWN], [DONOR]');
    page.viewTemplateTokens();
    const request = http.expectOne((request) => request.url.endsWith('/crm/token-glossary'));
    expect(request.request.method).toBe('GET');
    request.flush([{ token: '[DONOR]', definition: 'Donor name' }]);
    expect(page.tokenDefinitions()).toEqual([
      { token: '[DONOR]', definition: 'Donor name' },
      { token: '[UNKNOWN]', definition: '' },
    ]);
    expect(page.tokenLoading()).toBe(false);
    page.closeTemplateTokens();
    expect(page.tokenDefinitions()).toEqual([]);
    http.expectNone((request) => request.method === 'POST');
  });

  it('requires a flyer image and sends selected image bytes through the template API', async () => {
    start();
    page.form.patchValue({ name: 'Flyer', subject: 'News', template_type: 'flyer' });
    page.save();
    http.expectNone((request) => request.method === 'POST');
    expect(page.statusMessage()).toContain('Select a flyer image');
    page.selectFlyerImage(new File(['image bytes'], 'flyer.png', { type: 'image/png' }));
    await vi.waitFor(() => expect(page.flyerImageLoading()).toBe(false));
    page.save();
    const request = http.expectOne((request) => request.method === 'POST');
    expect(request.request.body.email_template).toMatchObject({
      message: '',
      flyer_image: btoa('image bytes'),
      flyer_image_url: '',
    });
    request.flush({});
  });

  it('retains saved flyer images, rejects unsupported files and revalidates action descriptions', () => {
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start({
      name: 'Flyer',
      subject: 'News',
      template_type: 'flyer',
      flyer_image_url: 'https://example.invalid/flyer.png',
    });
    page.selectFlyerImage(new File(['bad'], 'flyer.svg', { type: 'image/svg+xml' }));
    expect(page.flyerImageError()).toContain('PNG');
    expect(page.flyerImageUrl()).toBe('https://example.invalid/flyer.png');
    page.save();
    const request = http.expectOne((request) => request.method === 'PUT');
    expect(request.request.body.email_template.flyer_image).toBe('');
    request.flush({});
    page.addTemplateAction(false);
    const description = page.callToActionForm.controls.actions.at(0).controls.description;
    expect(description.valid).toBe(true);
    page.form.controls.template_type.setValue('custom');
    expect(description.invalid).toBe(true);
  });

  it('submits an explicit empty action list when all saved actions are removed', () => {
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start({
      name: 'Template',
      subject: 'News',
      message: '<p>Hello</p>',
      action_section: { actions: [{ name: 'Give' }] },
    });
    page.callToActionForm.controls.actions.clear();
    page.save();
    const update = http.expectOne((request) => request.method === 'PUT');
    expect(update.request.body.email_template.action_section).toEqual({ title: '', actions: [] });
    update.flush({});
  });

  it('uses authoritative trackable-action fields and prevents free-plan additions', () => {
    start();
    page.templateActionOptions.set([
      {
        action_id: 'donate',
        name: 'Donation',
        description: 'Help',
        action_label: 'Give',
        action_url: '[DONATION_URL]',
      },
    ]);
    page.addTemplateAction(true);
    page.selectTemplateAction(0, { value: 'donate' });
    expect(page.callToActionForm.controls.actions.at(0).valid).toBe(true);
    expect(page.callToActionForm.controls.actions.at(0).getRawValue()).toMatchObject({
      action_id: 'donate',
      action_url: '[DONATION_URL]',
      trackable: true,
    });
    vi.spyOn(TestBed.inject(AuthSessionService), 'session').mockReturnValue({
      accountType: 'organization',
      accountId: 'org-1',
      subscriptionInfo: { subscription: 'free' },
    } as never);
    page.addTemplateAction(true);
    expect(page.callToActionForm.controls.actions.length).toBe(1);
  });

  it('previews source HTML with current editor content, staff ownership and inert action links', () => {
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    const actions = {
      title: 'Help',
      actions: [
        {
          action_id: 'donate',
          action_label: 'Donate',
          name: 'Donate',
          description: 'Support us',
          action_url: 'https://example.invalid/donate',
          trackable: true,
        },
      ],
    };
    start({ message: '<p>Saved</p>', action_section: actions });
    Object.assign(page, { templateBodyEditor: { getHtml: () => '<p>Latest [DONOR]</p>' } });
    page.previewTemplate();
    const request = http.expectOne((req) => req.url.endsWith(templatePath + '/html'));
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({ action_section: actions, owner_account_id: 'org-1', hide_top_banner: false });
    request.flush({
      template_html: '<main>[MESSAGE][ACTIONS]</main>',
      action_html: '<a href="https://example.invalid/donate">Donate</a><script>alert(1)</script>',
    });
    expect(page.templatePreviewHtml()).toContain('Latest [DONOR]');
    expect(page.templatePreviewHtml()).toContain('Donate');
    expect(page.templatePreviewHtml()).not.toContain('href');
    expect(page.templatePreviewHtml()).not.toContain('<script');
    expect(page.templatePreviewLoading()).toBe(false);
    expect(page.form.controls.body.value).toBe('<p>Saved</p>');
    http.expectNone((req) => req.url.includes('/send'));
  });

  it('shows actionable preview validation without exposing transport errors', () => {
    start();
    page.previewTemplate();
    http.expectOne(req => req.url.endsWith(templatePath + '/html'))
      .flush({ Message: 'Select a valid resource for this content block.' }, { status: 400, statusText: 'Bad Request' });
    expect(page.templatePreviewError()).toBe('Select a valid resource for this content block.');
    expect(page.templatePreviewLoading()).toBe(false);
  });

  it('cancels preview on close and keeps drafts after a preview failure', () => {
    start();
    page.form.controls.body.setValue('<p>Keep draft</p>');
    page.previewTemplate();
    const canceled = http.expectOne((req) => req.url.endsWith(templatePath + '/html'));
    page.closeTemplatePreview();
    expect(canceled.cancelled).toBe(true);
    expect(page.templatePreviewLoading()).toBe(false);
    page.previewTemplate();
    http
      .expectOne((req) => req.url.endsWith(templatePath + '/html'))
      .flush({}, { status: 503, statusText: 'Unavailable' });
    expect(page.templatePreviewError()).toContain('retained');
    expect(page.form.controls.body.value).toBe('<p>Keep draft</p>');
  });

  it('shows an explicit error when Resource Center preview content is unavailable', () => {
    start();
    page.form.patchValue({ email_type: 'marketing', resource_id: 'resource-1' });
    page.previewTemplate();
    http.expectOne((request) => request.url.endsWith('/resource-1')).flush({});
    http.expectNone((req) => req.method === 'POST');
    expect(page.templatePreviewError()).toContain('Resource Center');
  });

  it('previews published resource HTML without storing it in the template draft', async () => {
    start();
    page.form.patchValue({
      email_type: 'marketing',
      resource_id: 'resource-1',
      body: '<p>Retain draft</p>',
    });
    const download = vi
      .spyOn(TestBed.inject(AssetDownloadService), 'fetchBlob')
      .mockReturnValue(
        of(
          new Blob(['<p>Published newsletter</p><a href="https://example.invalid">Read more</a>']),
        ),
      );
    page.previewTemplate();
    http
      .expectOne((request) => request.url.endsWith('/resource-1'))
      .flush({
        id: 'resource-1',
        title: 'Newsletter',
        status: 'published',
        html_url: 'https://example.invalid/newsletter.html',
      });
    await vi.waitFor(() => expect(page.templatePreviewLoading()).toBe(false));
    expect(download).toHaveBeenCalledWith('https://example.invalid/newsletter.html');
    expect(page.templatePreviewHtml()).toContain('Published newsletter');
    expect(page.templatePreviewHtml()).not.toContain('href');
    expect(page.form.controls.body.value).toBe('<p>Retain draft</p>');
    http.expectNone((request) => request.method === 'POST');
  });

  it.each(['', '   '])('saves a template with an optional description: %j', (description: string) => {
    start();
    page.form.patchValue({
      name: 'Newsletter',
      subject: 'News',
      body: '<p>Hello</p>',
      description,
    });
    page.save();
    expect(page.form.controls.description.valid).toBe(true);
    const save = http.expectOne(
      (request) => request.method === 'POST' && request.url.endsWith(templatePath),
    );
    expect(save.request.body.email_template.description).toBe(description);
    save.flush({});
  });

  it('posts HTML as email_template.message and reloads it for editing', () => {
    start();
    const html = '<p><strong>Hello [DONOR]</strong></p><ul><li>Thank you</li></ul>';
    page.form.patchValue({ name: 'Welcome', subject: 'Thank you', body: html });
    page.save();
    const save = http.expectOne(
      (request) => request.method === 'POST' && request.url.endsWith(templatePath),
    );
    expect(save.request.body.email_template.message).toBe(html);
    expect(save.request.body.email_template.body).toBeUndefined();
    const record = save.request.body.email_template;
    save.flush({});
    expect(navigate).toHaveBeenCalledWith(['/crm/email-templates']);

    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start({ email_template: record });
    expect(page.form.controls.body.value).toBe(html);
    page.form.controls.body.setValue(html + '<script>alert(1)</script>');
    page.save();
    const update = http.expectOne(
      (request) => request.method === 'PUT' && request.url.endsWith(templatePath + '/template-1'),
    );
    expect(update.request.body.email_template.message).toBe(html);
    update.flush({});
  });

  it('sanitizes loaded HTML before it reaches the editor', () => {
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start({
      message: '<p onclick="alert(1)">Hello [DONOR]</p><script>alert(1)</script>',
    });
    expect(page.form.controls.body.value).toBe('<p>Hello [DONOR]</p>');
  });

  it('reads the latest editor HTML when saving before blur', () => {
    start();
    page.form.patchValue({ name: 'Draft', subject: 'News', body: '<p>Old text</p>' });
    Object.assign(page, {
      templateBodyEditor: { getHtml: () => '<p><strong>Latest text</strong></p>' },
    });
    page.save();
    const save = http.expectOne((request) => request.method === 'POST');
    expect(save.request.body.email_template.message).toBe('<p><strong>Latest text</strong></p>');
    save.flush({});
  });

  it('blocks blank names, subjects and empty editor markup without any writes', () => {
    start();
    page.form.patchValue({
      name: ' ',
      subject: ' ',
      body: '<p>&nbsp;<br></p>',
    });
    page.save();
    expect(page.form.controls.body.touched).toBe(true);
    expect(page.form.controls.name.touched).toBe(true);
    expect(page.form.controls.subject.touched).toBe(true);
    expect(page.statusMessage()).toBe('Enter a template name before saving.');
    http.expectNone((request) => request.method !== 'GET');
  });

  it('saves a new visual template without applying HTML validation to structured text', async () => {
    start();
    vi.spyOn(page, 'builderEnabled').mockReturnValue(true);
    vi.spyOn(page, 'nonprofitEditor').mockReturnValue(true);
    page.startVisualEmail();
    const { newEmailBlock, validateEmail } = await import('../../shared/email-builder/email-document');
    const block = newEmailBlock('text');
    block.text = '<Welcome>';
    page.changeEmailDocument({ schemaVersion: 1, previewText: '', blocks: [block] });
    page.form.patchValue({ name: 'Welcome', subject: 'Hello' });
    page.saveFromVisualWorkspace();
    expect(page.saving()).toBe(true);
    page.saveFromVisualWorkspace();
    const request = http.expectOne(request => request.method === 'POST' && request.url.endsWith('/emails/templates'));
    expect(JSON.parse(request.request.body.email_template.editor_json).blocks[0].text).toBe('<Welcome>');
    request.flush({ status: 'success' });
    expect(page.saving()).toBe(false);
    expect(navigate).toHaveBeenCalledWith(['/crm/email-templates']);
  });

  it('allows a nonprofit fundraising block without a resource on first Save', async () => {
    start();
    vi.spyOn(page, 'builderEnabled').mockReturnValue(true);
    vi.spyOn(page, 'nonprofitEditor').mockReturnValue(true);
    page.startVisualEmail();
    const { newEmailBlock, validateEmail } = await import('../../shared/email-builder/email-document');
    page.changeEmailDocument({ schemaVersion: 1, previewText: '', blocks: [newEmailBlock('donation-cta')] });
    page.form.patchValue({ name: 'Appeal', subject: 'Please help' });
    page.saveFromVisualWorkspace();
    const request = http.expectOne(request => request.method === 'POST' && request.url.endsWith('/emails/templates'));
    request.flush({ status: 'failed' });
    expect(navigate).not.toHaveBeenCalled();
    expect(page.statusType()).toBe('error');
    expect(page.saving()).toBe(false);
    expect(page.visualWorkspaceOpen()).toBe(true);
  });

  it('explains missing first-save fields and keeps the visual editor open', () => {
    start();
    vi.spyOn(page, 'builderEnabled').mockReturnValue(true);
    vi.spyOn(page, 'nonprofitEditor').mockReturnValue(true);
    page.startVisualEmail();
    page.saveFromVisualWorkspace();
    expect(page.statusMessage()).toBe('Enter a template name before saving.');
    page.form.controls.name.setValue('Welcome');
    page.saveFromVisualWorkspace();
    expect(page.statusMessage()).toBe('Enter an email subject before saving.');
    page.form.controls.subject.setValue('Hello');
    page.saveFromVisualWorkspace();
    expect(page.statusMessage()).toBe('Add at least one content block.');
    expect(page.visualWorkspaceOpen()).toBe(true);
    http.expectNone(request => request.method === 'POST');
  });

  it('preserves resource-only payloads and revalidates when the link is cleared', () => {
    start();
    page.form.patchValue({
      name: 'Newsletter',
      subject: 'News',
      resource_id: 'resource-1',
    });
    expect(page.form.controls.body.valid).toBe(true);
    page.save();
    const save = http.expectOne((request) => request.method === 'POST');
    expect(save.request.body.email_template).toMatchObject({
      resource_id: 'resource-1',
      message: '',
    });
    save.flush({});
    page.form.controls.resource_id.setValue('');
    expect(page.form.controls.body.invalid).toBe(true);
    page.form.controls.resource_id.setValue('resource-1');
    page.form.controls.email_type.setValue('schedule');
    expect(page.form.controls.body.invalid).toBe(true);
  });

  it('keeps the draft and displays a save failure', () => {
    start();
    page.form.patchValue({
      name: 'Draft',
      subject: 'News',
      body: '<p>Keep me</p>',
    });
    page.save();
    http
      .expectOne((request) => request.method === 'POST')
      .flush({}, { status: 500, statusText: 'Failure' });
    expect(page.form.controls.body.value).toBe('<p>Keep me</p>');
    expect(page.statusType()).toBe('error');
    expect(navigate).not.toHaveBeenCalled();
  });

  it('does not apply template body validation to CRM email descriptions', () => {
    snapshot.data.editType = 'email';
    start();
    expect(page.form.controls.body.valid).toBe(true);
  });

  function prepareEmail(): void {
    snapshot.data.editType = 'email';
    start();
    page.templateOptions.set([
      {
        id: 'template-1',
        name: 'Welcome',
        email_type: 'schedule',
        sendable: true,
        message: '<p>Hello [DONOR]</p>',
      },
    ]);
    page.fromEmailOptions.set([
      { id: 'sender-1', email_address: 'sender@example.invalid', status_state: 'verified' },
    ]);
    page.form.patchValue({
      email_template_id: 'template-1',
      from_email_address_id: 'sender-1',
      email_group_type: 'all',
    });
    page.refreshEmailAudience();
  }

  // Existing transport contracts start after the new explicit review/snapshot boundary.
  // The public wizard and draft safety boundaries have separate cases below.
  function deliverReviewedContract(): void {
    page.sendTemplate.set(page.templateOptions().find(row => row['id'] === page.form.controls.email_template_id.value) || null);
    page.sendStep.set('review');
    page.sendDraftId.set('draft-1');
    page.organizationTimeZone.set('America/Los_Angeles');
    page.supportedSendTriggers.set(['welcome', 'thanks']);
    (page as unknown as { deliveryTemplateId: string }).deliveryTemplateId = 'immutable-snapshot';
    (page as unknown as { saveEmailWorkflow(): void }).saveEmailWorkflow();
  }

  it('identifies the missing internal name and permits Continue after it is corrected', async () => {
    prepareEmail();
    page.sendTemplate.set({ email_template_id: 'template-1' });
    page.sendStep.set('recipients');
    page.form.patchValue({ name: '   ', subject: 'A note from our team' });
    await page.continueSendComposer();
    expect(page.composeError()).toContain('Enter an internal email name');
    expect(page.form.controls.name.touched).toBe(true);
    expect(page.sendStep()).toBe('customize');
    http.expectNone(req => req.method !== 'GET');
    page.sendStep.set('recipients');
    page.form.controls.name.setValue('Executive Update');
    const next = page.continueSendComposer();
    http.expectOne(req => req.body?.compose?.action === 'save').flush({ draft_id: 'draft-1', revision: 'etag-1' });
    await new Promise(resolve => setTimeout(resolve, 0));
    http.expectOne(req => req.body?.compose?.action === 'preview').flush({ html: '<p>Preview</p>' });
    await next;
    expect(page.sendStep()).toBe('review');
    expect(page.composeError()).toBe('');
  });

  it('saves a reusable copy without requesting a delivery snapshot', async () => {
    prepareEmail();
    page.sendTemplate.set(page.templateOptions()[0]);
    page.form.patchValue({ name: 'Draft', subject: 'Subject' });
    page.sendContent.controls.template_name.setValue('Reusable Executive Update');
    const { newEmailBlock } = await import('../../shared/email-builder/email-document');
    page.sendDocument.set({ schemaVersion: 1, previewText: '', blocks: [newEmailBlock('campaign-progress')] });
    const saving = page.saveSendAsTemplate();
    http.expectOne(req => req.body?.compose?.action === 'save').flush({ draft_id: 'draft-1', revision: 'etag-1' });
    await new Promise(resolve => setTimeout(resolve, 0));
    const copy = http.expectOne(req => req.body?.compose?.action === 'save-template');
    expect(copy.request.body.compose).toMatchObject({ name: 'Reusable Executive Update', draft_id: 'draft-1', revision: 'etag-1' });
    copy.flush({ template_id: 'new-copy', status: 'template_saved' });
    await saving;
    expect(page.composeStatus()).toContain('separate reusable template was saved');
    http.expectNone(req => req.method !== 'GET');
  });

  it('previews from Designed Templates without creating a draft until acceptance', async () => {
    prepareEmail();
    page.sendCreationChoice.set('template');
    vi.spyOn(page, 'builderEnabled').mockReturnValue(true);
    page.sendDraftCapabilities.set(['blank', 'blank-designed']);
    page.openSendHtmlImport();
    expect(page.sendHtmlImportOpen()).toBe(false);
    page.sendDraftCapabilities.set(['blank', 'blank-designed', 'html-import']);
    const request = vi.spyOn(page as any, 'composeRequest').mockResolvedValue({
      revision: 'next', template: { message: '<p>Verified</p>', import_source: 'zip_upload' }
    });
    const create = vi.spyOn(page, 'createBlankSendEmail').mockImplementation(async () => {
      page.sendTemplate.set({});
      page.sendDraftId.set('new-draft');
      page.sendDocument.set({ schemaVersion: 1, previewText: '', blocks: [] });
    });
    page.openSendHtmlImport();
    expect(page.sendHtmlImportOpen()).toBe(true);
    expect(create).not.toHaveBeenCalled();
    expect(await page.acceptSendHtmlImport({ name: '', category: '', source: 'zip_upload',
      sessionId: 'verified', html: '<p>Preview</p>', document: null, previewAssets: {} })).toBe(true);
    expect(create).toHaveBeenCalledWith(false, 'designed');
    expect(request).toHaveBeenCalledTimes(1);
    expect(request).toHaveBeenCalledWith(expect.objectContaining({
      action: 'import-html', draft_id: 'new-draft', session_id: 'verified'
    }));
    expect(page.sendContent.controls.message.value).toBe('<p>Verified</p>');
  });

  it('imports into the current draft without changing delivery settings or creating a template', async () => {
    prepareEmail(); page.sendTemplate.set(page.templateOptions()[0]);
    page.sendDocument.set({ schemaVersion: 1, previewText: '', blocks: [] });
    page.form.patchValue({ name: 'Draft', subject: 'Subject' });
    page.sendContent.controls.schedule_time.setValue('14:30');
    const before = page.form.getRawValue();
    const importing = page.acceptSendHtmlImport({ name: '', category: 'newsletter', source: 'zip_upload', sessionId: 'session-a', html: '<p>Preview only</p>', document: null, previewAssets: {} });
    http.expectOne(req => req.body?.compose?.action === 'save').flush({ draft_id: 'draft-1', revision: 'etag-1' });
    await new Promise(resolve => setTimeout(resolve, 0));
    const request = http.expectOne(req => req.body?.compose?.action === 'import-html');
    expect(request.request.body.compose).toEqual({ action: 'import-html', draft_id: 'draft-1', revision: 'etag-1', session_id: 'session-a', category: 'newsletter' });
    request.flush({ draft_id: 'draft-1', revision: 'etag-2', template: { message: '<p>Verified HTML</p>', import_source: 'zip_upload' } });
    expect(await importing).toBe(true); expect(page.form.getRawValue()).toEqual(before);
    expect(page.sendContent.controls.schedule_time.value).toBe('14:30');
    expect(page.sendContent.controls.message.value).toBe('<p>Verified HTML</p>');
    expect(page.sendDocument()).toBeNull(); expect(page.sendUsesDesignedEditor()).toBe(true);
    expect(navigate).not.toHaveBeenCalled(); http.expectNone(req => req.method !== 'GET');
  });
  it('preserves existing content when replacement is cancelled', async () => {
    prepareEmail(); page.sendTemplate.set(page.templateOptions()[0]); page.sendDocument.set({ schemaVersion: 1, previewText: '', blocks: [] });
    page.sendContent.controls.message.setValue('<p>Original</p>');
    let cancel!: () => void;
    confirmDialog.mockImplementation((options: any) => { cancel = options.cancelButton.click; return { hide: vi.fn(), destroy: vi.fn() }; });
    const importing = page.acceptSendHtmlImport({ name: '', category: '', source: 'html_paste', sessionId: 'session-a', html: '<p>Imported</p>', document: null, previewAssets: {} });
    expect(confirmDialog.mock.calls.at(-1)?.[0].title).toBe('Replace existing email content?');
    cancel(); expect(await importing).toBe(false);
    expect(page.sendContent.controls.message.value).toBe('<p>Original</p>');
    http.expectNone(req => req.method !== 'GET'); confirmDialog.mockReset();
  });
  it('preserves editor content after the draft import service fails', async () => {
    prepareEmail(); page.sendTemplate.set(page.templateOptions()[0]);
    const document = { schemaVersion: 1 as const, previewText: '', blocks: [] }; page.sendDocument.set(document);
    const importing = page.acceptSendHtmlImport({ name: '', category: '', source: 'html_paste', sessionId: 'session-a', html: '<p>Imported</p>', document: null, previewAssets: {} });
    const rejection = expect(importing).rejects.toBeTruthy();
    http.expectOne(req => req.body?.compose?.action === 'save').flush({ draft_id: 'draft-1', revision: 'etag-1' });
    await new Promise(resolve => setTimeout(resolve, 0));
    http.expectOne(req => req.body?.compose?.action === 'import-html').flush({ message: 'Session expired' }, { status: 400, statusText: 'Bad Request' });
    await rejection; expect(page.sendDocument()).toBe(document); expect(page.composeBusy()).toBe(false);
  });

  it('selects an unfinished resource block and reaches Review after a resource is selected', async () => {
    prepareEmail();
    page.sendTemplate.set(page.templateOptions()[0]);
    page.form.patchValue({ name: 'Draft', subject: 'Subject' });
    const { newEmailBlock } = await import('../../shared/email-builder/email-document');
    const block = newEmailBlock('campaign-progress');
    page.sendDocument.set({ schemaVersion: 1, previewText: '', blocks: [block] });
    page.sendStep.set('recipients');
    const select = vi.fn();
    Object.assign(page, { sendEmailBuilder: { select } });
    await page.continueSendComposer();
    expect(select).toHaveBeenCalledWith(block.id);
    expect(page.composeError()).toContain('Campaign Progress needs a fundraiser');
    http.expectNone(req => req.method !== 'GET');
    page.sendDocument.set({ schemaVersion: 1, previewText: '', blocks: [{ ...block, resourceId: 'campaign-1' }] });
    const next = page.continueSendComposer();
    http.expectOne(req => req.body?.compose?.action === 'save').flush({ draft_id: 'draft-1', revision: 'etag-1' });
    await new Promise(resolve => setTimeout(resolve, 0));
    http.expectOne(req => req.body?.compose?.action === 'preview').flush({ html: '<p>Ready for review</p>' });
    await next;
    expect(page.sendStep()).toBe('review');
    expect(page.composeError()).toBe('');
  });

  it('requires Setup before public Save can reach delivery', async () => {
    prepareEmail();
    page.save();
    expect(page.composeError()).toContain('Choose a creation method');
    http.expectNone(request => request.method !== 'GET');
  });

  it('autosaves without navigation or replacing the active document and selection', async () => {
    prepareEmail();
    page.sendTemplate.set(page.templateOptions()[0]);
    page.sendDraftId.set('draft-1');
    page.sendStep.set('customize');
    page.form.patchValue({ name: 'Appeal', subject: 'Subject' });
    const document = { schemaVersion: 1 as const, previewText: '', blocks: [newEmailBlock('text')] };
    page.sendDocument.set(document);
    const input = window.document.createElement('textarea');
    window.document.body.appendChild(input);
    input.value = 'Keep editing here'; input.focus(); input.setSelectionRange(5, 12);
    try {
      const saving = page.saveSendDraft({ background: true });
      http.expectOne(req => req.body?.compose?.action === 'save').flush({ draft_id: 'draft-1', revision: 'etag-2' });
      expect(await saving).toBe(true);
      expect(navigate).not.toHaveBeenCalled();
      expect(page.sendDocument()).toBe(document);
      expect(window.document.activeElement).toBe(input);
      expect([input.selectionStart, input.selectionEnd]).toEqual([5, 12]);
      expect(page.sendStep()).toBe('customize');
    } finally { input.remove(); }
  });

  it('offers current drafts without requesting a draft linked to another organization', async () => {
    prepareEmail();
    snapshot.queryParamMap = convertToParamMap({ draft: 'other', draftOrg: 'other-org' });
    page.sendDrafts.set([{ draft_id: 'mine' }]);
    await page.openSendDraft('other', true);
    http.expectNone(req => req.body?.compose?.action === 'read');
    expect(page.sendDraftPickerOpen()).toBe(true);
    expect(navigate).toHaveBeenCalledWith([], expect.objectContaining({ queryParams: { draft: null, draftOrg: null }, replaceUrl: true }));
  });

  for (const status of [400, 503]) {
    it('handles legacy draft link HTTP ' + status + ' without losing retryable links', async () => {
      prepareEmail();
      snapshot.queryParamMap = convertToParamMap({ draft: 'legacy' });
      const opening = page.openSendDraft('legacy', true);
      http.expectOne(req => req.body?.compose?.action === 'read').flush({}, { status, statusText: 'Failed' });
      await opening;
      expect(!!page.draftLinkNotice()).toBe(status === 400);
      expect(!!page.composeError()).toBe(status === 503);
      expect(navigate.mock.calls.length).toBe(status === 400 ? 1 : 0);
    });
  }

  it('does not navigate when manually saving the draft already in the URL', async () => {
    prepareEmail();
    snapshot.queryParamMap = convertToParamMap({ draft: 'draft-1' });
    page.sendTemplate.set(page.templateOptions()[0]);
    page.sendDraftId.set('draft-1');
    const saving = page.saveSendDraft();
    http.expectOne(req => req.body?.compose?.action === 'save').flush({ draft_id: 'draft-1', revision: 'etag-2' });
    await saving;
    expect(navigate).not.toHaveBeenCalled();
  });

  it('saves an independent draft and keeps edits made during the save dirty', async () => {
    prepareEmail();
    page.sendTemplate.set(page.templateOptions()[0]);
    page.form.patchValue({ name: 'Appeal', subject: 'Original subject' });
    page.sendContent.controls.message.setValue('<p>Draft body</p>');
    page.form.markAsDirty();
    const saving = page.saveSendDraft();
    const request = http.expectOne(request => request.body?.compose?.action === 'save');
    expect(request.request.body.compose.draft).toMatchObject({ source_template_id: 'template-1', subject: 'Original subject', message: '<p>Draft body</p>' });
    page.form.controls.subject.setValue('New subject typed during request');
    request.flush({ draft_id: 'draft-1', revision: 'etag-1' });
    expect(await saving).toBe(false);
    expect(page.form.dirty).toBe(true);
    expect(page.composeStatus()).toContain('not saved');
    expect(page.templateOptions()[0]['message']).toBe('<p>Hello [DONOR]</p>');
    http.expectNone(request => request.url.includes('/templates/'));
  });

  it('reviews a complete template directly from preparation without opening the designer or delivering', async () => {
    prepareEmail();
    page.sendTemplate.set(page.templateOptions()[0]);
    page.form.patchValue({ name: 'Appeal', subject: 'Customized subject' });
    page.sendStep.set('recipients');
    page.sendContent.controls.message.setValue('<p>Customized body</p>');
    const next = page.continueSendComposer();
    http.expectOne(request => request.body?.compose?.action === 'save').flush({ draft_id: 'draft-1', revision: 'etag-2' });
    await new Promise(resolve => setTimeout(resolve, 0));
    const preview = http.expectOne(request => request.body?.compose?.action === 'preview');
    expect(preview.request.body.compose.revision).toBe('etag-2');
    preview.flush({ html: '<p>Customized body</p>' });
    await next;
    expect(page.sendStep()).toBe('review');
    expect(page.sendPreview()).toContain('Customized body');
    http.expectNone(request => request.method !== 'GET');
  });

  it('reopens a scoped draft with its independent content and returns to preparation for review', async () => {
    prepareEmail();
    const opening = page.openSendDraft('draft-1');
    http.expectOne(request => request.body?.compose?.action === 'read').flush({ draft_id: 'draft-1', revision: 'etag-4', draft: {
      source_template_id: 'template-1', template: { name: 'Original template' }, name: 'Saved draft', subject: 'Saved subject',
      description: 'Internal description', message: '<p>Independent content</p>', preview_text: 'Preheader', mode: 1,
      step: 'review', group_type: 'all', group_ids: [], sender_id: 'sender-1', schedule_date: '2099-03-01', schedule_time: '14:30'
    } });
    await opening;
    expect(page.form.controls.name.value).toBe('Saved draft');
    expect(page.sendContent.controls.message.value).toBe('<p>Independent content</p>');
    expect(page.sendContent.controls.schedule_time.value).toBe('14:30');
    expect(page.sendStep()).toBe('customize');
    expect(page.form.pristine).toBe(true);
    expect(page.sendPreview()).toBe('');
    http.expectNone(request => request.method !== 'GET');
  });

  it('selects a starting point without creating a draft and opens the existing gallery on Continue', async () => {
    prepareEmail();
    page.selectedSendCreation.set('template');
    expect(page.sendDraftId()).toBe('');
    http.expectNone(req => req.method !== 'GET');
    await page.continueSendComposer();
    expect(page.sendCreationChoice()).toBe('template');
    expect(page.sendWorkflowIndex()).toBe(1);
    http.expectNone(req => req.method !== 'GET');
  });

  it('preserves content and recipients when navigating backward through the guided steps', () => {
    prepareEmail();
    page.sendTemplate.set(page.templateOptions()[0]);
    page.form.patchValue({ name: 'Appeal', subject: 'Subject', contact_group_ids: ['group-1'] });
    page.sendContent.controls.message.setValue('<p>Keep this message</p>');
    page.sendStep.set('review');
    page.backSendWorkflow();
    expect(page.sendStep()).toBe('customize');
    page.backSendWorkflow();
    expect(page.sendStep()).toBe('setup');
    expect(page.form.controls.contact_group_ids.value).toEqual(['group-1']);
    expect(page.sendContent.controls.message.value).toBe('<p>Keep this message</p>');
    http.expectNone(req => req.method !== 'GET');
  });



  it('maps legacy recipient navigation into composition and blocks skipping review validation', () => {
    prepareEmail(); page.sendTemplate.set({}); page.sendStep.set('customize');
    page.sendRecipientsExpanded.set(false);
    page.returnToSendStep('recipients');
    expect(page.sendStep()).toBe('customize'); expect(page.sendRecipientsExpanded()).toBe(true);
    page.returnToSendStep('review'); expect(page.sendStep()).toBe('customize');
    expect(page.sendWorkflowIndex()).toBe(1);
  });
  it('expands email details when a collapsed required field fails validation', async () => {
    prepareEmail(); page.sendTemplate.set({}); page.sendStep.set('customize'); page.sendDetailsExpanded.set(false);
    page.form.controls.name.setValue('');
    await page.continueSendComposer();
    expect(page.sendDetailsExpanded()).toBe(true); expect(page.sendStep()).toBe('customize');
    http.expectNone(req => req.body?.compose?.action === 'snapshot');
  });
  it('keeps content and editor history inputs untouched while collapsing composition sections', () => {
    prepareEmail(); const doc = blankEmail(); page.sendDocument.set(doc);
    page.sendContent.controls.message.setValue('<p>Keep original</p>');
    page.form.controls.contact_group_ids.setValue(['group-1']);
    page.sendRecipientsExpanded.update(page.toggleSection); page.sendDetailsExpanded.update(page.toggleSection);
    expect(page.sendDocument()).toBe(doc); expect(page.sendContent.controls.message.value).toBe('<p>Keep original</p>');
    expect(page.form.controls.contact_group_ids.value).toEqual(['group-1']);
  });
  it('does not permit imported or populated content to be silently replaced by a format choice', async () => {
    prepareEmail(); page.sendTemplate.set({import_source: 'original.html'}); page.sendContent.controls.message.setValue('<p>Original</p>');
    expect(page.canSelectSendFormat('designed')).toBe(false);
    await page.selectSendFormat('designed'); expect(page.sendDocument()).toBeNull();
    page.sendTemplate.set({}); expect(page.canSelectSendFormat('designed')).toBe(false);
    expect(page.sendContent.controls.message.value).toBe('<p>Original</p>');
  });
  it('requires confirmation and backend capability before deleting a draft', () => {
    prepareEmail();
    const draft = { draft_id: 'draft-1', name: 'Appeal', revision: 'etag-1' };
    page.requestDeleteSendDraft(draft);
    expect(page.pendingDeleteSendDraft()).toBeNull();
    page.sendDraftCapabilities.set(['delete-draft']);
    page.requestDeleteSendDraft(draft);
    expect(page.pendingDeleteSendDraft()).toEqual(draft);
    page.cancelDeleteSendDraft();
    expect(page.pendingDeleteSendDraft()).toBeNull();
    http.expectNone(req => req.body?.compose?.action === 'delete-draft');
  });
  it('deletes only the confirmed revision and prevents repeated submission', async () => {
    prepareEmail(); page.sendDraftCapabilities.set(['delete-draft']);
    const draft = { draft_id: 'draft-1', name: 'Appeal', revision: 'etag-1' };
    page.sendDrafts.set([draft, { draft_id: 'draft-2' }]);
    page.requestDeleteSendDraft(draft);
    const deleting = page.confirmDeleteSendDraft();
    await page.confirmDeleteSendDraft(); page.cancelDeleteSendDraft();
    expect(page.pendingDeleteSendDraft()).toEqual(draft);
    const req = http.expectOne(req => req.body?.compose?.action === 'delete-draft');
    expect(req.request.body.compose).toEqual({ action: 'delete-draft', draft_id: 'draft-1', revision: 'etag-1' });
    req.flush({ status: 'deleted' }); await deleting;
    expect(page.sendDrafts()).toEqual([{ draft_id: 'draft-2' }]);
    expect(page.pendingDeleteSendDraft()).toBeNull();
    expect(page.deletingSendDraft()).toBe(false);
  });
  it('retains the draft and shows an inline error when deletion fails', async () => {
    prepareEmail(); page.sendDraftCapabilities.set(['delete-draft']);
    const draft = { draft_id: 'draft-1', revision: 'etag-1' };
    page.sendDrafts.set([draft]); page.requestDeleteSendDraft(draft);
    const deleting = page.confirmDeleteSendDraft();
    http.expectOne(req => req.body?.compose?.action === 'delete-draft').flush({}, { status: 409, statusText: 'Conflict' });
    await deleting;
    expect(page.sendDrafts()).toEqual([draft]);
    expect(page.deleteSendDraftError()).not.toBe('');
    expect(page.deletingSendDraft()).toBe(false);
  });

  it('keeps test expansion and recipient independent of the production audience', () => {
    prepareEmail();
    const autosave = vi.spyOn(page as never as { scheduleSendAutosave(): void }, 'scheduleSendAutosave');
    expect(page.testEmailExpanded()).toBe(false);
    expect(page.isTestRecipientValid()).toBe(false);
    page.sendContent.controls.test_address.setValue('bad-address');
    expect(page.isTestRecipientValid()).toBe(false);
    page.sendContent.controls.test_address.setValue('  tester@example.org  ');
    expect(page.isTestRecipientValid()).toBe(true);
    const audience = page.form.controls.contact_group_ids.value;
    page.toggleTestEmail(); page.toggleTestEmail();
    expect(page.testEmailExpanded()).toBe(false);
    expect(page.sendContent.controls.test_address.value).toBe('  tester@example.org  ');
    expect(page.form.controls.contact_group_ids.value).toEqual(audience);
    expect(autosave).not.toHaveBeenCalled();
    http.expectNone(req => req.method !== 'GET');
  });

  it('blocks campaign confirmation until the selected audience is eligible and leaves tests available', async () => {
    prepareEmail();
    page.sendStep.set('review');
    page.form.controls.email_group_type.setValue('managed');
    page.form.controls.contact_group_ids.setValue([]);
    page.form.markAsPristine();
    page.sendContent.markAsPristine();
    confirmDialog.mockClear();
    const summary = {total: 1, eligible: 1, excluded: 0, duplicateAddresses: 0};
    page.emailAudienceSummary.set(summary);
    expect(page.deliveryAudienceReady()).toBe(false);
    await page.submitReviewedEmail();
    expect(confirmDialog).not.toHaveBeenCalled();
    expect(page.statusMessage()).not.toContain('recipient estimate');
    page.form.controls.contact_group_ids.setValue(['group'], { emitEvent: false });
    page.emailAudienceSummary.set(null);
    expect(page.deliveryAudienceReady()).toBe(false);
    page.emailAudienceSummary.set({...summary, eligible: 0});
    expect(page.deliveryAudienceReady()).toBe(false);
    page.emailAudienceSummary.set(summary);
    page.emailAudienceLoading.set(true);
    expect(page.deliveryAudienceReady()).toBe(false);
    page.emailAudienceLoading.set(false);
    page.emailAudienceError.set('unavailable');
    expect(page.deliveryAudienceReady()).toBe(false);
    page.emailAudienceError.set('');
    expect(page.deliveryAudienceReady()).toBe(true);
    page.emailMode.set(1);
    page.form.controls.email_group_type.setValue('individual');
    page.form.controls.email_contact_ids.setValue([]);
    expect(page.deliveryAudienceReady()).toBe(false);
    page.form.controls.email_contact_ids.setValue(['contact']);
    expect(page.deliveryAudienceReady()).toBe(false);
    http.expectOne(req => req.body?.compose?.action === 'audience-summary').flush({
      unique_contact_count: 1, eligible_recipient_count: 1, excluded_contact_count: 0, duplicate_destination_count: 0,
    });
    expect(page.deliveryAudienceReady()).toBe(true);
    page.emailMode.set(2);
    page.emailAudienceSummary.set(null);
    expect(page.deliveryAudienceReady()).toBe(true);
  });

  it('sends a trimmed test address once and reports acceptance inline without changing the audience', async () => {
    prepareEmail(); page.sendStep.set('review'); page.sendDraftId.set('test-draft');
    page.form.controls.contact_group_ids.setValue([], { emitEvent: false });
    page.emailAudienceSummary.set(null);
    expect(page.deliveryAudienceReady()).toBe(false);
    vi.spyOn(page, 'sendReviewChanged').mockReturnValue(false);
    page.sendContent.controls.test_address.setValue('  tester@example.org  ');
    const audience = page.form.controls.contact_group_ids.value;
    const sending = page.sendDraftTest();
    expect(page.testEmailSending()).toBe(true);
    await page.sendDraftTest();
    const req = http.expectOne(req => req.body?.compose?.action === 'test');
    expect(req.request.body.compose.test_address).toBe('tester@example.org');
    expect(req.request.body.compose.group_ids).toBeUndefined();
    req.flush({ accepted: true }); await sending;
    expect(page.testEmailSending()).toBe(false);
    expect(page.testEmailFeedback()).toContain('accepted for delivery to tester@example.org');
    expect(page.form.controls.contact_group_ids.value).toEqual(audience);
    expect(page.sendStep()).toBe('review');
  });

  it('retains the test recipient after failure and prevents invalid test requests', async () => {
    prepareEmail(); page.sendStep.set('review');
    vi.spyOn(page, 'sendReviewChanged').mockReturnValue(false);
    await page.sendDraftTest();
    http.expectNone(req => req.body?.compose?.action === 'test');
    page.sendContent.controls.test_address.setValue('tester@example.org');
    const sending = page.sendDraftTest();
    http.expectOne(req => req.body?.compose?.action === 'test').flush({}, { status: 500, statusText: 'Unavailable' });
    await sending;
    expect(page.testEmailFailed()).toBe(true);
    expect(page.testEmailSending()).toBe(false);
    expect(page.sendContent.controls.test_address.value).toBe('tester@example.org');
  });

  it('tests current edits without scheduling, audience validation, or navigation', async () => {
    prepareEmail();
    page.sendTemplate.set(page.templateOptions()[0]);
    page.sendStep.set('review'); page.sendDraftId.set('draft-1');
    page.chooseDeliveryMode(1);
    page.form.controls.notify_date.setValue(null);
    page.form.controls.contact_group_ids.setValue([]);
    page.form.controls.subject.setValue('Updated subject for test');
    page.sendContent.controls.test_address.setValue(' tester@example.org ');
    const sending = page.sendDraftTest();
    const save = http.expectOne(req => req.body?.compose?.action === 'save');
    expect(save.request.body.compose.draft.subject).toBe('Updated subject for test');
    expect(save.request.body.compose.draft.test_address).toBeUndefined();
    save.flush({ draft_id: 'draft-1', revision: 'new-revision' });
    await new Promise(resolve => setTimeout(resolve, 0));
    const test = http.expectOne(req => req.body?.compose?.action === 'test');
    expect(test.request.body.compose).toMatchObject({ revision: 'new-revision', test_address: 'tester@example.org' });
    test.flush({ status: 'test_accepted' }); await sending;
    expect(navigate).not.toHaveBeenCalled();
    expect(page.emailMode()).toBe(1);
    expect(page.sendStep()).toBe('review');
    http.expectNone(req => req.url.endsWith('/schedules') || req.url.endsWith('/send'));
  });

  it('offers three delivery choices and prevents unavailable mode changes', () => {
    prepareEmail();
    expect(page.deliveryChoices.map(choice => choice.id)).toEqual([0, 1, 2]);
    page.composeBusy.set(true); page.chooseDeliveryMode(2);
    expect(page.emailMode()).toBe(0);
    page.composeBusy.set(false); page.chooseDeliveryMode(2);
    expect(page.emailMode()).toBe(2);
    page.chooseDeliveryMode(42);
    expect(page.emailMode()).toBe(2);
    http.expectNone(req => req.method !== 'GET');
  });

  it('changes delivery review actions without losing scheduling, audience or test settings', () => {
    prepareEmail();
    page.form.controls.contact_group_ids.setValue(['group-1']);
    page.sendContent.controls.schedule_time.setValue('14:30');
    page.sendContent.controls.test_address.setValue('tester@example.org');
    for (const [mode, label] of [[1, 'Review & schedule'], [2, 'Review automation'], [0, 'Review & send']] as const) {
      page.chooseDeliveryMode(mode);
      expect(page.emailMode()).toBe(mode);
      expect(page.deliveryReviewLabel()).toBe(label);
    }
    expect(page.form.controls.contact_group_ids.value).toEqual(['group-1']);
    expect(page.sendContent.controls.schedule_time.value).toBe('14:30');
    expect(page.sendContent.controls.test_address.value).toBe('tester@example.org');
    http.expectNone(req => req.method !== 'GET');
  });

  it('keeps timing selection on review and requires a refreshed review', () => {
    prepareEmail();
    page.sendStep.set('review');
    page.selectEmailMode({ selectedIndex: 1 } as never);
    expect(page.sendStep()).toBe('review');
    expect(page.sendReviewChanged()).toBe(true);
    http.expectNone(req => req.method !== 'GET');
  });

  it('loads reusable metadata through server search without creating a draft', async () => {
    prepareEmail(); page.sendDraftCapabilities.set(['reuse-sent', 'reuse-library']);
    const request = vi.spyOn(page as any, 'composeRequest').mockResolvedValue({ communications: [{ communication_id: 'one', sent_email_id: 'one', subject: 'Same' }, { communication_id: 'two', sent_email_id: 'two', subject: 'Same' }], total: 2, counts_complete: true });
    await page.choosePreviousSendEmail();
    expect(page.previousSendEmails()).toHaveLength(2);
    expect(page.reuseLibrary().selected).toBeNull();
    expect(request).toHaveBeenCalledWith(expect.objectContaining({ action: 'communications-list', reusable_only: true, limit: 12 }));
    expect(request).toHaveBeenCalledTimes(1);
  });
  it('previews a selection without copying and ignores an older preview response', async () => {
    prepareEmail(); page.sendCreationChoice.set('reuse');
    const first = { sent_email_id: 'one' }, second = { sent_email_id: 'two' };
    page.reuseLibrary.update(state => ({ ...state, rows: [first, second] }));
    let finishFirst!: (value: any) => void;
    const request = vi.spyOn(page as any, 'composeRequest').mockReturnValueOnce(new Promise(resolve => { finishFirst = resolve; })).mockResolvedValueOnce({ html: '<p>Second</p>', format: 'Classic' });
    const pending = page.selectPreviousEmail(first);
    await page.selectPreviousEmail(second);
    finishFirst({ html: '<p>First</p>' }); await pending;
    expect(page.reuseLibrary().selected).toBe(second);
    expect(page.reuseLibrary().html).toBe('<p>Second</p>');
    expect(request.mock.calls.every(call => (call[0] as any).action === 'reuse-preview')).toBe(true);
  });
  it('reuses the same copy identity if opening the created draft is cancelled', async () => {
    prepareEmail(); const row = { sent_email_id: 'source' };
    page.reuseLibrary.update(state => ({ ...state, selected: row, rows: [row], html: '<p>Saved</p>' }));
    const request = vi.spyOn(page as any, 'composeRequest').mockResolvedValue({ draft_id: 'created' });
    vi.spyOn(page, 'openSendDraft').mockResolvedValue();
    await page.reuseSendEmail(row); await page.reuseSendEmail(row);
    expect((request.mock.calls[0][0] as any).creation_id).toBe((request.mock.calls[1][0] as any).creation_id);
    expect(page.composeStatus()).not.toContain('Your email has been copied');
  });
  it('requires a successful selected preview before copying', async () => {
    prepareEmail(); const request = vi.spyOn(page as any, 'composeRequest');
    await page.reuseSendEmail({ sent_email_id: 'unselected' });
    expect(request).not.toHaveBeenCalled();
  });
  it('retains a stable copy identity when a reuse response is lost', async () => {
    prepareEmail(); const row = { sent_email_id: 'source' };
    page.reuseLibrary.update(state => ({ ...state, selected: row, rows: [row], html: '<p>Saved</p>' }));
    const request = vi.spyOn(page as any, 'composeRequest').mockRejectedValue(new Error('Unavailable'));
    await page.reuseSendEmail(row); await page.reuseSendEmail(row);
    expect((request.mock.calls[0][0] as any).creation_id).toBe((request.mock.calls[1][0] as any).creation_id);
    expect(page.reuseLibrary().phase).toBe('idle');
  });
  it('starts a Classic draft from Write my own without a separate format step', async () => {
    prepareEmail(); page.sendDraftCapabilities.set(['blank', 'blank-designed']); page.selectedSendCreation.set('blank');
    const create = vi.spyOn(page, 'createBlankSendEmail').mockResolvedValue();
    await page.startSelectedSendCreation();
    expect(create).toHaveBeenCalledWith();
    expect(page.sendWorkflowSteps.map(step => step.key)).toEqual(['setup', 'customize', 'review']);
  });
  it('backs up original Classic content before saving a confirmed Designed conversion', async () => {
    prepareEmail(); page.sendTemplate.set({}); page.sendDraftId.set('original');
    page.sendContent.controls.message.setValue('<h1>Hello {{contact.first_name}}</h1><p>Keep this text</p>');
    page.sendDraftCapabilities.set(['blank-designed', 'duplicate-draft']); vi.spyOn(page, 'builderEnabled').mockReturnValue(true);
    const saves: boolean[] = [];
    vi.spyOn(page, 'saveSendDraft').mockImplementation(async () => { saves.push(!!page.sendDocument()); return true; });
    const request = vi.spyOn(page as any, 'composeRequest').mockResolvedValue({draft_id: 'backup'});
    let accept!: () => void;
    confirmDialog.mockImplementation((options: any) => { accept = options.okButton.click; return {hide: vi.fn(), destroy: vi.fn()}; });
    const switching = page.selectSendFormat('designed');
    expect(page.sendDocument()).toBeNull(); expect(request).not.toHaveBeenCalled();
    accept(); await switching;
    expect(saves).toEqual([false, true]);
    expect(request).toHaveBeenCalledWith(expect.objectContaining({action: 'duplicate-draft', draft_id: 'original'}));
    expect(JSON.stringify(page.sendDocument())).toContain('{{contact.first_name}}');
    expect(page.sendContent.controls.message.value).toContain('Keep this text');
    expect(page.sendDraftId()).toBe('original'); confirmDialog.mockReset();
  });
  it('keeps the Classic editor unchanged when conversion is cancelled or backup fails', async () => {
    prepareEmail(); page.sendTemplate.set({}); page.sendContent.controls.message.setValue('<p>Original</p>');
    page.sendDraftCapabilities.set(['blank-designed', 'duplicate-draft']); vi.spyOn(page, 'builderEnabled').mockReturnValue(true);
    const save = vi.spyOn(page, 'saveSendDraft').mockResolvedValue(true);
    const request = vi.spyOn(page as any, 'composeRequest').mockRejectedValue(new Error('Backup unavailable'));
    let cancel!: () => void; let accept!: () => void;
    confirmDialog.mockImplementation((options: any) => { cancel=options.cancelButton.click; accept=options.okButton.click; return {hide:vi.fn(),destroy:vi.fn()}; });
    const cancelled=page.selectSendFormat('designed'); cancel(); await cancelled;
    expect(save).not.toHaveBeenCalled(); expect(page.sendDocument()).toBeNull();
    const failed=page.selectSendFormat('designed'); accept(); await failed;
    expect(page.sendDocument()).toBeNull(); expect(page.sendContent.controls.message.value).toBe('<p>Original</p>');
    expect(page.composeError()).toContain('Backup unavailable'); expect(page.composeBusy()).toBe(false); confirmDialog.mockReset();
  });
  it('initializes a designed email only after explicit confirmation', async () => {
    prepareEmail(); page.sendDraftCapabilities.set(['blank', 'blank-designed']); page.selectedBlankEditor.set('designed');
    vi.spyOn(page, 'builderEnabled').mockReturnValue(true);
    const request = vi.spyOn(page as any, 'composeRequest').mockResolvedValue({ draft_id: 'designed' });
    vi.spyOn(page, 'openSendDraft').mockResolvedValue();
    await page.startBlankEditor();
    expect(request).toHaveBeenCalledWith(expect.objectContaining({ action: 'initialize-blank', editor_format: 'designed' }));
    expect(page.openSendDraft).toHaveBeenCalledWith('designed');
  });
  it('switches only empty drafts while preserving identity and subject', async () => {
    prepareEmail(); page.sendTemplate.set({}); page.sendDraftId.set('same'); page.form.controls.subject.setValue('Keep subject');
    page.sendContent.controls.message.setValue(''); page.sendDraftCapabilities.set(['blank-designed']);
    vi.spyOn(page, 'builderEnabled').mockReturnValue(true); vi.spyOn(page, 'saveSendDraft').mockResolvedValue(true);
    await page.changeEmptySendEditor();
    expect(page.sendDocument()?.blocks).toEqual([]); expect(page.sendDraftId()).toBe('same');
    expect(page.form.controls.subject.value).toBe('Keep subject');
    await page.changeEmptySendEditor(); expect(page.sendDocument()).toBeNull();
    page.sendContent.controls.message.setValue('<p>Keep content</p>');
    await page.changeEmptySendEditor(); expect(page.sendDocument()).toBeNull();
    expect(page.sendContent.controls.message.value).toBe('<p>Keep content</p>');
  });
  it('keeps blank creation unavailable until the backend advertises its capability', async () => {
    prepareEmail();
    await page.createBlankSendEmail();
    http.expectNone(req => req.body?.compose?.action === 'initialize-blank');
  });

  it('creates a blank draft with no audience and opens the simple editor', async () => {
    prepareEmail();
    page.sendDraftCapabilities.set(['blank']);
    const creating = page.createBlankSendEmail();
    const initialize = http.expectOne(req => req.body?.compose?.action === 'initialize-blank');
    expect(initialize.request.body.compose.creation_id).toMatch(/^[a-f0-9]{32}$/);
    initialize.flush({ draft_id: 'blank-draft', revision: 'first' });
    await new Promise(resolve => setTimeout(resolve, 0));
    http.expectOne(req => req.body?.compose?.action === 'read').flush({ draft_id: 'blank-draft', revision: 'first', draft: {
      source_template_id: '', name: 'New email', subject: '', message: '', template: { email_type: 'schedule' },
      mode: 0, group_type: 'managed', group_ids: [],
    } });
    await creating;
    expect(page.sendStep()).toBe('customize');
    expect(page.sendDocument()).toBeNull();
    expect(page.form.controls.contact_group_ids.value).toEqual([]);
    expect(page.form.controls.email_group_type.value).toBe('managed');
    expect(page.emailMode()).toBe(0);
    for (const request of http.match(req => req.method === 'GET')) request.flush([]);
    http.expectNone(req => req.body?.compose?.action === 'snapshot');
  });

  it('retries a lost blank creation with the same identity', async () => {
    prepareEmail();
    page.sendDraftCapabilities.set(['blank']);
    let creating = page.createBlankSendEmail();
    const first = http.expectOne(req => req.body?.compose?.action === 'initialize-blank');
    const key = first.request.body.compose.creation_id;
    first.flush({}, { status: 503, statusText: 'Unavailable' });
    await creating;
    creating = page.createBlankSendEmail();
    const retry = http.expectOne(req => req.body?.compose?.action === 'initialize-blank');
    expect(retry.request.body.compose.creation_id).toBe(key);
    retry.flush({}, { status: 503, statusText: 'Unavailable' });
    await creating;
    expect(page.sendTemplate()).toBeNull();
  });

  it('applies and undoes an accepted AI document without selecting recipients or sending', async () => {
    prepareEmail();
    const { newEmailBlock } = await import('../../shared/email-builder/email-document');
    page.form.controls.subject.setValue('Before');
    page.form.controls.contact_group_ids.setValue([]);
    const document = { schemaVersion: 1 as const, previewText: 'Preview', blocks: [newEmailBlock('text')] };
    page.applySendAiProposal({ base: JSON.stringify(page.sendAiDocument()), baseSubject: 'Before', blockId: '', subject: 'After',
      proposal: { mode: 'generate', text: 'Message', subject: 'After', document } });
    expect(page.form.controls.subject.value).toBe('After');
    expect(page.sendDocument()).toEqual(document);
    expect(page.form.controls.contact_group_ids.value).toEqual([]);
    page.undoSendAiProposal();
    expect(page.form.controls.subject.value).toBe('Before');
    expect(page.sendDocument()).toBeNull();
    http.expectNone(req => req.method !== 'GET');
  });

  it('rejects an AI proposal made against an older document', () => {
    prepareEmail();
    page.applySendAiProposal({ base: 'old content', blockId: '', proposal: {
      mode: 'generate', text: 'Message', subject: 'Subject', document: { schemaVersion: 1, previewText: '', blocks: [] },
    } });
    expect(page.composeError()).toContain('email changed');
    expect(page.sendDocument()).toBeNull();
  });
  it('does not discard later manual edits when undoing AI content', async () => {
    prepareEmail();
    const { newEmailBlock } = await import('../../shared/email-builder/email-document');
    const block = newEmailBlock('text');
    page.applySendAiProposal({ base: JSON.stringify(page.sendAiDocument()), blockId: '', subject: 'Suggested',
      proposal: { mode: 'generate', text: 'Message', subject: 'Suggested', document: { schemaVersion: 1, previewText: '', blocks: [block] } } });
    page.updateSimpleSendSection(block.id, 'text', 'Later manual changes');
    page.undoSendAiProposal();
    expect(page.sendDocument()!.blocks[0].text).toBe('Later manual changes');
    expect(page.composeError()).toContain('later edits have been kept');
  });

  it('keeps nested layout and unsupported HTML intact during simple edits', async () => {
    prepareEmail();
    const { newEmailBlock } = await import('../../shared/email-builder/email-document');
    const heading = newEmailBlock('heading');
    const html = { ...newEmailBlock('custom-html'), text: '<table><tr><td>Preserve</td></tr></table>' };
    const columns = { ...newEmailBlock('columns'), columns: [{ width: 100, blocks: [heading, html] }] };
    const original = { schemaVersion: 1 as const, previewText: 'Inbox', blocks: [columns] };
    page.sendDocument.set(original);
    page.updateSimpleSendSection(heading.id, 'text', 'A new heading');
    expect(page.sendDocument()!.blocks[0].columns![0].blocks[0].text).toBe('A new heading');
    expect(page.sendDocument()!.blocks[0].columns![0].blocks[1]).toEqual(html);
    expect(original.blocks[0].columns[0].blocks[0].text).toBe('Your heading');
    expect(page.sendDocument()!.previewText).toBe('Inbox');
    expect(page.form.dirty).toBe(true);
  });
  it('initializes an independent template draft directly in preparation and persists its navigation ID', async () => {
    prepareEmail();
    const selecting = page.selectSendTemplate({ email_template_id: 'template-1' });
    http.expectOne(req => req.body?.compose?.action === 'initialize').flush({
      draft_id: 'independent-draft', revision: 'etag-1',
      template: { email_template_id: 'template-1', name: 'Monthly newsletter', subject: 'Our news', message: '<p>Our message</p>', preview_text: 'Inbox summary' },
    });
    await selecting;
    expect(page.sendDraftId()).toBe('independent-draft');
    expect(page.sendStep()).toBe('customize');
    expect(page.choosingSendTemplate()).toBe(false);
    expect(page.form.controls.name.value).toBe('Monthly newsletter');
    expect(page.form.controls.subject.value).toBe('Our news');
    expect(page.sendContent.controls.preview_text.value).toBe('Inbox summary');
    expect(navigate).toHaveBeenCalledWith([], expect.objectContaining({ queryParams: { draftOrg: page.organizationId(), draft: 'independent-draft', template: null }, replaceUrl: true }));
    http.expectNone(req => req.body?.compose?.action === 'snapshot');
  });

  it('previews current subject and inbox text while retaining the source template', async () => {
    prepareEmail();
    const source = { email_template_id: 'template-1', subject: 'Original subject', message: '<p>Original</p>' };
    page.sendTemplate.set(source);
    page.form.controls.subject.setValue('Updated subject');
    page.sendContent.controls.preview_text.setValue('Updated inbox text');
    const preview = vi.spyOn(page, 'previewTemplate').mockImplementation(() => {});
    await page.previewSelectedSendTemplate();
    expect(preview).toHaveBeenCalledWith(expect.objectContaining({ subject: 'Updated subject', preview_text: 'Updated inbox text' }));
    expect(source.subject).toBe('Original subject');
  });

  it('restores the featured event label without changing saved block assignments', async () => {
    prepareEmail();
    const event = { ...newEmailBlock('event-details'), resourceId: 'event-1', resourceType: 'event' as const };
    const original = { schemaVersion: 1 as const, previewText: '', blocks: [event] };
    page.sendDocument.set(original);
    const load = vi.spyOn(TestBed.inject(EmailResourceCatalogService), 'load').mockReturnValue(of([
      { id: 'event-1', kind: 'event', name: 'Benefit Dinner' },
    ]));
    (page as any).restoreFundraiserConfiguration();
    await Promise.resolve();
    expect(load).toHaveBeenCalledWith('org-1', 'event');
    expect(page.selectedSendEvent()).toBe('event-1');
    expect(page.sendEventOptions()[0].name).toBe('Benefit Dinner');
    expect(page.sendDocument()).toBe(original);
    (page as any).restoreFundraiserConfiguration();
    expect(load).toHaveBeenCalledTimes(1);
  });

  it('omits the optional signature shell token in copied template previews without altering saved content', async () => {
    prepareEmail();
    const source = { message: '<p>Preserved copy</p>', template_type: 'custom' };
    page.sendContent.controls.message.setValue(source.message);
    page.sendTemplate.set(source);
    await page.previewSelectedSendTemplate();
    http.expectOne(req => req.url.endsWith(templatePath + '/html')).flush({
      template_html: '<main>[MESSAGE]</main><footer>[SIGNATURE]</footer>', action_html: '',
    });
    expect(page.templatePreviewHtml()).toContain('Preserved copy');
    expect(page.templatePreviewHtml()).not.toContain('[SIGNATURE]');
    expect(source.message).toBe('<p>Preserved copy</p>');
  });
  it('applies one event choice to every event section while preserving other resources and the source', async () => {
    prepareEmail();
    const { newEmailBlock } = await import('../../shared/email-builder/email-document');
    const image = newEmailBlock('event-image');
    const details = newEmailBlock('event-details');
    const registration = newEmailBlock('event-registration');
    const campaign = newEmailBlock('campaign-summary');
    const columns = { ...newEmailBlock('columns'), columns: [{ width: 100, blocks: [details, registration] }] };
    const source = { schemaVersion: 1 as const, previewText: 'Keep this', blocks: [image, columns, campaign] };
    page.sendDocument.set(source);
    page.emailResources.set([{ id: 'event-1', name: 'Community Picnic', kind: 'event' }, { id: 'campaign-1', name: 'Appeal', kind: 'campaign' }]);
    page.updateSendEvent('campaign-1');
    expect(page.sendDocument()).toBe(source);
    page.updateSendEvent('unknown-event');
    expect(page.sendDocument()).toBe(source);
    page.updateSendEvent('event-1');
    expect(page.sendEventSections()).toHaveLength(3);
    expect(page.sendEventSections().every(block => block.resourceId === 'event-1' && block.resourceType === 'event')).toBe(true);
    expect(page.selectedSendEvent()).toBe('event-1');
    expect(page.sendCampaignSections()).toEqual([campaign]);
    expect(page.sendOtherResourceSections()).toEqual([]);
    expect(source.blocks[0].resourceId).toBe('');
    expect(page.sendDocument()!.previewText).toBe('Keep this');
    expect(page.form.dirty).toBe(true);
    http.expectNone(req => req.method !== 'GET');
  });

  it('changes only the selected fundraiser and rejects unknown catalog choices', async () => {
    prepareEmail();
    const { newEmailBlock } = await import('../../shared/email-builder/email-document');
    const first = newEmailBlock('campaign-summary');
    const second = newEmailBlock('event-details');
    page.sendDocument.set({ schemaVersion: 1, previewText: '', blocks: [first, second] });
    page.emailResources.set([{ id: 'campaign-1', name: 'Our campaign', kind: 'campaign' }]);
    page.updateSendResource(first.id, 'other-organization');
    expect(page.sendDocument()!.blocks[0].resourceId).toBe('');
    page.updateSendResource(first.id, 'campaign-1');
    expect(page.sendDocument()!.blocks[0].resourceId).toBe('campaign-1');
    expect(page.sendDocument()!.blocks[1]).toEqual(second);
    page.updateSendResource(second.id, 'campaign-1');
    expect(page.sendDocument()!.blocks[1]).toEqual(second);
  });

  it('returns from optional editing after saving without changing audience or delivery preferences', async () => {
    prepareEmail();
    page.sendTemplate.set(page.templateOptions()[0]);
    page.form.patchValue({ name: 'Appeal', subject: 'Subject', contact_group_ids: ['group-1'] });
    page.emailMode.set(1);
    page.sendContent.controls.schedule_time.setValue('14:30');
    page.editSendEmail();
    expect(page.sendStep()).toBe('customize');
    expect(page.sendDocument()).toBeNull();
    const finishing = page.continueSendComposer();
    http.expectOne(req => req.body?.compose?.action === 'save').flush({ draft_id: 'draft-1', revision: 'etag-1' });
    await new Promise(resolve => setTimeout(resolve, 0));
    http.expectOne(req => req.body?.compose?.action === 'preview').flush({ html: '<p>Reviewed</p>' });
    await finishing;
    expect(page.sendStep()).toBe('review');
    expect(page.form.controls.contact_group_ids.value).toEqual(['group-1']);
    expect(page.emailMode()).toBe(1);
    expect(page.sendContent.controls.schedule_time.value).toBe('14:30');
    http.expectNone(req => req.body?.compose?.action === 'snapshot');
  });

  it('keeps optional editing open when persistence fails', async () => {
    prepareEmail();
    page.sendTemplate.set(page.templateOptions()[0]);
    page.editSendEmail();
    page.form.patchValue({ name: 'Draft', subject: 'Subject', from_email_address_id: 'sender-1' });
    const finishing = page.finishSendEditing();
    http.expectOne(req => req.body?.compose?.action === 'save').flush({}, { status: 409, statusText: 'Conflict' });
    await finishing;
    expect(page.sendStep()).toBe('customize');
    expect(page.composeStatus()).toBe('Unable to save');
  });

  it('uses fixed audiences for new drafts and detects only supported fundraising blocks', () => {
    expect(page.sendContent.controls.audience_policy.value).toBe('fixed');
    page.sendDocument.set({ schemaVersion: 1, previewText: '', blocks: [{ ...newEmailBlock('text'), text: 'campaign-progress' }] });
    expect(page.hasDynamicFundraising()).toBe(false);
    page.sendDocument.set({ schemaVersion: 1, previewText: '', blocks: [{ ...newEmailBlock('campaign-progress'), resourceType: 'campaign', resourceId: 'campaign-1' }] });
    expect(page.hasDynamicFundraising()).toBe(true);
    page.emailMode.set(1);
    page.form.controls.email_group_type.setValue('individual');
    page.sendContent.controls.audience_policy.setValue('dynamic');
    expect(page.isDynamicScheduledAudience()).toBe(false);
    page.form.controls.email_group_type.setValue('managed');
    expect(page.isDynamicScheduledAudience()).toBe(true);
  });
  it('validates organization wall time, DST transitions, missing zones and past schedules', () => {
    const before = Date.UTC(2026, 0, 1);
    expect(organizationScheduleError(new Date(2026, 2, 8), '02:30', 'America/New_York', before)).toContain('daylight-saving');
    expect(organizationScheduleError(new Date(2026, 10, 1), '01:30', 'America/New_York', before)).toContain('daylight-saving');
    expect(organizationScheduleError(new Date(2026, 10, 1), '03:17', 'America/New_York', before)).toBe('');
    expect(organizationScheduleError(new Date(2026, 10, 1), '25:00', 'America/New_York', before)).toContain('send time');
    expect(organizationScheduleError(new Date(2026, 10, 1), '09:00', '', before)).toContain('time zone');
    expect(organizationScheduleError(new Date(2025, 10, 1), '09:00', 'America/New_York', before)).toContain('future');
  });
  it('allows one confirmation and rejects changes made while it is open', async () => {
    prepareEmail();
    page.form.controls.email_group_type.setValue('all');
    page.emailAudienceSummary.set({total: 1, eligible: 1, excluded: 0, duplicateAddresses: 0});
    page.sendStep.set('review');
    page.form.markAsPristine(); page.sendContent.markAsPristine();
    let accept!: () => void;
    confirmDialog.mockReset();
    confirmDialog.mockImplementation((options: any) => {
      accept = options.okButton.click;
      return { hide: vi.fn(), destroy: vi.fn() };
    });
    const first = page.submitReviewedEmail();
    await page.submitReviewedEmail();
    expect(confirmDialog).toHaveBeenCalledTimes(1);
    page.form.controls.subject.setValue('Changed during confirmation');
    accept();
    await first;
    expect(page.composeError()).toContain('changed during confirmation');
    http.expectNone(request => request.body?.compose?.action === 'snapshot');
    confirmDialog.mockReset();
  });
  it('uses server delivery capabilities without changing a restored mode', () => {
    prepareEmail();
    page.emailMode.set(1);
    page.deliveryCapabilities.set({ scheduling: false, automation: false, dynamic_audience: false });
    page.chooseDeliveryMode(2);
    expect(page.emailMode()).toBe(1);
    expect(page.deliveryAllowed('scheduling')).toBe(false);
    page.deliveryCapabilities.set(null);
    expect(page.deliveryAllowed('scheduling')).toBe(true);
  });
  it('reconciles unknown submission status before allowing a retry', async () => {
    prepareEmail(); page.sendDraftId.set('draft-1'); page.sendStep.set('review');
    page.submissionOutcome.set('unknown');
    await page.submitReviewedEmail();
    http.expectNone(request => request.body?.compose?.action === 'snapshot');
    const check = page.reconcileSubmission();
    http.expectOne(request => request.body?.compose?.action === 'read').flush({ lifecycle_status: 'queued' });
    await check;
    expect(page.submissionOutcome()).toBe('accepted');
    expect(page.submissionReceipt()).toContain('delivery record');
  });
  it('keeps an unavailable submission status blocked and permits a retry only after draft status', async () => {
    prepareEmail(); page.sendDraftId.set('draft-1'); page.submissionOutcome.set('unknown');
    const failed = page.reconcileSubmission();
    http.expectOne(request => request.body?.compose?.action === 'read').flush({}, { status: 503, statusText: 'Unavailable' });
    await failed;
    expect(page.submissionOutcome()).toBe('unknown');
    expect(page.composeBusy()).toBe(false);
    const retry = page.reconcileSubmission();
    http.expectOne(request => request.body?.compose?.action === 'read').flush({ lifecycle_status: 'draft' });
    await retry;
    expect(page.submissionOutcome()).toBe('idle');
  });
  it('blocks delivery when the reviewed schedule time changes', async () => {
    prepareEmail(); page.sendStep.set('review');
    page.sendContent.controls.schedule_time.markAsDirty();
    await page.submitReviewedEmail();
    expect(page.composeError()).toContain('review the latest');
    http.expectNone(request => request.method !== 'GET');
  });

  it('sends one-time email with source fields and canonical organization recipients', () => {
    prepareEmail();
    deliverReviewedContract();
    const request = http.expectOne((request) => request.url.endsWith('/crm/emails/send'));
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toMatchObject({
      group_ids: ['org-1'],
      email_address_id: 'sender-1',
      email_template_id: 'immutable-snapshot',
      email_type: 'ad-hoc',
      group_type: 'all',
    });
    expect(request.request.body.first_name).toBeUndefined();
    request.flush({});
  });

  it('passes the accepted queued send ID to Sent without sending again', () => {
    prepareEmail();
    deliverReviewedContract();
    http.expectOne(request => request.url.endsWith('/crm/emails/send')).flush({
      status: 'success', processing_status: 'queued', sent_email_id: 'accepted-send',
    });
    expect(page.submissionOutcome()).toBe('accepted');
    expect(page.submissionReceipt()).toContain('accepted for sending');
    page.viewSubmittedCommunication();
    expect(navigate).toHaveBeenCalledWith(['/crm/email-marketing'], {
      queryParams: { pending_sent_email: 'accepted-send' },
    });
    http.expectNone(request => request.url.endsWith('/crm/emails/send'));
  });

  it('does not navigate to Sent for a business rejection returned as HTTP 200', () => {
    prepareEmail();
    deliverReviewedContract();
    http.expectOne(request => request.url.endsWith('/crm/emails/send')).flush({
      status: 'failed', message: 'Rejected',
    });
    expect(navigate).not.toHaveBeenCalled();
    expect(page.saving()).toBe(false);
  });

  it('schedules with the source notification envelope and local calendar date', () => {
    prepareEmail();
    page.emailMode.set(1);
    page.form.controls.notify_date.setValue(new Date(2099, 2, 1));
    deliverReviewedContract();
    const request = http.expectOne((request) => request.url.endsWith('/crm/emails/schedules'));
    expect(request.request.body).toEqual({
      schedule_notification: {
        group_type: 'all',
        group_ids: ['org-1'],
        contact_group_ids: ['org-1'],
        from_address: 'sender@example.invalid',
        from_address_id: 'sender-1',
        template_id: 'immutable-snapshot',
        schedule_local: '2099-03-01T09:00',
        notification_id: 'draft-1',
        notify_date: '2099-3-1',
      },
    });
    request.flush({});
  });

  it('rejects unverified senders, unavailable recipients and invalid schedule times', () => {
    prepareEmail();
    page.fromEmailOptions.set([{ id: 'sender-1', status_state: 'pending' }]);
    deliverReviewedContract();
    expect(page.statusMessage()).toContain('verified sender');
    page.fromEmailOptions.set([{ id: 'sender-1', status_state: 'verified' }]);
    page.form.patchValue({ email_group_type: 'managed', contact_group_ids: ['foreign-group'] });
    deliverReviewedContract();
    expect(page.statusMessage()).toContain('recipient group');
    page.form.controls.email_group_type.setValue('all');
    page.emailMode.set(1);
    page.form.controls.notify_date.setValue(new Date(2099, 0, 1));
    page.sendContent.controls.schedule_time.setValue('25:90');
    deliverReviewedContract();
    expect(page.statusMessage()).toContain('valid date and time');
    http.expectNone((request) => request.method !== 'GET');
  });

  it('removes hidden unavailable trigger IDs before snapshot and requires reviewing the selection', async () => {
    prepareEmail();
    page.emailMode.set(2); page.sendStep.set('review');
    page.supportedSendTriggers.set(['birthday']);
    page.templateOptions.set([
      { id: 'birthday-id', name: 'Birthday', email_type: 'trigger', trigger_type: 'birthday' },
      { id: 'legacy-id', name: 'Legacy', email_type: 'trigger', trigger_type: 'unsupported' },
    ]);
    page.form.controls.email_trigger_template_ids.setValue(['birthday-id', 'legacy-id']);
    page.form.markAsPristine();
    await page.submitReviewedEmail();
    expect(page.form.controls.email_trigger_template_ids.value).toEqual(['birthday-id']);
    expect(page.sendStep()).toBe('review');
    expect(page.composeError()).toContain('unavailable trigger selections');
    expect(page.form.dirty).toBe(true);
    http.expectNone(request => request.body?.compose?.action === 'snapshot');
    http.expectNone(request => request.method === 'PUT');
  });

  it('updates trigger settings with PUT and explicitly disables deselected known triggers', () => {
    prepareEmail();
    page.emailMode.set(2);
    page.templateOptions.set([
      { id: 'welcome', email_type: 'trigger', trigger_type: 'welcome', template_type: 'custom' },
      { id: 'thanks', email_type: 'trigger', trigger_type: 'thanks', template_type: 'custom' },
    ]);
    page.form.controls.email_trigger_template_ids.setValue(['welcome']);
    deliverReviewedContract();
    const request = http.expectOne((request) => request.url.endsWith('/crm/emails/trigger'));
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      account_id: 'staff-1',
      owner_account_id: 'org-1',
      email_triggers: { sender_email_address_id: 'sender-1', welcome: true, thanks: false, template_overrides: { welcome: 'immutable-snapshot' } },
    });
    request.flush({});
    expect(page.triggerSaveConfirmation()).toContain('Triggers saved successfully: welcome');
    expect(page.triggerSaveConfirmation()).toContain('No immediate bulk email was sent');
    expect(page.composeStatus()).toBe('Trigger settings saved successfully');
    expect(page.form.pristine).toBe(true);
    void page.submitReviewedEmail();
    http.expectNone(request => request.body?.compose?.action === 'snapshot');
    page.form.controls.subject.setValue('Changed after activation');
    expect(page.triggerSaveConfirmation()).toBe('');
  });

  it('previews the selected send template without sending or overwriting its draft', () => {
    prepareEmail();
    page.form.controls.body.setValue('Description only');
    page.previewEmail();
    http
      .expectOne((request) => request.url.endsWith('/templates/html'))
      .flush({ template_html: '<main>[MESSAGE][ACTIONS]</main>', action_html: '' });
    expect(page.templatePreviewHtml()).toContain('Hello [DONOR]');
    expect(page.form.controls.body.value).toBe('Description only');
    http.expectNone((request) => request.url.endsWith('/send'));
  });

  it('fails closed after account context changes', () => {
    prepareEmail();
    vi.spyOn(TestBed.inject(AuthSessionService), 'session').mockReturnValue({
      accountType: 'organization',
      accountId: 'different-org',
      organizationId: 'different-org',
    } as never);
    deliverReviewedContract();
    expect(page.statusMessage()).toContain('account context changed');
    http.expectNone((request) => request.method !== 'GET');
  });

  it('loads campaign options from the selected template form value', () => {
    prepareEmail();
    page.templateOptions.set([
      {
        id: 'campaign-template',
        email_type: 'schedule',
        sendable: true,
        event_type: 'campaign',
        description: 'Invite people to a campaign',
      },
    ]);
    page.form.controls.email_template_id.setValue('campaign-template');
    page.selectEmailTemplate();
    expect(page.form.controls.body.value).toBe('Invite people to a campaign');
    http
      .expectOne((request) => request.url.endsWith('/campaigns'))
      .flush([
        { campaign_id: 'active', name: 'Active campaign', status_state: 'running' },
        { campaign_id: 'closed', name: 'Closed campaign', status_state: 'closed' },
      ]);
    expect(page.emailEventOptions().map((event) => event['id'])).toEqual(['active']);
  });
  it.each([0, 1])('requires and saves a channel association in email mode %s', (mode: number) => {
    prepareEmail();
    page.emailMode.set(mode);
    page.form.controls.notify_date.setValue(new Date(2099, 2, 1));
    page.templateOptions.set([
      { id: 'template-1', email_type: 'schedule', sendable: true, event_type: 'campaign' },
    ]);
    page.selectEmailTemplate();
    http
      .expectOne((request) => request.url.endsWith('/campaigns'))
      .flush([
        { qrcode_id: 'active', name: 'Active', status_state: 'running' },
        { qrcode_id: 'expired', name: 'Expired', status_state: 'expired' },
      ]);
    expect(page.emailEventOptions().map((event) => event['id'])).toEqual(['active']);
    deliverReviewedContract();
    http.expectNone((request) => request.method === 'POST');
    page.form.controls.email_event_id.setValue('active');
    deliverReviewedContract();
    const request = http.expectOne((request) =>
      request.url.endsWith(mode === 1 ? '/schedules' : '/send'),
    );
    expect(
      mode === 1 ? request.request.body.schedule_notification : request.request.body,
    ).toMatchObject({ event_id: 'active', event_type: 'campaign' });
    request.flush({});
  });

  it.each([0, 1])(
    'requires and saves a Class/Workshop association in email mode %s',
    (mode: number) => {
      prepareEmail();
      page.emailMode.set(mode);
      page.form.controls.notify_date.setValue(new Date(2099, 2, 1));
      page.templateOptions.set([
        { id: 'template-1', email_type: 'schedule', sendable: true, event_type: 'class' },
      ]);
      expect(page.emailHasEventSelection()).toBe(true);
      expect(page.emailEventLabel()).toBe('Class/Workshop');
      page.selectEmailTemplate();
      http
        .expectOne((request) => request.url.endsWith('/classes'))
        .flush([
          {
            class_id: 'active',
            campaign_id: 'unrelated-campaign',
            name: 'Active',
            status_state: 'active',
          },
          { class_id: 'expired', name: 'Expired', status_state: 'expired' },
        ]);
      expect(page.emailEventOptions().map((event) => event['id'])).toEqual(['active']);
      deliverReviewedContract();
      http.expectNone((request) => request.method === 'POST');
      page.form.controls.email_event_id.setValue('active');
      deliverReviewedContract();
      const request = http.expectOne((request) =>
        request.url.endsWith(mode === 1 ? '/schedules' : '/send'),
      );
      expect(
        mode === 1 ? request.request.body.schedule_notification : request.request.body,
      ).toMatchObject({ event_id: 'active', event_type: 'class' });
      request.flush({});
    },
  );

  it('preserves the saved schedule association when channel choices reload', () => {
    prepareEmail();
    page.emailMode.set(1);
    page.templateOptions.set([{ id: 'template-1', event_type: 'campaign' }]);
    page.form.controls.email_event_id.setValue('saved-campaign');
    page.selectEmailTemplate(true);
    http
      .expectOne((request) => request.url.endsWith('/campaigns'))
      .flush([{ campaign_id: 'saved-campaign', name: 'Saved campaign', status_state: 'running' }]);
    expect(page.form.controls.email_event_id.value).toBe('saved-campaign');
  });

  it('clears the previous association and cancels lookup when switching to a generic template', () => {
    prepareEmail();
    page.templateOptions.set([
      { id: 'template-1', event_type: 'campaign' },
      { id: 'generic', name: 'Generic' },
    ]);
    page.selectEmailTemplate();
    const pending = http.expectOne((request) => request.url.endsWith('/campaigns'));
    page.form.controls.email_event_id.setValue('old-channel');
    page.form.controls.email_template_id.setValue('generic');
    page.selectEmailTemplate();
    expect(pending.cancelled).toBe(true);
    expect(page.form.controls.email_event_id.value).toBe('');
    expect(page.emailEventOptions()).toEqual([]);
    expect(page.emailEventLabel()).toBe('Channel Event');
    expect(page.emailHasEventSelection()).toBe(false);
  });

  it('keeps trigger emails independent of channel lookups', () => {
    prepareEmail();
    page.emailMode.set(2);
    page.templateOptions.set([{ id: 'template-1', event_type: 'class' }]);
    page.selectEmailTemplate();
    expect(page.emailHasEventSelection()).toBe(false);
    http.expectNone((request) => request.url.endsWith('/classes'));
  });

  it('accepts the workshop alias and excludes closed classes', () => {
    prepareEmail();
    page.templateOptions.set([{ id: 'template-1', event_type: 'workshop' }]);
    page.selectEmailTemplate();
    http
      .expectOne((request) => request.url.endsWith('/classes'))
      .flush({
        classes: [
          { class_id: 'open', name: 'Open', status_state: 'active' },
          { class_id: 'closed', name: 'Closed', status_state: 'closed' },
        ],
      });
    expect(page.emailEventLabel()).toBe('Class/Workshop');
    expect(page.emailEventOptions().map((event) => event['id'])).toEqual(['open']);
  });

  it.each(['', 'historical', 'active'])(
    'updates an existing schedule without losing its saved association %s',
    (eventId: string) => {
      prepareEmail();
      snapshot.paramMap = convertToParamMap({ id: 'schedule-1' });
      page.emailMode.set(1);
      page.templateOptions.set([
        { id: 'template-1', email_type: 'schedule', sendable: true, event_type: 'campaign' },
      ]);
      (page as unknown as { patchRecord(response: unknown): void }).patchRecord({
        schedule_notification: {
          template_id: 'template-1',
          from_address_id: 'sender-1',
          group_type: 'all',
          notify_date: '2099-03-01',
          event_id: eventId,
        },
      });
      for (const request of http.match((request) => request.method === 'GET')) {
        request.flush(
          request.request.url.endsWith('/campaigns')
            ? [{ campaign_id: 'active', name: 'Active campaign', status_state: 'running' }]
            : [],
        );
      }
      expect(page.form.controls.email_event_id.value).toBe(eventId);
      deliverReviewedContract();
      const save = http.expectOne(
        (request) => request.method === 'PUT' && request.url.endsWith('/schedules/schedule-1'),
      );
      const notification = save.request.body.schedule_notification;
      expect(notification.template_id).toBe('immutable-snapshot');
      if (eventId) expect(notification.event_id).toBe(eventId);
      else {
        expect(notification.event_id).toBeUndefined();
        expect(notification.event_type).toBeUndefined();
      }
      save.flush({});
    },
  );

  it('uses the selected dropdown value before the reactive form updates', () => {
    prepareEmail();
    page.templateOptions.set([
      { id: 'class-template', event_type: 'class', description: 'Class description' },
    ]);
    page.onEmailTemplateChange({ isInteracted: true, value: 'class-template' });
    expect(page.form.controls.email_template_id.value).toBe('class-template');
    expect(page.form.controls.body.value).toBe('Class description');
    http.expectOne((request) => request.url.endsWith('/classes')).flush([]);
  });

  it('does not clear a saved association on a programmatic dropdown change', () => {
    prepareEmail();
    page.form.controls.email_event_id.setValue('saved-channel');
    page.onEmailTemplateChange({ isInteracted: false, value: 'template-1' });
    expect(page.form.controls.email_event_id.value).toBe('saved-channel');
    http.expectNone((request) => request.url.endsWith('/campaigns'));
  });

  it.each([0, 1])('uses the class open flag in email mode %s', (mode: number) => {
    prepareEmail();
    page.emailMode.set(mode);
    page.templateOptions.set([{ id: 'template-1', event_type: 'class' }]);
    page.selectEmailTemplate();
    http.expectOne(request => request.url.endsWith('/classes')).flush({ classes: [
      { class_id: 'pickleball', name: 'Pickleball with transportation beta test', status_state: 'created', open: true },
      { class_id: 'closed', name: 'Closed class', status_state: 'active', open: false },
      { class_id: 'displayed', name: 'Legacy published class', display: true },
      { class_id: 'hidden', name: 'Hidden class', status_state: 'running', display: false },
    ] });
    expect(page.emailEventOptions().map(event => event['id'])).toEqual(['pickleball', 'displayed']);
  });

  it('loads the newly selected audience mode before the radio form callback updates', () => {
    prepareEmail();
    page.form.controls.email_group_type.setValue('all');
    page.selectEmailAudienceMode('managed');
    expect(page.form.controls.email_group_type.value).toBe('managed');
    http.expectOne(request => request.url.endsWith('/types/managed')).flush([{ contact_group_id: 'group-1', name: 'Test group' }]);
    expect(page.emailGroupOptions()[0]['id']).toBe('group-1');
  });

  it('distinguishes failed group loads from empty results and retries without losing selection', () => {
    prepareEmail();
    page.form.controls.contact_group_ids.setValue(['group-1']);
    page.form.controls.email_group_type.setValue('managed');
    page.loadEmailGroups(true);
    expect(page.emailGroupsLoading()).toBe(true);
    http
      .expectOne((request) => request.url.endsWith('/types/managed'))
      .flush({}, { status: 504, statusText: 'Gateway Timeout' });
    expect(page.emailGroupsLoading()).toBe(false);
    expect(page.emailGroupsError()).toBe(true);
    expect(page.form.controls.contact_group_ids.value).toEqual(['group-1']);
    page.loadEmailGroups(true);
    expect(page.emailGroupsError()).toBe(false);
    expect(page.emailGroupsLoading()).toBe(true);
    http
      .expectOne((request) => request.url.endsWith('/types/managed'))
      .flush([{ contact_group_id: 'group-1', name: 'Internal Newsletter Test' }]);
    expect(page.emailGroupsLoading()).toBe(false);
    expect(page.emailGroupOptions()[0]['id']).toBe('group-1');
    expect(page.form.controls.contact_group_ids.value).toEqual(['group-1']);
    page.loadEmailGroups();
    http.expectOne((request) => request.url.endsWith('/types/managed')).flush([]);
    expect(page.emailGroupsError()).toBe(false);
    expect(page.emailGroupOptions()).toEqual([]);
  });

  it('cancels obsolete recipient-group loads and blocks unsupported segmented delivery', () => {
    prepareEmail();
    page.form.controls.email_group_type.setValue('managed');
    page.loadEmailGroups();
    const first = http.expectOne((request) => request.url.endsWith('/types/managed'));
    page.form.controls.email_group_type.setValue('segmented');
    page.loadEmailGroups();
    expect(first.cancelled).toBe(true);
    http
      .expectOne((request) => request.url.endsWith('/types/segmented'))
      .flush([{ contact_group_id: 'segment-1', name: 'Segment' }]);
    page.form.controls.contact_group_ids.setValue(['segment-1']);
    deliverReviewedContract();
    http.expectNone(request => request.url.endsWith('/send'));
    expect(page.emailAudienceError()).toContain('not supported');
    expect(page.saving()).toBe(false);
    expect(page.form.controls.contact_group_ids.value).toEqual(['segment-1']);
    expect(navigate).not.toHaveBeenCalled();
  });

  it('cancels drag/drop actions but permits toolbar formatting', () => {
    start();
    const drop = { type: 'drop', cancel: false };
    const drag = { type: 'dragstart', cancel: false };
    const bold = { type: 'actionBegin', cancel: false };
    page.onTemplateEditorAction(drop);
    page.onTemplateEditorAction(drag);
    page.onTemplateEditorAction(bold);
    expect(drop.cancel).toBe(true);
    expect(drag.cancel).toBe(true);
    expect(bold.cancel).toBe(false);
  });
  it('shows server-deduplicated recipient totals and cancels stale selections', () => {
    start();
    page.form.controls.contact_group_ids.setValue(['a', 'b']);
    page.refreshEmailAudience();
    const first = http.expectOne((r) => r.body?.summary_only === true);
    expect(first.request.body).toEqual({
      summary_only: true,
      channel: 'email',
      group_type: 'managed',
      group_ids: ['a', 'b'],
    });
    page.form.controls.contact_group_ids.setValue(['b']);
    page.refreshEmailAudience();
    expect(first.cancelled).toBe(true);
    http
      .expectOne((r) => r.body?.summary_only === true)
      .flush({
        unique_contact_count: 10,
        eligible_recipient_count: 7,
        excluded_contact_count: 2,
        duplicate_destination_count: 1,
      });
    expect(page.emailAudienceSummary()).toEqual({
      total: 10,
      eligible: 7,
      excluded: 2,
      duplicateAddresses: 1,
    });
    page.form.controls.contact_group_ids.setValue([]);
    page.refreshEmailAudience();
    expect(page.emailAudienceSummary()).toBeNull();
    expect(page.emailAudienceLoading()).toBe(false);
  });

  it('distinguishes an unavailable estimate from a true zero and supports retry', () => {
    start();
    page.form.controls.email_group_type.setValue('all');
    page.refreshEmailAudience();
    http.expectOne((r) => r.body?.summary_only === true).flush([]);
    expect(page.emailAudienceSummary()).toBeNull();
    expect(page.emailAudienceError()).toContain('unavailable');
    page.refreshEmailAudience();
    http
      .expectOne((r) => r.body?.summary_only === true)
      .flush({}, { status: 503, statusText: 'Unavailable' });
    expect(page.emailAudienceLoading()).toBe(false);
    expect(page.emailAudienceError()).toContain('retry');
    page.refreshEmailAudience();
    const retry = http.expectOne((r) => r.body?.summary_only === true);
    expect(retry.request.body.group_ids).toEqual([]);
    retry.flush({
      unique_contact_count: 5,
      eligible_recipient_count: 0,
      excluded_contact_count: 5,
      duplicate_destination_count: 0,
    });
    expect(page.emailAudienceSummary()?.eligible).toBe(0);
    expect(page.emailAudienceError()).toBe('');
  });
  it('offers recovery without automatically submitting or changing the confirmed revision', async () => {
    const { newEmailBlock, validateEmail } = await import('../../shared/email-builder/email-document');
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start();
    vi.spyOn(page, 'builderEnabled').mockReturnValue(true);
    vi.spyOn(page, 'isEdit').mockReturnValue(true);
    const document = { schemaVersion: 1, previewText: '', blocks: [{ ...newEmailBlock('text'), text: '<p>Saved content</p>' }] };
    const record = { name: 'Saved', subject: 'Saved subject', description: 'Description', editor_json: JSON.stringify(document), editor_revision: 5, template_type: 'custom' };
    expect(validateEmail(JSON.parse(record.editor_json))).toBeNull();
    expect(() => structuredClone(JSON.parse(record.editor_json))).not.toThrow();
    (page as any).patchRecord(record);
    const recovery = (page as any).emailRecovery;
    expect(page.editorLoadError()).toBe('');
    expect(page.editType()).toBe('template');
    expect(recovery).not.toBeNull();
    recovery.write({ ...record, name: 'Recovered', subject: 'Recovered subject' }, 5);
    (page as any).patchRecord(record);
    expect(page.recoveredEmailDraft()?.revision).toBe(5);
    expect(page.form.controls.name.value).toBe('Saved');
    http.expectNone(request => request.method !== 'GET');
    page.restoreEmailDraft();
    expect(page.form.controls.name.value).toBe('Recovered');
    expect(page.emailSaveState()?.revision).toBe(5);
    expect(page.emailSaveState()?.dirty).toBe(true);
    (page as any).emailAutosave.dispose();
    recovery.clear();
  });

  it('refuses to restore a recovery copy over a newer server revision', async () => {
    const { newEmailBlock, validateEmail } = await import('../../shared/email-builder/email-document');
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start(); vi.spyOn(page, 'builderEnabled').mockReturnValue(true); vi.spyOn(page, 'isEdit').mockReturnValue(true);
    const record = { name: 'Newer', subject: 'Subject', description: 'Description', editor_json: JSON.stringify({ schemaVersion: 1, previewText: '', blocks: [{ ...newEmailBlock('text'), text: '<p>Saved content</p>' }] }), editor_revision: 7, template_type: 'custom' };
    (page as any).patchRecord(record);
    const recovery = (page as any).emailRecovery;
    recovery.write({ ...record, name: 'Stale' }, 6);
    (page as any).patchRecord(record);
    expect(page.canRestoreEmailDraft).toBe(false);
    page.restoreEmailDraft();
    expect(page.form.controls.name.value).toBe('Newer');
    expect(page.recoveredEmailDraft()?.revision).toBe(6);
    http.expectNone(request => request.method !== 'GET');
    page.discardRecoveredEmailDraft();
    expect(recovery.read()).toBeNull();
    (page as any).emailAutosave.dispose();
  });

  it('blocks saving when the requested template is missing instead of opening an empty editor', () => {
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start();
    expect(page.recordLoadError()).toBe(true);
    page.form.controls.name.setValue('Do not overwrite');
    page.save();
    http.expectNone(request => request.method !== 'GET');
  });

  it('rejects a successful response envelope with no template data', () => {
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start({ data: null });
    expect(page.recordLoadError()).toBe(true);
    page.save();
    http.expectNone(request => request.method !== 'GET');
  });

  it('reports a failed template-read response and prevents overwriting saved content', () => {
    snapshot.paramMap = convertToParamMap({ emailtemplateid: 'template-1' });
    start({ errorType: 'UnauthorizedAccessException', errorMessage: 'Private storage diagnostic' });
    expect(page.recordLoadError()).toBe(true);
    expect(page.statusMessage()).not.toContain('Private storage diagnostic');
    expect(page.statusMessage()).toContain('server could not complete');
    page.save();
    http.expectNone(request => request.method !== 'GET');
  });

  it('loads individual contacts in pages and retains selected choices across searches', async () => {
    snapshot.data.editType = 'email'; start();
    expect(page.availableEmailRecipientTypes().some(row => row['id'] === 'individual')).toBe(false);
    page.sendDraftCapabilities.set(['individual-contacts']);
    expect(page.availableEmailRecipientTypes().some(row => row['id'] === 'individual')).toBe(true);
    const compose = vi.spyOn(page as any, 'composeRequest').mockResolvedValueOnce({ contacts: [{ id: 'a', name: 'Alice' }], next_cursor: 'next' })
      .mockResolvedValueOnce({ contacts: [{ id: 'b', name: 'Bob' }], next_cursor: '' });
    await page.loadEmailContacts();
    page.form.controls.email_contact_ids.setValue(['a']);
    await page.loadEmailContacts(true);
    expect(compose).toHaveBeenLastCalledWith({ action: 'contact-options', search: '', selected_ids: ['a'], cursor: 'next' });
    expect(page.emailContactOptions().map(row => row['id'])).toEqual(['a', 'b']);
    expect(page.form.controls.email_contact_ids.value).toEqual(['a']);
  });

  it('uses the backend individual-audience summary and fixes scheduled selection', () => {
    snapshot.data.editType = 'email'; start();
    page.form.controls.email_group_type.setValue('individual');
    page.form.controls.email_contact_ids.setValue(['a', 'b']);
    const summary = http.expectOne(req => req.method === 'POST' && req.body.compose?.action === 'audience-summary');
    expect(summary.request.body.compose.contact_ids).toEqual(['a', 'b']);
    summary.flush({ unique_contact_count: 2, eligible_recipient_count: 1, excluded_contact_count: 1, duplicate_destination_count: 0 });
    expect(page.emailAudienceSummary()?.eligible).toBe(1);
    expect(page.scheduledAudienceLabel()).toContain('only');
    expect((page as any).sendDraftPayload().contact_ids).toEqual(['a', 'b']);
    expect((page as any).sendDraftPayload().group_ids).toEqual([]);
  });

  it('invalidates the inspected recipient page when the audience changes', () => {
    snapshot.data.editType = 'email'; start();
    page.recipientInspectionOpen.set(true);
    page.inspectedRecipients.set([{ contact_id: 'old' }]);
    page.form.controls.contact_group_ids.setValue([]);
    expect(page.recipientInspectionOpen()).toBe(false);
    expect(page.inspectedRecipients()).toEqual([]);
  });
});
