import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, UrlTree } from '@angular/router';
import { appEnvironment } from '../config/app-environment';
import { AuthSessionService } from './auth-session.service';
import { OperationsAccessService } from './operations-access.service';
import { operationsAccessGuard } from './operations-access.guard';

describe('Operations access authorization', () => {
  let service: OperationsAccessService;
  let sessions: AuthSessionService;
  let http: HttpTestingController;
  const url = `${appEnvironment.apiBaseUrl}/operations/access`;
  const allowed = { allowed: true, can_delegate: false, is_platform_operator: false, organization_id: 'org-1' };
  const denied = { allowed: false, can_delegate: false, is_platform_operator: false, organization_id: '' };
  function login(token = 'token-1') {
    sessions.setSession({ username: 'staff', token, accessToken: '', refreshToken: '', accountId: 'staff-1', organizationId: 'org-1', accountType: 'staff', statusOfAccount: 'confirmed', expiresIn: 3600, timeIssue: new Date().toISOString(), privilege: { access_operations: true } });
  }
  function guard() {
    return TestBed.runInInjectionContext(() => operationsAccessGuard({data:{operationsModules:['Campaigns']}} as never, {} as never)) as Promise<boolean | UrlTree>;
  }
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])] });
    sessions = TestBed.inject(AuthSessionService);
    service = TestBed.inject(OperationsAccessService);
    http = TestBed.inject(HttpTestingController);
  });
  afterEach(() => { http.verify(); localStorage.clear(); });

  it('requires the assigned module on a deep link and rechecks the next navigation', async () => {
    login();
    const pending = guard();
    http.expectOne(request => request.url.startsWith(url)).flush({...allowed, allowed_operations_modules:['CRM']});
    expect(await pending).toBeInstanceOf(UrlTree);
    expect(service.hasModuleAccess('CRM')).toBe(true);
    const next = guard();
    http.expectOne(request => request.url.startsWith(url)).flush({...allowed, allowed_operations_modules:[]});
    expect(await next).toBeInstanceOf(UrlTree);
    expect(service.hasModuleAccess('CRM')).toBe(false);
  });
  it('leaves an open module after an assignment is revoked', async () => {
    login();
    const router = TestBed.inject(Router);
    router.resetConfig([{path:'accounts', data:{operationsModules:['AccountManagement']}, children:[]}, {path:'dashboard',children:[]}]);
    await router.navigateByUrl('/accounts');
    const first = service.refresh();
    http.expectOne(request => request.url.startsWith(url)).flush({...allowed, allowed_operations_modules:['AccountManagement']});
    await first;
    const revoked = service.revalidate();
    http.expectOne(request => request.url.startsWith(url)).flush({...allowed, allowed_operations_modules:[]});
    await revoked;
    expect(router.url).toContain('/dashboard?operationsDenied=1');
  });
  it('does not request or allow access while signed out', async () => {
    expect((await service.refresh()).allowed).toBe(false);
    expect(service.allowed()).toBe(false);
    http.expectNone(request => request.url.startsWith(url));
  });
  it('does not trust local staff permission or a group claim without server authorization', async () => {
    login(`header.${btoa(JSON.stringify({ 'cognito:groups': ['platform_operator'] }))}.signature`);
    expect(service.allowed()).toBe(false);
    const pending = guard();
    http.expectOne(request => request.url.startsWith(`${url}?check=`)).flush(denied);
    expect(TestBed.inject(Router).serializeUrl(await pending as UrlTree)).toBe('/dashboard?operationsDenied=1');
    expect(service.canDelegate()).toBe(false);
  });
  it('allows a server-authorized delegated staff member without granting owner delegation', async () => {
    login();
    const pending = guard();
    http.expectOne(request => request.url.startsWith(`${url}?check=`)).flush({...allowed, allowed_operations_modules:['Campaigns']});
    expect(await pending).toBe(true);
    expect(service.allowed()).toBe(true);
    expect(service.canDelegate()).toBe(false);
  });
  it('exposes delegation only when granted by the server', async () => {
    login();
    const pending = service.refresh();
    http.expectOne(request => request.url.startsWith(`${url}?check=`)).flush({ ...allowed, can_delegate: true });
    await pending;
    expect(service.canDelegate()).toBe(true);
  });
  it('revokes an earlier grant if the next server check fails', async () => {
    login();
    let pending = service.refresh();
    http.expectOne(request => request.url.startsWith(`${url}?check=`)).flush(allowed);
    await pending;
    pending = service.refresh();
    http.expectOne(request => request.url.startsWith(`${url}?check=`)).flush('Unavailable', { status: 503, statusText: 'Unavailable' });
    expect((await pending).allowed).toBe(false);
    expect(service.allowed()).toBe(false);
    expect(service.error()).toContain('Unable to verify');
  });
  it('shares in-flight checks and applies subsequent permission revocation', async () => {
    login();
    const first = service.refresh();
    const second = service.refresh();
    http.expectOne(request => request.url.startsWith(`${url}?check=`)).flush(allowed);
    await Promise.all([first, second]);
    const revoked = guard();
    http.expectOne(request => request.url.startsWith(`${url}?check=`)).flush(denied);
    expect(await revoked).toBeInstanceOf(UrlTree);
    expect(service.allowed()).toBe(false);
  });
  it('rejects stale authorization for both navigation and signals after a session change', async () => {
    login();
    const oldGuard = guard();
    const oldRequest = http.expectOne(request => request.url.startsWith(`${url}?check=`));
    login('token-2');
    const current = service.refresh();
    const currentRequest = http.expectOne(request => request.url.startsWith(`${url}?check=`));
    currentRequest.flush(denied);
    await current;
    oldRequest.flush(allowed);
    expect(await oldGuard).toBeInstanceOf(UrlTree);
    expect(service.allowed()).toBe(false);
  });
  it('clears displayed permission immediately on logout and ignores late responses', async () => {
    login();
    const initial = service.refresh();
    http.expectOne(request => request.url.startsWith(`${url}?check=`)).flush(allowed);
    await initial;
    const pending = service.refresh();
    const request = http.expectOne(request => request.url.startsWith(`${url}?check=`));
    sessions.clearSession();
    expect(service.allowed()).toBe(false);
    request.flush(allowed);
    expect((await pending).allowed).toBe(false);
    expect(service.allowed()).toBe(false);
  });
});
