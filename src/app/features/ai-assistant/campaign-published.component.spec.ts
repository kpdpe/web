vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxComponent: class {}, TextBoxModule: class {}, UploaderComponent: class {}, UploaderModule: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListComponent: class {}, DropDownListModule: class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => ({ DialogComponent: class {}, DialogModule: class {} }));
import { RaffleService } from '../raffle/raffle.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';
import { CampaignService } from '../campaign/campaign.service';
import { CampaignPublishedComponent } from './campaign-published.component';
vi.mock('@syncfusion/ej2-angular-buttons', () => ({
  ButtonComponent: class {},
  ButtonModule: class {}, CheckBoxComponent: class {}, CheckBoxModule: class {},
}));
describe('Published campaign assets', () => {
  it('reads saved assets once, prefers the persisted hero and never publishes', () => {
    const getCampaignInfo = vi.fn(() =>
      of({ image_url: '/saved-hero.png', campaign: 'Saved title' }),
    );
    TestBed.configureTestingModule({
      providers: [{ provide: CampaignService, useValue: { getCampaignInfo } }],
    });
    const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
    card.data = {
      result: {
        campaign_id: 'saved',
        recommendation_drawing_url: '/drawing.png',
        campaign_url: 'https://example.com/saved',
      },
    };
    card.ngOnChanges();
    card.ngOnChanges();
    expect(getCampaignInfo).toHaveBeenCalledTimes(1);
    expect(card.image).toBe('/saved-hero.png');
    expect(card.title).toBe('Saved title');
    card.imageFailed();
    expect(card.image).toBe('/drawing.png');
    card.imageFailed();
    expect(card.image).toBe('/assets/management-console/campaign.webp');
    expect(card.url).toBe('https://example.com/saved');
  });
  it('preserves success response and placeholder when asset retrieval fails', () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: CampaignService,
          useValue: { getCampaignInfo: () => throwError(() => new Error('Unavailable')) },
        },
      ],
    });
    const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
    card.data = {
      result: { campaign_id: 'saved', campaign_name: 'Published', qr_code_url: '/actual-qr.png' },
    };
    card.ngOnChanges();
    expect(card.title).toBe('Published');
    expect(card.loading()).toBe(false);
    expect(card.qr).toBe('/actual-qr.png');
    expect(card.image).toBe('/assets/management-console/campaign.webp');
  });
});

import { EventService } from '../event/event.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
describe('Shared event completion card', () => {
  it('loads saved event details without calling campaign APIs and preserves closed registration', () => {
    const getCampaignInfo = vi.fn();
    const getOrganizationEventDetails = vi.fn(() =>
      of({
        event: {
          name: 'Community Gala',
          tiny_url_code: 'event123',
          open: false,
          image_url: '/event-hero.png',
          qrcode_url: '/event-qr.png',
        },
      }),
    );
    TestBed.configureTestingModule({
      providers: [
        { provide: CampaignService, useValue: { getCampaignInfo } },
        { provide: EventService, useValue: { getOrganizationEventDetails } },
        {
          provide: AuthSessionService,
          useValue: { session: () => ({ accountId: 'org', organizationId: 'org', accountType: 'organization' }) },
        },
      ],
    });
    const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
    card.resourceType = 'event';
    card.data = {
      result: {
        event_id: 'event-1',
        event_name: 'Gala',
        event_url: 'https://example.com/event-1',
        title: 'Event Created',
      },
    };
    card.ngOnChanges();
    card.ngOnChanges();
    expect(getOrganizationEventDetails).toHaveBeenCalledTimes(1);
    expect(getCampaignInfo).not.toHaveBeenCalled();
    expect(card.title).toBe('Community Gala');
    expect(card.statusLabel).toBe('Registration Closed');
    expect(card.image).toBe('/event-hero.png');
    expect(card.url).toBe('https://tinyurl.gogiveanywhere.com/event123');
    card.actions = [{ action_type: 'view_event', url: 'https://example.com/old-link' }];
    const open = vi.spyOn(window, 'open').mockImplementation(() => null);
    card.viewCampaign();
    expect(open).toHaveBeenCalledWith(card.url, '_blank', 'noopener,noreferrer');
    open.mockRestore();
    expect(card.primary({ action_type: 'create_outreach_plan' })).toBe(true);
  });
});

describe('Real QR fallback', () => {
  it('generates a PNG from each published link when the saved QR is absent or fails', async () => {
    TestBed.configureTestingModule({ providers: [{ provide: CampaignService, useValue: {} }] });
    const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
    for (const kind of ['event', 'campaign'] as const) {
      card.resourceType = kind;
      card.data = { result: { [`${kind}_url`]: `https://example.com/${kind}` } };
      card.ngOnChanges();
      await vi.waitFor(() => expect(card.generatedQr()).toMatch(/^data:image\/png;base64,/));
      const generated = card.qr;
      card.data['result']['qrcode_url'] = '/saved-code.png';
      expect(card.qr).toBe('/saved-code.png');
      card.qrFailed.set(true);
      expect(card.qr).toBe(generated);
      card.qrFailed.set(false);
    }
  });
});

describe('Published event generated image', () => {
  it('uses the generated image from journey parameters when event details have no image', () => {
    TestBed.configureTestingModule({ providers: [{ provide: CampaignService, useValue: {} }] });
    const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
    card.resourceType = 'event';
    card.data = {
      result: { event_name: 'Golf' },
      parameters: {
        imageurl: 'https://example.com/generated-golf.png',
        event_type_icon_url: '/golf-icon.png',
      },
    };
    expect(card.image).toBe('https://example.com/generated-golf.png');
    card.imageFailed();
    expect(card.image).toBe('/assets/management-console/event.webp');
  });
});

it('downloads the displayed saved QR instead of a generated alternative', () => {
  const assets = {
    fetchBlob: vi.fn(() => of(new Blob(['png'], { type: 'image/png' }))),
    save: vi.fn(),
    openFallback: vi.fn(),
  };
  TestBed.configureTestingModule({
    providers: [
      { provide: CampaignService, useValue: {} },
      { provide: AssetDownloadService, useValue: assets },
    ],
  });
  const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
  card.data = { result: { qrcode_url: 'https://example.com/saved-qr.png' } };
  card.generatedQr.set('data:image/png;base64,YQ==');
  card.downloadQr();
  expect(assets.fetchBlob).toHaveBeenCalledWith('https://example.com/saved-qr.png');
  expect(assets.save).toHaveBeenCalledWith(expect.any(Blob), 'qrcode');
});

it('does not download the current page when no QR is available', () => {
  TestBed.configureTestingModule({ providers: [{ provide: CampaignService, useValue: {} }] });
  const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
  const click = vi.spyOn(HTMLAnchorElement.prototype, 'click');
  card.downloadQr();
  expect(click).not.toHaveBeenCalled();
  click.mockRestore();
});

describe('Campaign Live presentation preserves actions', () => {
  it('keeps finish and outreach payloads intact and never starts either on render', () => {
    TestBed.configureTestingModule({ providers: [{ provide: CampaignService, useValue: {} }] });
    const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
    const finish = {
      action_type: 'stop_journey',
      payload: { journey_instance_id: 'parent', resource_id: 'campaign' },
    };
    const outreach = {
      action_type: 'create_outreach_plan',
      payload: {
        journey_instance_id: 'parent',
        child_journey_instance_id: 'child',
        resource_id: 'campaign',
      },
    };
    const poster = { action_type: 'download_poster', url: 'https://example.com/poster' };
    card.actions = [finish, outreach, poster];
    const emit = vi.spyOn(card.action, 'emit');
    card.ngOnChanges();
    expect(emit).not.toHaveBeenCalled();
    expect(card.finishAction).toBe(finish);
    expect(card.nextActions).toEqual([outreach]);
    expect(card.sharingActions).toEqual([poster]);
    card.runAction(finish);
    expect(emit).toHaveBeenCalledExactlyOnceWith(finish);
    card.busy = true;
    card.runAction(outreach);
    expect(emit).toHaveBeenCalledTimes(1);
    card.busy = false;
    card.runAction(outreach);
    expect(emit).toHaveBeenLastCalledWith(outreach);
  });

  it('keeps description expansion presentation-only and omits missing metadata', () => {
    TestBed.configureTestingModule({ providers: [{ provide: CampaignService, useValue: {} }] });
    const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
    const description = 'Long campaign story. '.repeat(40);
    card.data = { result: { campaign_name: 'Research', description } };
    expect(card.campaignMetadata).toEqual([]);
    card.descriptionExpanded.set(true);
    expect(card.description).toBe(description);
    expect(card.data['result'].description).toBe(description);
    card.info.set({
      end_date: '2026-12-31T00:00:00Z',
      giving_model: 'both',
      category: 'Environment',
    });
    expect(card.campaignMetadata.map((item) => item.value)).toEqual([
      'Dec 31, 2026',
      'One-time & Monthly',
      'Environment',
    ]);
  });

  it('uses the supplied Campaign QR without generating a duplicate', async () => {
    TestBed.configureTestingModule({ providers: [{ provide: CampaignService, useValue: {} }] });
    const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
    card.data = {
      result: { qr_code_url: '/saved.png', campaign_url: 'https://example.com/campaign' },
    };
    card.ngOnChanges();
    expect(card.qr).toBe('/saved.png');
    expect(card.generatedQr()).toBe('');
    card.qrImageFailed();
    await vi.waitFor(() => expect(card.generatedQr()).toMatch(/^data:image\/png;base64,/));
    expect(card.qr).toBe(card.generatedQr());
  });
});

describe('Shared channel created cards', () => {
  for (const channel of ['campaign', 'event', 'raffle', 'auction', 'workshop'] as const) {
    it(`preserves ${channel} status, identity and actions`, () => {
      TestBed.configureTestingModule({ providers: [{ provide: CampaignService, useValue: {} }] });
      const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
      card.resourceType = channel;
      card.savedDraft = ['raffle', 'auction', 'workshop'].includes(channel);
      card.data = {
        result: {
          resource: { resource_id: 'saved-record', resource_name: 'Saved title' },
          recommended_values: { description: 'Saved details' },
        },
      };
      expect(card.heading).toBe(`Your ${card.resourceLabel} Has Been Created!`);
      expect(card.campaignId).toBe('saved-record');
      expect(card.title).toBe('Saved title');
      expect(card.description).toBe('Saved details');
      expect(card.hasSharing).toBe(false);
      expect(card.statusLabel).toBe(
        card.savedDraft ? 'Draft - Closed' : channel === 'campaign' ? 'Live' : 'Created',
      );
      expect(card.managementChannel).toBe(channel === 'workshop' ? 'class' : channel);
      const item = {
        action_type: 'create_outreach_plan',
        payload: { resource_id: 'saved-record' },
      };
      card.actions = [item];
      const emit = vi.spyOn(card.action, 'emit');
      card.runAction(item);
      expect(emit).toHaveBeenCalledWith(item);
      card.busy = true;
      card.runAction(item);
      expect(emit).toHaveBeenCalledTimes(1);
    });
  }
});

describe('Raffle completion sharing', () => {
  it('restores the sharing panel and QR for an older closed raffle with a saved identity', async () => {
    TestBed.configureTestingModule({ providers: [{ provide: AuthSessionService, useValue: { session: () => null } }] });
    const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
    card.resourceType = 'raffle';
    card.savedDraft = true;
    card.data = { organization_id: 'org-1', result: { resource: { resource_id: 'raffle-1', resource_url: ' ' } } };
    card.ngOnChanges();
    expect(card.url).toContain('/raffle/raffle-1?organizationid=org-1');
    await vi.waitFor(() => expect(card.qr).toMatch(/^data:image\/png/));
    expect(card.statusLabel).toBe('Draft - Closed');
  });
  it('prefers the server link and saved QR and never invents an organization', () => {
    const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
    card.resourceType = 'raffle';
    card.data = { result: { resource: { resource_id: 'raffle-1' } } };
    expect(card.url).toBe('');
    card.data = { result: { raffle_url: 'https://example.com/raffle', qr_code_url: '/saved-qr.png' } };
    expect(card.url).toBe('https://example.com/raffle');
    expect(card.qr).toBe('/saved-qr.png');
  });
});

it('uses saved raffle prizes instead of the stale empty recommendation', () => {
  const prizes = vi.fn(() => of({ rafflePrizeList: [{ name: 'Hawaii Getaway' }] }));
  TestBed.configureTestingModule({ providers: [
    { provide: AuthSessionService, useValue: { session: () => ({ accountId: 'org', organizationId: 'org', accountType: 'organization' }) } },
    { provide: RaffleService, useValue: { getOrganizationRaffleDetails: () => of({ raffle: { name: 'Saved raffle' } }), getOrganizationRafflePrizes: prizes } }
  ] });
  const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
  card.resourceType = 'raffle';
  card.data = { result: { resource: { resource_id: 'r1' }, recommended_values: { prizes: [] } } };
  expect(card.channelMetadata.find(row => row.label === 'Prizes')).toBeUndefined();
  card.ngOnChanges();
  expect(prizes).toHaveBeenCalledWith('org', 'r1');
  expect(card.channelMetadata.find(row => row.label === 'Prizes')?.value).toBe('1');
});

describe('Shared completion exit', () => {
  for (const channel of ['campaign', 'event', 'raffle', 'auction', 'workshop'] as const) {
    it(`provides the same finish action for ${channel} without a backend action`, () => {
      const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
      card.resourceType = channel;
      card.data = { journey_instance_id: 'journey', conversation_id: 'conversation', journey_type: 'create_' + channel };
      const emit = vi.spyOn(card.action, 'emit');
      card.runAction(card.finishAction);
      expect(emit).toHaveBeenCalledWith(expect.objectContaining({ action_type: 'stop_journey', payload: expect.objectContaining({ journey_instance_id: 'journey', conversation_id: 'conversation' }) }));
      emit.mockClear(); card.busy = true; card.runAction(card.finishAction);
      expect(emit).not.toHaveBeenCalled();
    });
  }
});

it('prefers saved short links across every channel and preserves full URLs as fallback', () => {
  TestBed.configureTestingModule({ providers: [{ provide: CampaignService, useValue: {} }] });
  const card = TestBed.runInInjectionContext(() => new CampaignPublishedComponent());
  for (const channel of ['campaign', 'event', 'raffle', 'auction', 'workshop', 'store'] as const) {
    card.resourceType = channel;
    card.data = { result: { [channel + '_url']: 'https://example.com/long' } };
    card.info.set({ tiny_url_code: 'short123' });
    expect(card.url).toBe('https://tinyurl.gogiveanywhere.com/short123');
    card.info.set({});
    expect(card.url).toBe('https://example.com/long');
  }
});
