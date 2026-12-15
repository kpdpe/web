vi.mock('@syncfusion/ej2-angular-calendars', () => ({
  DateRangePickerModule: class {},
  DateRangePickerComponent: class {},
}));
vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () =>
    new Proxy(
      {},
      { has: () => true, get: (_target, name) => (name === 'then' ? undefined : class {}) },
    ),
);
import { HttpErrorResponse } from '@angular/common/http';
import { NO_ERRORS_SCHEMA, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Subject, of, throwError } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignAdditionalInformationComponent } from './campaign-additional-information.component';
import { DonationInformation } from './campaign-additional-information';
import { ReportingService } from './reporting.service';

function donation(id: string, campaign = 'campaign-one', withAnswers = true): DonationInformation {
  return {
    transaction_id: id,
    campaign_id: campaign,
    account_id: 'organization-one',
    status: 'success',
    configuration_version: 'version-one',
    additional_info: withAnswers
      ? [
          {
            datafield_id: 'field-one',
            label: 'Your answer',
            type: 'Text',
            item_data: 'Saved answer',
          },
        ]
      : [],
  };
}

describe('Additional donation information workflow', () => {
  let fixture: ComponentFixture<CampaignAdditionalInformationComponent>;
  let component: CampaignAdditionalInformationComponent;
  const getReport = vi.fn();
  const session = signal({ organizationId: 'organization-one' });
  const organizationId = signal('organization-one');

  beforeEach(async () => {
    getReport.mockReset();
    session.set({ organizationId: 'organization-one' });
    organizationId.set('organization-one');
    TestBed.overrideComponent(CampaignAdditionalInformationComponent, {
      set: { imports: [], providers: [], schemas: [NO_ERRORS_SCHEMA] },
    });
    await TestBed.configureTestingModule({
      imports: [CampaignAdditionalInformationComponent],
      providers: [
        {
          provide: ReportingService,
          useValue: {
            campaignIntake: () =>
              of({
                additional_information: {
                  enabled: true,
                  fields: [{ enabled: true, required: true }],
                },
              }),
            getCampaignAdditionalInformation: getReport,
          },
        },
        { provide: AuthSessionService, useValue: { session, organizationId } },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(CampaignAdditionalInformationComponent);
    fixture.componentRef.setInput('campaignId', 'campaign-one');
    fixture.componentRef.setInput('campaigns', [
      { qrcode_id: 'campaign-one', campaign: 'With questions', has_additional_information: true },
      { qrcode_id: 'campaign-two', campaign: 'Other questions', has_additional_information: true },
      {
        qrcode_id: 'campaign-empty',
        campaign: 'Without questions',
        has_additional_information: false,
      },
      { qrcode_id: 'campaign-unknown', campaign: 'No metadata' },
    ]);
    fixture.detectChanges();
    component = fixture.componentInstance;
  });

  afterEach(() => {
    fixture.destroy();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('excludes historical, optional and disabled questions and keeps required campaigns', () => {
    const api = TestBed.inject(ReportingService);
    api.campaignIntake = vi.fn((id: string) =>
      of({
        data: {
          intake_settings: {
            additional_information: {
              enabled: true,
              fields: [{ enabled: id !== 'disabled', required: id !== 'optional' }],
            },
          },
        },
      }),
    );
    fixture.componentRef.setInput('campaigns', [
      ...['optional', 'disabled', 'required'].map((qrcode_id) => ({
        qrcode_id,
        has_additional_information: true,
      })),
      { qrcode_id: 'old', has_intake_version: true },
    ]);
    fixture.detectChanges();
    expect(api.campaignIntake).toHaveBeenCalledTimes(3);
    expect(component.selectedCampaignId()).toBe('required');
    expect(component.eligibleCampaigns().map((c) => c.qrcode_id)).toEqual(['required']);
    expect(getReport).not.toHaveBeenCalled();
  });
  it('does not present a failed settings check as an empty report', () => {
    TestBed.inject(ReportingService).campaignIntake = () => throwError(() => new Error());
    component.retrySettings();
    fixture.detectChanges();
    expect(component.settingsError()).toBe(true);
    expect(fixture.nativeElement.textContent).not.toContain('No campaigns require');
  });
  it('filters donation timestamps and preserves zero and false answers', async () => {
    component.setPeriod('Custom Date Range');
    component.setDates([new Date(2026, 0, 2), new Date(2026, 0, 2)]);
    const r = donation('one');
    getReport.mockReturnValue(
      of({
        items: [
          {
            ...r,
            donation_date: '2026-01-02T23:59:59Z',
            additional_info: ['0', 'false'].map((item_data) => ({
              ...r.additional_info[0],
              item_data,
            })),
          },
          { ...donation('two'), donation_date: '2026-01-03T00:00:00Z' },
        ],
      }),
    );
    await component.apply();
    expect(component.answerRows()).toHaveLength(1);
    expect(component.fieldCount()).toBe(1);
  });
  it('renders the initial reporting card and explains why export is disabled', () => {
    expect(fixture.nativeElement.textContent).toContain('Additional Donation Information');
    expect(fixture.nativeElement.textContent).toContain(
      'View and export donor responses collected during donation intake.',
    );
    expect(fixture.nativeElement.textContent).not.toContain('Load Remaining Donations');
    expect(component.phase()).toBe('ready-to-load');
    expect(component.canExport()).toBe(false);
    expect(getReport).not.toHaveBeenCalled();
  });

  it('loads all pages sequentially, updates progress, and deduplicates donations', async () => {
    const second = new Subject<unknown>();
    getReport
      .mockReturnValueOnce(of({ items: [donation('one')], next_cursor: 'page-two' }))
      .mockReturnValueOnce(second);
    const loading = component.load();
    await new Promise((resolve) => setTimeout(resolve, 5));
    fixture.detectChanges();
    expect(component.rows()).toHaveLength(1);
    expect(component.pagesLoaded()).toBe(1);
    expect(component.phase()).toBe('loading');
    expect(component.canExport()).toBe(false);
    const progress = fixture.nativeElement.querySelector('[role="progressbar"]');
    expect(progress).not.toBeNull();
    expect(progress.hasAttribute('aria-valuenow')).toBe(false);
    expect(getReport).toHaveBeenNthCalledWith(2, 'campaign-one', 'page-two');
    second.next({ items: [donation('one'), donation('two')], next_cursor: '' });
    second.complete();
    await loading;
    fixture.detectChanges();
    expect(component.rows()).toHaveLength(2);
    expect(component.phase()).toBe('ready');
    expect(component.canExport()).toBe(true);
    expect(fixture.nativeElement.textContent).toContain(
      'All donation records have been loaded successfully.',
    );
    expect(fixture.nativeElement.textContent).not.not.toContain('Load Remaining Donations');
  });

  it('preserves batches on failure and retries from the failed cursor', async () => {
    getReport
      .mockReturnValueOnce(of({ items: [donation('one')], next_cursor: 'page-two' }))
      .mockReturnValueOnce(throwError(() => new HttpErrorResponse({ status: 503 })))
      .mockReturnValueOnce(of({ items: [donation('two')], next_cursor: '' }));
    await component.load();
    fixture.detectChanges();
    expect(component.phase()).toBe('error');
    expect(component.rows()).toHaveLength(1);
    expect(component.cursor()).toBe('page-two');
    expect(fixture.nativeElement.textContent).toContain(
      'Your previously loaded records are preserved.',
    );
    expect(fixture.nativeElement.textContent).toContain('Retry Loading');
    await component.load();
    expect(getReport).toHaveBeenNthCalledWith(3, 'campaign-one', 'page-two');
    expect(component.rows()).toHaveLength(2);
    expect(component.canExport()).toBe(true);
  });

  it('blocks duplicate loads and cancels stale campaign requests', async () => {
    const pending = new Subject<unknown>();
    getReport.mockReturnValue(pending);
    const loading = component.load();
    await component.load();
    expect(getReport).toHaveBeenCalledTimes(1);
    fixture.componentRef.setInput('campaignId', 'campaign-two');
    fixture.detectChanges();
    expect(pending.observed).toBe(false);
    pending.next({ items: [donation('old')], next_cursor: '' });
    await loading;
    expect(component.selectedCampaignId()).toBe('campaign-two');
    expect(component.rows()).toEqual([]);
    expect(component.phase()).toBe('ready-to-load');
  });

  it('resets report state when the organization session changes', async () => {
    getReport.mockReturnValue(of({ items: [donation('one')], next_cursor: '' }));
    await component.load();
    organizationId.set('organization-two');
    session.set({ organizationId: 'organization-two' });
    fixture.detectChanges();
    expect(component.rows()).toEqual([]);
    expect(component.canExport()).toBe(false);
  });

  it('validates Operations responses against the selected organization, not the operator account', async () => {
    fixture.componentRef.setInput('organizationId', 'selected-organization');
    fixture.detectChanges();
    const row = { ...donation('one'), account_id: 'selected-organization' };
    getReport.mockReturnValue(of({ items: [row], next_cursor: '' }));
    await component.load();
    expect(component.rows()).toEqual([row]);
    expect(component.canExport()).toBe(true);
    fixture.componentRef.setInput('organizationId', 'another-organization');
    fixture.detectChanges();
    expect(component.rows()).toEqual([]);
    expect(component.canExport()).toBe(false);
    await component.load();
    expect(component.phase()).toBe('error');
    expect(component.rows()).toEqual([]);
  });

  it.each(['campaign', 'organization'])('rejects a response from another %s', async (scope) => {
    const row = donation('one');
    if (scope === 'campaign') row.campaign_id = 'wrong-campaign';
    else row.account_id = 'wrong-organization';
    getReport.mockReturnValue(of({ items: [row], next_cursor: '' }));
    await component.load();
    expect(component.phase()).toBe('error');
    expect(component.rows()).toEqual([]);
    expect(component.error()).toContain('could not be verified');
  });

  it('stops repeated cursors instead of looping forever', async () => {
    getReport
      .mockReturnValueOnce(of({ items: [donation('one')], next_cursor: 'repeated' }))
      .mockReturnValueOnce(of({ items: [donation('two')], next_cursor: 'repeated' }));
    await component.load();
    expect(component.phase()).toBe('error');
    expect(component.error()).toContain('repeated page');
    expect(component.rows()).toHaveLength(1);
    expect(getReport).toHaveBeenCalledTimes(2);
  });

  it.each([{ items: [] }, { items: [donation('one', 'campaign-one', false)] }])(
    'shows the empty state when no saved answers exist',
    async ({ items }) => {
      getReport.mockReturnValue(of({ items, next_cursor: '' }));
      await component.load();
      fixture.detectChanges();
      expect(component.phase()).toBe('empty');
      expect(component.canExport()).toBe(false);
      expect(fixture.nativeElement.textContent).toContain(
        'No additional donor responses were collected during the selected reporting period.',
      );
      expect(fixture.nativeElement.querySelector('.additional-report-actions')).toBeNull();
    },
  );

  it('keeps large datasets complete without concurrent page requests', async () => {
    const batches = 25;
    getReport.mockImplementation((_campaign, cursor) => {
      const page = cursor ? Number(cursor) : 0;
      return of({
        items: Array.from({ length: 100 }, (_, i) => donation(String(page * 100 + i))),
        next_cursor: page + 1 < batches ? String(page + 1) : '',
      });
    });
    await component.load();
    expect(component.rows()).toHaveLength(2500);
    expect(component.pagesLoaded()).toBe(batches);
    expect(component.canExport()).toBe(true);
  });

  it('downloads the existing CSV contract only after loading is complete', async () => {
    const objectUrl = vi.fn(() => 'blob:test-report');
    const OriginalURL = URL;
    class TestURL extends OriginalURL {
      static override createObjectURL = objectUrl;
      static override revokeObjectURL = vi.fn();
    }
    vi.stubGlobal('URL', TestURL);
    const click = vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});
    await component.export();
    expect(objectUrl).not.toHaveBeenCalled();
    getReport.mockReturnValue(of({ items: [donation('one')], next_cursor: '' }));
    await component.load();
    const exporting = component.export();
    expect(component.phase()).toBe('exporting');
    await exporting;
    expect(objectUrl).toHaveBeenCalledTimes(1);
    expect(click).toHaveBeenCalledTimes(1);
    expect(component.phase()).toBe('exported');
    expect(component.canExport()).toBe(true);
  });
});

describe('Additional information campaign eligibility', () => {
  it('exposes only configured campaigns, chooses an eligible default, and never loads excluded campaigns', () => {
    const service = {
      campaignIntake: () =>
        of({
          additional_information: { enabled: true, fields: [{ enabled: true, required: true }] },
        }),
      getCampaignAdditionalInformation: vi.fn(),
    };
    TestBed.overrideComponent(CampaignAdditionalInformationComponent, {
      set: { imports: [], providers: [], schemas: [NO_ERRORS_SCHEMA] },
    });
    TestBed.configureTestingModule({
      imports: [CampaignAdditionalInformationComponent],
      providers: [
        { provide: ReportingService, useValue: service },
        {
          provide: AuthSessionService,
          useValue: { session: signal({}), organizationId: signal('org') },
        },
      ],
    });
    const fixture = TestBed.createComponent(CampaignAdditionalInformationComponent);
    fixture.componentRef.setInput('campaignId', 'excluded');
    fixture.componentRef.setInput('campaigns', [
      { qrcode_id: 'excluded', campaign: 'No questions', has_additional_information: false },
      { qrcode_id: 'included', campaign: 'Questions', has_additional_information: true },
    ]);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    expect(component.eligibleCampaigns().map((item) => item.qrcode_id)).toEqual(['included']);
    expect(component.selectedCampaignId()).toBe('included');
    component.selectCampaign({ value: 'excluded' });
    expect(component.selectedCampaignId()).toBe('included');
    fixture.componentRef.setInput('campaigns', []);
    fixture.detectChanges();
    expect(component.selectedCampaignId()).toBe('');
    expect(fixture.nativeElement.textContent).toContain(
      'No campaigns require additional information',
    );
    expect(fixture.nativeElement.querySelector('.additional-report-actions')).toBeNull();
    fixture.destroy();
  });
});
