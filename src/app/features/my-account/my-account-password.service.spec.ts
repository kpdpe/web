import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { MyAccountService } from './my-account.service';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';

describe('Change password API contract', () => {
  let service: MyAccountService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = new MyAccountService(new ApiClientService(TestBed.inject(HttpClient)));
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => { http.verify(); TestBed.resetTestingModule(); });

  for (const accountType of ['individual', 'organization', 'staff']) {
    it(`uses PUT /password for the signed-in ${accountType}`, () => {
      const session = {
        accountId: 'signed-in-account', accountType, organizationId: 'organization',
      } as AuthSession;
      service.changePassword(session, 'old-password', 'new-password').subscribe();
      const request = http.expectOne((req) => req.url.endsWith('/password'));
      expect(request.request.method).toBe('PUT');
      expect(request.request.body).toEqual({
        account_id: 'signed-in-account', password: 'old-password', new_password: 'new-password',
      });
      request.flush({});
    });
  }

  it('propagates API rejection instead of reporting success', () => {
    const rejected = vi.fn();
    const succeeded = vi.fn();
    service.changePassword({ accountId: 'account' } as AuthSession, 'old', 'new')
      .subscribe({ next: succeeded, error: rejected });
    http.expectOne((req) => req.url.endsWith('/password'))
      .flush({ message: 'Incorrect current password' }, { status: 400, statusText: 'Bad Request' });
    expect(rejected).toHaveBeenCalledOnce();
    expect(succeeded).not.toHaveBeenCalled();
  });
});

