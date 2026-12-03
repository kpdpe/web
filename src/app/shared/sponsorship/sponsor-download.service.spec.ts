import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { SponsorshipService } from './sponsorship.service';

describe('Sponsor API contracts', () => {
  let service: SponsorshipService;
  let http: HttpTestingController;
  let accountType: string;
  let authenticated: boolean;
  beforeEach(() => {
    accountType = 'individual';
    authenticated = true;
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthSessionService,
          useValue: {
            isAuthenticated: () => authenticated,
            session: () => ({ accountId: 'authenticated-owner', accountType }),
          },
        },
      ],
    });
    service = TestBed.inject(SponsorshipService);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());

  it('reads campaign and prior personal note using source endpoints', () => {
    service.getSponsorCampaign('qr/id').subscribe();
    http
      .expectOne(
        (req) => req.url.endsWith('/qrcode/qr%2Fid/dashboard/info') && req.method === 'GET',
      )
      .flush({});
    service.getPersonalNote('qr/id').subscribe();
    http
      .expectOne(
        (req) => req.url.endsWith('/campaign/qr%2Fid/sponsor/poster') && req.method === 'GET',
      )
      .flush({ message: 'note' });
  });
  it('uses only the authenticated account for the URL and body of download mutations', () => {
    service.downloadSponsorCampaign('qr', 'poster', '  My note  ').subscribe();
    const request = http.expectOne((req) =>
      req.url.endsWith('/individual/authenticated-owner/download/sponsored_campaign_poster/qr'),
    );
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      account_id: 'authenticated-owner',
      download_type: 'sponsored_campaign_poster',
      download_type_id: 'qr',
      message: 'My note',
    });
    request.flush('https://assets.example/poster.pdf');
  });
  it('sends an empty note for QR downloads', () => {
    service.downloadSponsorCampaign('qr', 'qrcode', 'ignored').subscribe();
    const request = http.expectOne((req) => req.url.endsWith('/sponsored_campaign_qrcode/qr'));
    expect(request.request.body.message).toBe('');
    request.flush({ qrcode_url: 'https://assets.example/qr.png' });
  });
  it('uses the sponsored campaign download endpoint and personalized poster body', () => {
    service.downloadTrackedSponsorCampaign('campaign/id', 'qrcode').subscribe();
    http
      .expectOne((req) =>
        req.url.endsWith(
          '/individual/authenticated-owner/campaigns/sponsored/campaign%2Fid/download/sponsored_campaign_qrcode',
        ),
      )
      .flush({ url: 'https://example.org/qr.png' });
    service.downloadTrackedSponsorCampaign('campaign/id', 'poster', ' Note ').subscribe();
    const request = http.expectOne((req) =>
      req.url.endsWith('/campaign/campaign%2Fid/sponsor/poster'),
    );
    expect(request.request.body).toEqual({
      account_id: 'authenticated-owner',
      qrcode_id: 'campaign/id',
      message: 'Note',
      sponsored: true,
      force_create: true,
    });
    request.flush({ poster_url: 'https://example.org/poster.pdf' });
  });

  it('fetches the poster after saving a note when the save response has no URL', () => {
    service.downloadTrackedSponsorCampaign('campaign', 'poster', 'Note').subscribe();
    http
      .expectOne((req) => req.url.endsWith('/campaign/campaign/sponsor/poster'))
      .flush({ success: true });
    http
      .expectOne((req) =>
        req.url.endsWith('/campaigns/sponsored/campaign/download/sponsored_campaign_poster'),
      )
      .flush({ url: 'https://example.org/poster.pdf' });
  });

  it('uses the source nonprofit registration endpoint', () => {
    service.sponsorNonprofit('nonprofit').subscribe();
    const request = http.expectOne((req) =>
      req.url.endsWith('/individual/authenticated-owner/sponsorship'),
    );
    expect(request.request.body).toEqual({ organization_id: 'nonprofit' });
    request.flush({});
  });
  it('accepts legacy user accounts for sponsorship registration and downloads', () => {
    accountType = 'user';
    service.sponsorNonprofit('nonprofit').subscribe();
    http
      .expectOne((req) => req.url.endsWith('/individual/authenticated-owner/sponsorship'))
      .flush({});
    service.downloadSponsorCampaign('qr', 'qrcode').subscribe();
    http
      .expectOne((req) => req.url.endsWith('/sponsored_campaign_qrcode/qr'))
      .flush({ qrcode_url: 'https://example.org/qr.png' });
  });
  it('rejects guests and non-individual accounts without HTTP mutations', () => {
    const error = vi.fn();
    authenticated = false;
    service.downloadSponsorCampaign('qr', 'poster').subscribe({ error });
    authenticated = true;
    accountType = 'staff';
    service.downloadSponsorCampaign('qr', 'qrcode').subscribe({ error });
    service.sponsorNonprofit('nonprofit').subscribe({ error });
    expect(error).toHaveBeenCalledTimes(3);
    http.expectNone(() => true);
  });
});
