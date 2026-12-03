import { SaveNoticeService } from '../ui/save-notice.service';
import { ThankYouGiftSetupComponent } from '../intake-editor/thank-you-gift-setup.component';
import { DialogUtility } from '@syncfusion/ej2-popups';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { AuctionEditPage } from '../../features/auction/auction-edit.page';
import { RaffleEditPage } from '../../features/raffle/raffle-edit.page';
import { StoreEditPage } from '../../features/store/store-edit.page';
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
import {
  RegistrationAdditionalInfoComponent,
  RegistrationField,
} from './registration-additional-info.component';

vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_t, key) => (key === 'then' ? undefined : class {}),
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
        get: (_t, key) => (key === 'then' ? undefined : class {}),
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
        get: (_t, key) => (key === 'then' ? undefined : class {}),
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
        get: (_t, key) => (key === 'then' ? undefined : class {}),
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
        get: (_t, key) => (key === 'then' ? undefined : class {}),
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
        get: (_t, key) => (key === 'then' ? undefined : class {}),
      },
    ),
);
const confirmation = vi.hoisted(() => ({
  accept: null as (() => void) | null,
}));

describe('Additional information data requests', () => {
  let editor: RegistrationAdditionalInfoComponent;
  let http: HttpTestingController;
  const field: RegistrationField = {
    datafield_id: 'field-1',
    label: 'Meal preference',
    type: 'Text',
    required: true,
    display_order: 1,
    privacy_state: 'public',
    source: 'event',
    source_id: 'event-1',
  };
  it('creates standalone gift questions without requesting Store items', () => {
    const gift = TestBed.runInInjectionContext(() => new ThankYouGiftSetupComponent());
    const save = vi.spyOn(gift.saved, 'emit');
    gift.form.patchValue({ name: 'Supporter T-shirt', minimum: 20, frequency: 'both', sizes: 'S, M, L' });
    gift.save();
    const questions = save.mock.calls[0][0]!;
    expect(questions.map(item => item.type)).toEqual(['Boolean', 'List', 'Text', 'Address']);
    expect(questions[0].intake_condition).toEqual({ minimum_amount: 20, exclusive_minimum: true, frequency: 'both' });
    expect(questions[1].intake_condition?.depends_on).toBe(questions[0].datafield_id);
    editor.source = 'campaign';
    editor.addGiftRequests(questions);
    expect(editor.fields()).toHaveLength(4);
    http.expectNone(request => request.url.includes('store'));
  });

  it('toggles campaign questions without changing their IDs or other metadata', () => {
    editor.source = 'campaign';
    editor.draftFields = [{ ...field, source: 'campaign', enabled: true }];
    editor.ngOnChanges();
    const publish = vi.spyOn(editor.draftFieldsChange, 'emit');
    editor.updateFieldToggle(editor.fields()[0], 'enabled', false);
    expect(editor.fields()[0].datafield_id).toBe(field.datafield_id);
    expect(editor.fields()[0]['enabled']).toBe(false);
    expect(editor.fields()[0].required).toBe(true);

    expect(publish).toHaveBeenCalled();
    editor.updateFieldToggle(editor.fields()[0], 'enabled', true);
    expect(editor.fields()[0]['enabled']).toBe(true);
  });

  it('enforces the ten-required limit for inline toggles', () => {
    editor.source = 'campaign';
    editor.draftFields = Array.from({ length: 11 }, (_, index) => ({ ...field, datafield_id: String(index), required: index < 10 }));
    editor.ngOnChanges();
    editor.updateFieldToggle(editor.fields()[10], 'required', true);
    expect(editor.fields().filter(item => item.required).length).toBe(10);
    expect(editor.fieldError()).toContain('10');
  });

  it('opens address presets as unsaved customizable fields', () => {
    editor.source = 'campaign';
    editor.addSuggestedField({ label: 'Mailing address', type: 'Address' });
    expect(editor.form.controls.type.value).toBe('Address');
    expect(editor.form.controls.label.value).toBe('Mailing address');
    expect(editor.fields()).toHaveLength(0);
    expect(editor.editorOpen()).toBe(true);
  });

  it('routes Monthly Giving to existing settings without creating a question', () => {
    editor.source = 'campaign';
    const navigate = vi.spyOn(editor.givingOptionsRequested, 'emit');
    editor.chooseRequest(editor.requestCatalog.find(item => item.id === 'monthly')!);
    expect(navigate).toHaveBeenCalledOnce();
    expect(editor.fields()).toHaveLength(0);
    expect(editor.editorOpen()).toBe(false);
  });

  it('starts referral requests as dropdowns with nonprofit-defined options', () => {
    editor.source = 'campaign';
    editor.chooseRequest(editor.requestCatalog.find(item => item.id === 'referral')!);
    expect(editor.form.controls.type.value).toBe('List');
    expect(editor.options()).toHaveLength(0);
    expect(editor.fields()).toHaveLength(0);
  });

  it('reorders request IDs without changing historical identity or question settings', () => {
    editor.source = 'campaign';
    editor.draftFields = [{ ...field, datafield_id: 'first', display_order: 1 }, { ...field, datafield_id: 'second', display_order: 2 }];
    editor.ngOnChanges();
    editor.moveRequest(editor.fields()[1], -1);
    expect(editor.fields().map(item => item.datafield_id)).toEqual(['second', 'first']);
    expect(editor.fields().map(item => item.display_order)).toEqual([1, 2]);
    expect(editor.fields().every(item => item.required)).toBe(true);
  });

  it('prevents read-only request edits and hides disabled questions in draft preview', () => {
    editor.source = 'campaign';
    editor.draftFields = [{ ...field, enabled: false }];
    editor.ngOnChanges();
    editor.readOnly = true;
    editor.updateFieldToggle(editor.fields()[0], 'enabled', true);
    editor.chooseRequest(editor.requestCatalog.find(item => item.id === 'custom')!);
    expect(editor.fields()[0]['enabled']).toBe(false);
    expect(editor.previewFields).toHaveLength(0);
    expect(editor.editorOpen()).toBe(false);
  });

  it('opens gift setup without inserting an unsupported question or publishing', () => {
    editor.source = 'campaign';
    const publish = vi.spyOn(editor.draftFieldsChange, 'emit');
    editor.chooseRequest(editor.requestCatalog.find(item => item.id === 'gift')!);
    expect(editor.giftSetupOpen()).toBe(true);
    expect(publish).not.toHaveBeenCalled();
  });

  const request = (method: string, path: string) =>
    http.expectOne((req) => req.method === method && req.url.endsWith(path));
  beforeEach(() => {
    vi.spyOn(DialogUtility, 'confirm').mockImplementation((options: any) => {
      confirmation.accept = options.okButton.click;
      return { hide: vi.fn(), destroy: vi.fn() } as any;
    });
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: Router, useValue: { navigate: vi.fn() } },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { data: {}, paramMap: convertToParamMap({}), queryParamMap: convertToParamMap({}) },
          },
        },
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
    editor = TestBed.runInInjectionContext(() => new RegistrationAdditionalInfoComponent());
    editor.moduleId = 'event-1';
    editor.enabled = true;
  });
  afterEach(() => {
    http.verify();
    vi.restoreAllMocks();
  });

  it('creates a phone request with gift-only contact help', () => {
    editor.source = 'campaign';
    editor.moduleId = 'campaign-1';
    editor.chooseRequest(editor.requestCatalog.find(preset => preset.id === 'phone')!);
    editor.saveField();
    expect(editor.fieldError()).toBe('');
    expect(editor.fields()[0]).toMatchObject({
      type: 'Phone', enabled: true,
      help_text: 'A contact number for questions about this gift only.',
    });
  });

  it('blocks Government ID questions in campaign drafts with a validation message', () => {
    editor.source = 'campaign';
    editor.moduleId = 'campaign-1';
    const publish = vi.spyOn(editor.draftFieldsChange, 'emit');
    editor.openEditor();
    editor.form.patchValue({ label: 'Please provide your Government ID number', type: 'Text' });
    editor.saveField();
    expect(editor.fieldError()).toContain('Government ID');
    expect(publish).not.toHaveBeenCalled();
    expect(editor.fields()).toHaveLength(0);
  });

  it('still allows campaign questions that do not request a government ID', () => {
    editor.source = 'campaign';
    editor.moduleId = 'campaign-1';
    editor.openEditor();
    editor.form.patchValue({ label: 'Any dietary requirements?', type: 'Text' });
    editor.saveField();
    expect(editor.fieldError()).toBe('');
    expect(editor.fields()).toHaveLength(1);
  });

  it('keeps campaign drafts local with stable IDs when editing and new IDs when duplicating', () => {
    editor.source = 'campaign';
    editor.moduleId = 'campaign-1';
    const changed = vi.fn();
    editor.draftFieldsChange.subscribe(changed);
    editor.openEditor();
    editor.form.patchValue({ label: 'Gift instructions', type: 'LongText', required: true });
    editor.saveField();
    expect(editor.fieldError()).toBe('');
    expect(changed).toHaveBeenCalledTimes(1);
    const original = editor.fields()[0];
    expect(original.datafield_id).toMatch(/^[a-f0-9-]{36}$/);
    expect(original.source_id).toBe('campaign-1');
    editor.openEditor(original);
    editor.form.patchValue({ label: 'Delivery instructions', enabled: false });
    editor.saveField();
    expect(editor.fields()[0].datafield_id).toBe(original.datafield_id);
    expect(editor.fields()[0]['enabled']).toBe(false);
    editor.duplicateField(editor.fields()[0]);
    editor.saveField();
    expect(editor.fields()).toHaveLength(2);
    expect(editor.fields()[1].datafield_id).not.toBe(original.datafield_id);
    http.expectNone(() => true);
  });

  it('keeps an auction request editable after rejection and reloads only after a successful retry', () => {
    editor.source = 'auction';
    editor.openEditor();
    editor.form.patchValue({ label: 'Dietary needs', type: 'Text', required: true });
    editor.saveField();
    const save = request('PUT', '/organization/org-1/auctions/event-1');
    expect(save.request.body).toEqual({ owner_account_id: 'org-1', event_id: 'event-1',
      data_field_changes: { action: 'create', datafield: expect.objectContaining({
        label: 'Dietary needs', type: 'Text', required: true, display_order: 1,
      }) } });
    save.flush({ errorMessage: JSON.stringify({ Status: 403, Message: 'This event is expired! Update is not allow.' }) },
      { status: 400, statusText: 'Bad Request' });
    expect(editor.fieldError()).toContain('expired');
    expect(editor.editorOpen()).toBe(true);
    expect(editor.form.controls.label.value).toBe('Dietary needs');
    expect(editor.busy()).toBe(false);
    http.expectNone(r => r.method === 'GET');
    editor.saveField();
    request('PUT', '/organization/org-1/auctions/event-1').flush({ success: true });
    request('GET', '/organization/org-1/auctions/event-1').flush({ auction: { data_fields: [field] } });
    expect(editor.editorOpen()).toBe(false);
    expect(editor.fields()).toEqual([field]);
  });

  it('validates auction ZIP codes only when location is enabled', () => {
    const auction = TestBed.runInInjectionContext(() => new AuctionEditPage());
    const form = auction.auctionForm;
    form.controls.requires_location.setValue(true);
    expect(form.controls.postal_code.hasError('required')).toBe(true);
    for (const zip of ['abcde', '1234', '123456', '12345-abc']) {
      form.controls.postal_code.setValue(zip);
      expect(form.controls.postal_code.hasError('postalCode'), zip).toBe(true);
    }
    auction.saveAuction();
    expect(form.controls.postal_code.touched).toBe(true);
    http.expectNone(request => request.method === 'POST' || request.method === 'PUT');
    for (const zip of ['01234', '92604', '92604-1234']) {
      form.controls.postal_code.setValue(zip);
      expect(form.controls.postal_code.valid, zip).toBe(true);
    }
    form.controls.postal_code.setValue('bad');
    form.controls.requires_location.setValue(false);
    expect(form.controls.postal_code.valid).toBe(true);
    form.controls.requires_location.setValue(true);
    expect(form.controls.postal_code.invalid).toBe(true);
    form.controls.country_code.setValue('CA');
    form.controls.postal_code.setValue('K1A 0B1');
    expect(form.controls.postal_code.valid).toBe(true);
  });
  it('saves the new toggle for Raffle, Auction, and Store, including turning it off again', () => {
    const raffle = TestBed.runInInjectionContext(() => new RaffleEditPage());
    raffle.raffleId = 'channel-1';
    raffle.raffleForm.patchValue({
      name: 'Raffle',
      campaign_id: 'campaign-1',
      description: 'Description',
      event_datetime: new Date(2030, 0, 1),
      drawing_datetime: new Date(2030, 0, 2),
    });
    const auction = TestBed.runInInjectionContext(() => new AuctionEditPage());
    auction.auctionId = 'channel-1';
    auction.auctionForm.patchValue({
      name: 'Auction',
      campaign_id: 'campaign-1',
      description: 'Description',
      event_datetime: new Date(2030, 0, 1),
      drawing_datetime: new Date(2030, 0, 2),
    });
    const store = TestBed.runInInjectionContext(() => new StoreEditPage());
    store.storeId = 'channel-1';
    store.loaded.set(true);
    store.itemsLoaded.set(true);
    store.storeForm.patchValue({
      storeName: 'Store',
      campaign_id: 'campaign-1',
      description: 'Description',
    });
    for (const enabled of [true, false]) {
      raffle.raffleForm.controls.required_additional_info.setValue(enabled);
      raffle.saveRaffle();
      let save = request('PUT', '/organization/org-1/raffles/channel-1');
      expect(save.request.body.require_additional_info).toBe(enabled);
      save.flush({ success: true });
      auction.auctionForm.controls.required_additional_info.setValue(enabled);
      auction.saveAuction();
      save = request('PUT', '/organization/org-1/auctions/channel-1');
      expect(save.request.body.require_additional_info).toBe(enabled);
      save.flush({ success: true });
      store.storeForm.controls.required_additional_info.setValue(enabled);
      store.saveStore();
      save = request('PUT', '/store/channel-1');
      expect(save.request.body.require_additional_info).toBe(enabled);
      save.flush({ success: true });
    }
  });

  it('moves neighboring public fields when changing display order', () => {
    const second = { ...field, datafield_id: 'field-2', label: 'Second', display_order: 2 };
    editor.fields.set([field, second]);
    editor.openEditor(second);
    editor.form.controls.display_order.setValue(1);
    editor.saveField();
    const update = request('PUT', '/ticket/event/event-1/fields');
    expect(update.request.body.datafields).toEqual([
      expect.objectContaining({ datafield_id: 'field-2', display_order: 1 }),
      expect.objectContaining({ datafield_id: 'field-1', display_order: 2 }),
    ]);
    update.flush({ success: true });
    request('GET', '/ticket/event/event-1/fields').flush([]);
  });

  it.each(['raffle', 'auction', 'store'] as const)(
    'uses %s channel detail and field-only update contracts',
    (channel) => {
      editor.source = channel;
      editor.moduleId = 'channel-1';
      editor.ngOnChanges();
      request('GET', `/organization/org-1/${channel}s/channel-1`).flush({
        [channel === 'store' ? 'storefront' : 'event']: { data_fields: [field] },
      });
      expect(editor.fields()).toHaveLength(1);
      editor.openEditor(field);
      editor.form.patchValue({ required: false });
      editor.saveField();
      const update = request(
        'PUT',
        channel === 'store' ? '/store/channel-1' : `/organization/org-1/${channel}s/channel-1`,
      );
      expect(update.request.body).toMatchObject({
        owner_account_id: 'org-1',
        data_field_changes: {
          action: 'update',
          datafields: [expect.objectContaining({ required: false })],
        },
      });
      expect(update.request.body).not.toHaveProperty('open');
      expect(update.request.body).not.toHaveProperty('name');
      update.flush({ success: true });
      request('GET', `/organization/org-1/${channel}s/channel-1`).flush({
        [channel === 'store' ? 'storefront' : 'event']: { data_fields: [] },
      });
    },
  );

  it('loads the Web event contract once and preserves requests across toggle changes', () => {
    editor.ngOnChanges();
    request('GET', '/ticket/event/event-1/fields').flush([field]);
    editor.enabled = false;
    editor.ngOnChanges();
    editor.enabled = true;
    editor.ngOnChanges();
    expect(editor.fields()).toEqual([field]);
    http.expectNone((req) => req.method === 'GET');
  });

  it('uses the organization context for class fields when signed in as staff', () => {
    editor.source = 'class';
    editor.moduleId = 'class-1';
    editor.ngOnChanges();
    request('GET', '/organization/org-1/classes/class-1/fields').flush({
      data: [field],
    });
    expect(editor.fields()).toHaveLength(1);
  });

  it('requires a saved parent and does not create fields with an empty source ID', () => {
    editor.moduleId = '';
    editor.ngOnChanges();
    editor.openEditor();
    editor.saveField();
    expect(editor.editorOpen()).toBe(false);
    http.expectNone(() => true);
  });

  it('opens the original field when a grid row supplies its identifier', () => {
    editor.fields.set([field]);
    editor.openGridEditor(field.datafield_id);
    expect(editor.editorOpen()).toBe(true);
    expect(editor.form.controls.label.value).toBe(field.label);
  });

  it('adds a request with the source payload, and reloads the saved fields', () => {
    editor.openEditor();
    editor.form.patchValue({ label: ' Meal preference ', required: true });
    editor.saveField();
    expect(TestBed.inject(SaveNoticeService).notice()?.type).toBe('info');
    const save = request('POST', '/ticket/event/event-1/fields');
    expect(save.request.body).toEqual({
      source: 'event',
      source_id: 'event-1',
      datafield: {
        datafield_id: '',
        label: 'Meal preference',
        type: 'Text',
        required: true,
        display_order: 1,
        source: 'event',
        source_id: 'event-1',
      },
    });
    save.flush('field-1');
    expect(TestBed.inject(SaveNoticeService).notice()?.type).toBe('success');
    request('GET', '/ticket/event/event-1/fields').flush([field]);
    expect(editor.editorOpen()).toBe(false);
    expect(editor.fields()[0].required).toBe(true);
  });

  it('preserves saved metadata when changing type, required status, or display order', () => {
    editor.fields.set([field]);
    editor.openEditor({
      ...field,
      reg_ex: 'saved-pattern',
      data_ext: 'saved-extension',
    });
    editor.form.patchValue({ type: 'Phone', required: false });
    editor.saveField();
    const save = request('PUT', '/ticket/event/event-1/fields');
    expect(save.request.body.datafields[0]).toMatchObject({
      datafield_id: 'field-1',
      type: 'Phone',
      required: false,
      reg_ex: 'saved-pattern',
      data_ext: 'saved-extension',
    });
    save.flush({ success: true });
    request('GET', '/ticket/event/event-1/fields').flush([]);
  });

  it('keeps entered data when a business failure is returned with HTTP 200', () => {
    editor.openEditor();
    editor.form.patchValue({ label: 'Meal preference' });
    editor.saveField();
    request('POST', '/ticket/event/event-1/fields').flush({ success: false });
    expect(editor.editorOpen()).toBe(true);
    expect(editor.form.controls.label.value).toBe('Meal preference');
    expect(editor.busy()).toBe(false);
    expect(editor.fieldError()).toContain('Unable to save');
    expect(TestBed.inject(SaveNoticeService).notice()?.type).toBe('error');
  });

  it('does not let a stale response overwrite a newly selected event', () => {
    editor.ngOnChanges();
    const oldLoad = request('GET', '/ticket/event/event-1/fields');
    editor.moduleId = 'event-2';
    editor.ngOnChanges();
    request('GET', '/ticket/event/event-2/fields').flush([]);
    oldLoad.flush([field]);
    expect(editor.fields()).toEqual([]);
  });

  it('protects private transportation fields from edit and delete', async () => {
    const privateField = {
      ...field,
      private_id: 'transportation',
      privacy_state: 'private',
    };
    editor.openEditor(privateField);
    await editor.deleteField(privateField);
    expect(editor.editorOpen()).toBe(false);
    http.expectNone(() => true);
  });

  it('deletes a public request and refreshes the list', async () => {
    const deletion = editor.deleteField(field);
    confirmation.accept?.();
    await deletion;
    request('DELETE', '/ticket/event/event-1/fields/field-1').flush({
      success: true,
    });
    request('GET', '/ticket/event/event-1/fields').flush([]);
    expect(editor.fields()).toEqual([]);
  });

  it('blocks blank labels, invalid orders, and inconsistent class ranges before saving', () => {
    editor.source = 'class';
    editor.openEditor();
    editor.form.patchValue({ label: '  ' });
    editor.saveField();
    expect(editor.fieldError()).toContain('Complete');
    editor.form.patchValue({ label: 'Age', type: 'Numeric', display_order: 2 });
    editor.saveField();
    expect(editor.fieldError()).toContain('Display order');
    editor.form.patchValue({
      display_order: 1,
      min_number: 20,
      max_number: 10,
    });
    editor.saveField();
    expect(editor.fieldError()).toContain('Minimum');
    http.expectNone(() => true);
  });

  it('saves class options and their promo extensions without losing existing metadata', () => {
    editor.source = 'class';
    editor.moduleId = 'class-1';
    editor.openEditor();
    editor.form.patchValue({ label: 'Session', type: 'List' });
    editor.optionText.setValue('Morning');
    editor.addOption();
    editor.setOptionPromo(0, 'EARLY');
    editor.saveField();
    const save = request('POST', '/organization/org-1/classes/class-1/fields');
    expect(save.request.body.datafield.list_items).toEqual([
      {
        list_item_text: 'Morning',
        data_ext: 'EARLY',
        data_ext_type: 'promocode',
      },
    ]);
    save.flush('field-2');
    request('GET', '/organization/org-1/classes/class-1/fields').flush([]);
  });
});



