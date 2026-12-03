import { of } from 'rxjs';
import { MyAccountService } from './my-account.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';

describe('Onboarding origin request', () => {
  afterEach(() => vi.unstubAllGlobals());
  it.each(['preview.gogiveanywhere.com', 'stage.gogiveanywhere.com', 'gogiveanywhere.com'])(
    'passes the hosted origin from %s', (host) => {
      vi.stubGlobal('window', { location: { protocol: 'https:', origin: 'https://' + host } });
      const api = { get: vi.fn(() => of('url')) };
      const service = new MyAccountService(api as unknown as ApiClientService);
      service.getOnboardingUrl({ accountId: 'actor', accountType: 'organization' } as AuthSession);
      expect(api.get).toHaveBeenCalledWith('/actor/onboarding/organization?return_origin=' + encodeURIComponent('https://' + host));
    },
  );
  it('retains the backend default for HTTP local development', () => {
    vi.stubGlobal('window', { location: { protocol: 'http:', origin: 'http://127.0.0.1:4317' } });
    const api = { get: vi.fn(() => of('url')) };
    new MyAccountService(api as unknown as ApiClientService)
      .getOnboardingUrl({ accountId: 'actor', accountType: 'organization' } as AuthSession);
    expect(api.get).toHaveBeenCalledWith('/actor/onboarding/organization');
  });
});
