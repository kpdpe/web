vi.mock('@syncfusion/ej2-angular-buttons',()=>new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-dropdowns',()=>new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-popups',()=>new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-popups', () => ({ DialogUtility: { confirm: (options: { okButton: { click: () => void } }) => {
 queueMicrotask(() => options.okButton.click());
 return { hide: () => undefined, destroy: () => undefined };
} } }));
vi.mock('@syncfusion/ej2-angular-inputs',()=>new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-grids',()=>new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
vi.mock('@syncfusion/ej2-angular-navigations',()=>new Proxy({}, {has:()=>true,get:(_t,n)=>n==='then'?undefined:class {}}));
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting,HttpTestingController } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { AuthSessionService,normalizeAuthSession } from '../../core/auth/auth-session.service';
import { CampaignListPage } from './campaign-list.page';
describe('Campaign delayed context and SPA lifecycle',()=>{
 beforeEach(()=>{localStorage.clear();TestBed.configureTestingModule({providers:[provideHttpClient(),provideHttpClientTesting(),provideRouter([])]});});
 afterEach(()=>{TestBed.inject(HttpTestingController).verify();localStorage.clear();});
 const session=(id:string)=>normalizeAuthSession({token:'t',account_id:id,account_type:'organization',expires_in:3600,time_issue:new Date().toISOString()})!;
 it('waits without HTTP, loads after session arrival, cancels old tenant reads and clears on logout',()=>{
  const service=TestBed.inject(AuthSessionService),http=TestBed.inject(HttpTestingController);
  const page=TestBed.runInInjectionContext(()=>new CampaignListPage());TestBed.tick();
  expect(page.statusMessage()).toBe('No organization context is available.');http.expectNone(()=>true);
  service.setSession(session('org-A'));TestBed.tick();const old=http.expectOne(r=>r.url.endsWith('/org-A/campaigns'));
  service.setSession(session('org-B'));TestBed.tick();expect(old.cancelled).toBe(true);
  http.expectOne(r=>r.url.endsWith('/org-B/campaigns')).flush([{name:'B campaign',qrcode_id:'b'}]);
  expect(page.campaigns()[0].name).toBe('B campaign');service.clearSession();TestBed.tick();expect(page.campaigns()).toEqual([]);
 });
 it('deep-link and refresh use the restored organization without delayed initialization',()=>{
  localStorage.setItem('currentUser',JSON.stringify(session('org-A')));
  const page=TestBed.runInInjectionContext(()=>new CampaignListPage());TestBed.tick();
  TestBed.inject(HttpTestingController).expectOne(r=>r.url.endsWith('/org-A/campaigns')).flush([]);
  expect(page.statusMessage()).toBe('No campaigns to display.');
 });
 for (const count of [1, null, 'invalid']) {
  it(`blocks deletion when transaction count is ${count}`, async () => {
   localStorage.setItem('currentUser', JSON.stringify(session('org-A')));
   const page = TestBed.runInInjectionContext(() => new CampaignListPage()); TestBed.tick();
   const http = TestBed.inject(HttpTestingController);
   http.expectOne(r => r.url.endsWith('/org-A/campaigns')).flush([]);
   const deletion = page.deleteCampaign('campaign-A'); await Promise.resolve(); await Promise.resolve();
   const query = http.expectOne(r => r.url.endsWith('/data/sql/trigger'));
   expect(query.request.body.sql_statement).toContain("organizationid = 'org-A'");
   expect(query.request.body.sql_statement).toContain("campaignId = 'campaign-A'");
   query.flush('check-1');
   http.expectOne(r => r.url.endsWith('/data/sql/check-1/result')).flush({ execution_status: 'completed', data_set: [{ totalrows: count }] });
   await deletion;
   http.expectNone(r => r.method === 'DELETE');
   expect(page.statusType()).toBe('error');
   expect(page.deletingCampaign()).toBe(false);
  });
 }
 it('deletes only after a successful zero-count check and refreshes the list', async () => {
  localStorage.setItem('currentUser', JSON.stringify(session('org-A')));
  const page = TestBed.runInInjectionContext(() => new CampaignListPage()); TestBed.tick();
  const http = TestBed.inject(HttpTestingController);
  http.expectOne(r => r.url.endsWith('/org-A/campaigns')).flush([]);
  const deletion = page.deleteCampaign('campaign-A'); await Promise.resolve(); await Promise.resolve();
  http.expectOne(r => r.url.endsWith('/data/sql/trigger')).flush('check-2');
  http.expectOne(r => r.url.endsWith('/data/sql/check-2/result')).flush({ execution_status: 'completed', data_set: [{ totalrows: '0' }] });
  await Promise.resolve();
  http.expectOne(r => r.method === 'DELETE' && r.url.endsWith('/campaign/campaign-A')).flush({});
  await deletion;
  http.expectOne(r => r.url.endsWith('/org-A/campaigns')).flush([]);
  expect(page.deletingCampaign()).toBe(false);
 });
 it('does not delete after tenant context changes during verification', async () => {
  const sessions = TestBed.inject(AuthSessionService);
  sessions.setSession(session('org-A'));
  const page = TestBed.runInInjectionContext(() => new CampaignListPage()); TestBed.tick();
  const http = TestBed.inject(HttpTestingController);
  http.expectOne(r => r.url.endsWith('/org-A/campaigns')).flush([]);
  const deletion = page.deleteCampaign('campaign-A'); await Promise.resolve(); await Promise.resolve();
  http.expectOne(r => r.url.endsWith('/data/sql/trigger')).flush('check-3');
  sessions.setSession(session('org-B'));
  http.expectOne(r => r.url.endsWith('/data/sql/check-3/result')).flush({ execution_status: 'completed', data_set: [{ totalrows: 0 }] });
  await deletion;
  http.expectNone(r => r.method === 'DELETE');
 });
});
