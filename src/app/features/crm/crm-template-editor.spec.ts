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

  afterEach(() => http.verify());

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
    expect(request.request.body).toEqual({ action_section: actions, owner_account_id: 'org-1' });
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
    expect(page.statusMessage()).toBe('Complete the required template fields shown above.');
    http.expectNone((request) => request.method !== 'GET');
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
  }

  it('sends one-time email with source fields and canonical organization recipients', () => {
    prepareEmail();
    page.save();
    const request = http.expectOne((request) => request.url.endsWith('/crm/emails/send'));
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toMatchObject({
      group_ids: ['org-1'],
      email_address_id: 'sender-1',
      email_template_id: 'template-1',
      email_type: 'ad-hoc',
      group_type: 'all',
    });
    expect(request.request.body.first_name).toBeUndefined();
    request.flush({});
  });

  it('schedules with the source notification envelope and local calendar date', () => {
    prepareEmail();
    page.emailMode.set(1);
    page.form.controls.notify_date.setValue(new Date(2099, 2, 1));
    page.save();
    const request = http.expectOne((request) => request.url.endsWith('/crm/emails/schedules'));
    expect(request.request.body).toEqual({
      schedule_notification: {
        group_type: 'all',
        group_ids: ['org-1'],
        contact_group_ids: ['org-1'],
        from_address: 'sender@example.invalid',
        from_address_id: 'sender-1',
        template_id: 'template-1',
        notify_date: '2099-3-1',
      },
    });
    request.flush({});
  });

  it('rejects unverified senders, unavailable recipients and past schedule dates', () => {
    prepareEmail();
    page.fromEmailOptions.set([{ id: 'sender-1', status_state: 'pending' }]);
    page.save();
    expect(page.statusMessage()).toContain('verified sender');
    page.fromEmailOptions.set([{ id: 'sender-1', status_state: 'verified' }]);
    page.form.patchValue({ email_group_type: 'managed', contact_group_ids: ['foreign-group'] });
    page.save();
    expect(page.statusMessage()).toContain('recipient group');
    page.form.controls.email_group_type.setValue('all');
    page.emailMode.set(1);
    page.form.controls.notify_date.setValue(new Date(2000, 0, 1));
    page.save();
    expect(page.statusMessage()).toContain('future schedule date');
    http.expectNone((request) => request.method !== 'GET');
  });

  it('updates trigger settings with PUT and explicitly disables deselected known triggers', () => {
    prepareEmail();
    page.emailMode.set(2);
    page.templateOptions.set([
      { id: 'welcome', email_type: 'trigger', trigger_type: 'welcome', template_type: 'custom' },
      { id: 'thanks', email_type: 'trigger', trigger_type: 'thanks', template_type: 'custom' },
    ]);
    page.form.controls.email_trigger_template_ids.setValue(['welcome']);
    page.save();
    const request = http.expectOne((request) => request.url.endsWith('/crm/emails/trigger'));
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      account_id: 'staff-1',
      owner_account_id: 'org-1',
      email_triggers: { sender_email_address_id: 'sender-1', welcome: true, thanks: false },
    });
    request.flush({});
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
    page.save();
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
    page.save();
    http.expectNone((request) => request.method === 'POST');
    page.form.controls.email_event_id.setValue('active');
    page.save();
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
      page.save();
      http.expectNone((request) => request.method === 'POST');
      page.form.controls.email_event_id.setValue('active');
      page.save();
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
      page.save();
      const save = http.expectOne(
        (request) => request.method === 'PUT' && request.url.endsWith('/schedules/schedule-1'),
      );
      const notification = save.request.body.schedule_notification;
      expect(notification.template_id).toBe('template-1');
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

  it('cancels obsolete recipient-group loads and retains choices on send failure', () => {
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
    page.save();
    http
      .expectOne((request) => request.url.endsWith('/send'))
      .flush({}, { status: 503, statusText: 'Unavailable' });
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
});
