import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { HomePageConfigurationService } from './home-page-configuration.service';
import { CampaignService } from '../campaign/campaign.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { authTokenInterceptor } from '../../core/auth/auth-token.interceptor';
describe('Home and Campaign source API contracts', () => {
  let http: HttpTestingController;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authTokenInterceptor])),
        provideHttpClientTesting(),
        { provide: AuthSessionService, useValue: { token: 'test-token' } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => http.verify());
  for (const serviceType of [HomePageConfigurationService, CampaignService]) {

    it(serviceType.name + ' sends delete IDs and treats an HTTP 500 as failure', () => {
      const service = TestBed.inject<HomePageConfigurationService | CampaignService>(serviceType);
      const next = vi.fn();
      const error = vi.fn();
      service.deleteCampaignUpdate('campaign-id', 'update-id').subscribe({ next, error });
      const request = http.expectOne(r => r.url.endsWith('/campaign/campaign-id/updates/update-id'));
      expect(request.request.method).toBe('DELETE');
      expect(request.request.body).toEqual({ source_id: 'campaign-id', update_id: 'update-id' });
      expect(request.request.headers.get('Authorization')).toBe('Bearer test-token');
      request.flush({ message: 'Internal server error' }, { status: 500, statusText: 'Internal Server Error' });
      expect(next).not.toHaveBeenCalled();
      expect(error).toHaveBeenCalledOnce();
    });
    it(serviceType.name + ' retains contribution auth and propagates Unauthorized', () => {
      const service = TestBed.inject<HomePageConfigurationService | CampaignService>(serviceType);
      const error = vi.fn();
      const next = vi.fn();
      const body = {
        source: 'OC1',
        amount: 25,
        giver_name: 'Donor',
        giver_email: 'donor@example.org',
      };
      service.addOutsideContribution('campaign-id', body).subscribe({ next, error });
      const request = http.expectOne((r) => r.url.endsWith('/campaign/campaign-id/contribution'));
      expect(request.request.method).toBe('POST');
      expect(request.request.body).toEqual(body);
      expect(request.request.headers.get('Authorization')).toBe('Bearer test-token');
      expect(request.request.headers.get('X-Authorization-SP')).toBe('test-token');
      request.flush({ message: 'Unauthorized' }, { status: 401, statusText: 'Unauthorized' });
      expect(next).not.toHaveBeenCalled();
      expect(error).toHaveBeenCalled();
    });
    it(serviceType.name + ' fetches team detail and rejects a business-failed save', () => {
      const service = TestBed.inject<HomePageConfigurationService | CampaignService>(serviceType);
      service.getCampaignTeamDetails('campaign-id', 'team-id').subscribe();
      const detail = http.expectOne((r) => r.url.endsWith('/campaign/campaign-id/teams/team-id'));
      expect(detail.request.method).toBe('GET');
      detail.flush({ name: 'Team' });
      const next = vi.fn();
      const error = vi.fn();
      service
        .updateCampaignTeam('campaign-id', 'team-id', { team: { name: 'Team' } })
        .subscribe({ next, error });
      const update = http.expectOne((r) => r.url.endsWith('/campaign/campaign-id/teams/team-id'));
      expect(update.request.method).toBe('PUT');
      expect(update.request.body).toEqual({ team: { name: 'Team' } });
      update.flush({ success: false });
      expect(next).not.toHaveBeenCalled();
      expect(error).toHaveBeenCalled();
    });
  }
  it('resets Home intake through the source reset endpoint', () => {
    TestBed.inject(HomePageConfigurationService).resetIntakeSettings('campaign-id').subscribe();
    const request = http.expectOne((r) =>
      r.url.endsWith('/campaign/campaign-id/intakesettings/reset'),
    );
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({});
    request.flush({});
  });
});
