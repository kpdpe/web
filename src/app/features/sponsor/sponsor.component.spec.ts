import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { BehaviorSubject, of, Subject, throwError } from 'rxjs';
import { describe, it, expect, vi } from 'vitest';
import { SponsorComponent } from './sponsor.component';
import { routes } from './sponsor.routes';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { SponsorshipService } from '../../shared/sponsorship/sponsorship.service';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';

vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);

function setup(signedIn = false) {
  const session = signal<{ accountId: string; accountType: string } | null>(
    signedIn ? { accountId: 'owner', accountType: 'individual' } : null,
  );
  const params = new BehaviorSubject(convertToParamMap({ ownerId: 'nonprofit', campaignId: 'qr' }));
  const service = {
    getSponsorCampaign: vi.fn(() =>
      of({
        organization: 'Nonprofit',
        open_campaigns: [
          {
            qrcode_id: 'qr',
            campaign: 'Campaign',
            poster_url: 'https://assets.example/poster.pdf',
            qrcode_url: 'https://assets.example/qr.png',
          },
        ],
      }),
    ),
    getPersonalNote: vi.fn(() => of({ message: 'Previous note' })),
    downloadSponsorCampaign: vi.fn(() => of('https://assets.example/personal.pdf')),
  };
  const downloads = {
    fetchBlob: vi.fn(() => of(new Blob(['asset']))),
    save: vi.fn(),
    openFallback: vi.fn(),
  };
  const router = {
    url: '/sponsor/nonprofit/qr?sponsoraccountid=someone-else&emailid=email#campaign',
    navigate: vi.fn(),
  };
  TestBed.configureTestingModule({
    providers: [
      { provide: ActivatedRoute, useValue: { paramMap: params } },
      { provide: Router, useValue: router },
      {
        provide: AuthSessionService,
        useValue: { session, isAuthenticated: () => Boolean(session()) },
      },
      { provide: SponsorshipService, useValue: service },
      { provide: AssetDownloadService, useValue: downloads },
    ],
  });
  const component = TestBed.runInInjectionContext(() => new SponsorComponent());
  TestBed.tick();
  component.ngOnInit();
  return { component, service, downloads, router, session, params };
}

describe('Public sponsor workflow', () => {
  it('owns both public route shapes without auth guards', () => {
    expect(routes.map((route) => route.path)).toEqual(['', ':ownerId/:campaignId']);
    expect(routes.every((route) => !route.canActivate)).toBe(true);
  });
  it('loads source campaign content and uses guest asset URLs without creating sponsorship', () => {
    const { component, service, downloads } = setup();
    expect(component.ownerName()).toBe('Nonprofit');
    component.requestDownload('poster');
    expect(component.guestDialog()).toBe(true);
    expect(downloads.fetchBlob).not.toHaveBeenCalled();
    component.continueDownload();
    expect(downloads.fetchBlob).toHaveBeenCalledWith('https://assets.example/poster.pdf');
    expect(downloads.save).toHaveBeenCalledWith(expect.any(Blob), 'poster');
    expect(service.downloadSponsorCampaign).not.toHaveBeenCalled();
    expect(service.getPersonalNote).not.toHaveBeenCalled();
  });
  it('keeps QR guest selection separate from poster selection', () => {
    const { component, downloads } = setup();
    component.requestDownload('qrcode');
    component.continueDownload();
    expect(downloads.fetchBlob).toHaveBeenCalledWith('https://assets.example/qr.png');
    expect(downloads.save).toHaveBeenCalledWith(expect.any(Blob), 'qrcode');
  });
  it('loads and submits the source personal note contract', () => {
    const { component, service, downloads } = setup(true);
    component.requestDownload('poster');
    expect(service.getPersonalNote).toHaveBeenCalledWith('qr');
    expect(component.note.controls.message.value).toBe('Previous note');
    component.note.controls.message.setValue('Help our neighbors');
    component.downloadPersonalized();
    expect(service.downloadSponsorCampaign).toHaveBeenCalledWith(
      'qr',
      'poster',
      'Help our neighbors',
    );
    expect(downloads.save).toHaveBeenCalledWith(expect.any(Blob), 'poster');
    expect(component.noteDialog()).toBe(false);
  });
  it('allows a new personal note after its lookup fails and retains it on download failure', () => {
    const { component, service } = setup(true);
    service.getPersonalNote.mockReturnValue(throwError(() => new Error('failed')));
    component.requestDownload('poster');
    expect(component.noteDialog()).toBe(true);
    service.downloadSponsorCampaign.mockReturnValue(throwError(() => new Error('failed')));
    component.note.controls.message.setValue('Keep my note');
    component.downloadPersonalized();
    expect(component.note.controls.message.value).toBe('Keep my note');
    expect(component.busy()).toBe(false);
    expect(component.error()).toContain('Unable to download');
  });
  it('preserves the complete return URL for login and signup', () => {
    const { component, router } = setup();
    component.authenticate('signin');
    expect(router.navigate).toHaveBeenCalledWith(['/auth/login'], {
      queryParams: { returnUrl: router.url },
    });
    component.authenticate('signup');
    expect(router.navigate).toHaveBeenCalledWith(['/signup'], {
      queryParams: { returnUrl: router.url },
    });
  });
  it('never calls an undefined campaign API for the bare sponsor URL', () => {
    const { component, params, service } = setup();
    service.getSponsorCampaign.mockClear();
    params.next(convertToParamMap({}));
    expect(component.campaign()).toBeNull();
    expect(service.getSponsorCampaign).not.toHaveBeenCalled();
  });
  it('cancels blob saving when the route changes', () => {
    const { component, params, downloads } = setup(true);
    const blob = new Subject<Blob>();
    downloads.fetchBlob.mockReturnValue(blob);
    component.requestDownload('qrcode');
    params.next(convertToParamMap({}));
    blob.next(new Blob(['old campaign']));
    expect(downloads.save).not.toHaveBeenCalled();
    expect(component.busy()).toBe(false);
  });
  it('rejects a late asset after the authenticated owner changes', () => {
    const { component, session, downloads } = setup(true);
    const blob = new Subject<Blob>();
    downloads.fetchBlob.mockReturnValue(blob);
    component.requestDownload('qrcode');
    session.set({ accountId: 'different-owner', accountType: 'individual' });
    blob.next(new Blob(['old account']));
    expect(downloads.save).not.toHaveBeenCalled();
  });
  it('does not use an organization or staff account for individual downloads', () => {
    const { component, session, service } = setup(true);
    session.set({ accountId: 'staff', accountType: 'staff' });
    component.requestDownload('qrcode');
    expect(service.downloadSponsorCampaign).not.toHaveBeenCalled();
    expect(component.error()).toContain('individual account');
  });
});

it('allows signed-in legacy user accounts to finish the sponsored campaign flow', () => {
  const { component, session, service, downloads } = setup(true);
  session.set({ accountId: 'owner', accountType: 'user' });
  TestBed.tick();
  component.requestDownload('qrcode');
  expect(service.downloadSponsorCampaign).toHaveBeenCalledWith('qr', 'qrcode', '');
  expect(downloads.save).toHaveBeenCalled();
  expect(component.error()).toBe('');
});

it('opens the sponsor file link when browser fetching fails', () => {
  const { component, downloads } = setup();
  downloads.fetchBlob.mockReturnValue(throwError(() => new TypeError('Failed to fetch')));
  component.requestDownload('qrcode');
  component.continueDownload();
  expect(downloads.openFallback).toHaveBeenCalledWith('https://assets.example/qr.png');
  expect(downloads.save).not.toHaveBeenCalled();
  expect(component.busy()).toBe(false);
  expect(component.guestDialog()).toBe(false);
});
it('selects the requested asset when a response contains both URLs', () => {
  const { component, service, downloads } = setup(true);
  service.downloadSponsorCampaign.mockReturnValue(
    of({
      poster_url: 'https://assets.example/right.pdf',
      qrcode_url: 'https://assets.example/wrong.png',
    }) as any,
  );
  component.downloadPersonalized('poster');
  expect(downloads.fetchBlob).toHaveBeenCalledWith('https://assets.example/right.pdf');
});
