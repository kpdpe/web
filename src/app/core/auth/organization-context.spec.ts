import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { AuthSessionService, normalizeAuthSession, organizationIdFor } from './auth-session.service';
import { AuthService } from './auth.service';
import { ApiClientService } from '../api/api-client.service';
import { CampaignService } from '../../features/campaign/campaign.service';

const response = (extra: Record<string,unknown> = {}) => ({token:'test-token',account_id:'org-A',account_type:'organization',expires_in:3600,time_issue:new Date().toISOString(),...extra});
describe('Canonical organization context',()=>{
 beforeEach(()=>{localStorage.clear();TestBed.configureTestingModule({providers:[provideHttpClient(),provideHttpClientTesting()]});});
 afterEach(()=>{TestBed.inject(HttpTestingController).verify();localStorage.clear();});
 for(const key of ['organizationId','organization_id','OrganizationID','OrganizationId','organizationid']) it('normalizes '+key,()=>{
  expect(normalizeAuthSession(response({account_type:'staff',account_id:'staff-A',[key]:'org-A'}))?.organizationId).toBe('org-A');
 });
 for(const key of ['accountId','account_id','AccountID','AccountId','accountid']) it('uses organization-owned '+key+' only as a legacy alias',()=>{
  expect(normalizeAuthSession(response({account_id:'',[key]:'org-A'}))?.organizationId).toBe('org-A');
 });
 it('preserves explicit organization and distinct actor identities',()=>{
  const s=normalizeAuthSession(response({account_id:'actor',organization_id:'org-B'}));
  expect(s?.organizationId).toBe('org-B');expect(s?.accountId).toBe('actor');
  expect(normalizeAuthSession(response({organization_id:'org-A'}))?.organizationId).toBe('org-A');
 });
 it('never uses a staff or individual account as the organization',()=>{
  for(const account_type of ['staff','user','individual','']) expect(normalizeAuthSession(response({account_type}))?.organizationId).toBe('');
  expect(normalizeAuthSession(response({account_type:'individual',organization_id:'untrusted-org'}))?.organizationId).toBe('');
 });
 it('rejects missing and sentinel identities while trying valid aliases',()=>{
  for(const id of ['', 'undefined','null','  NULL  ']) expect(normalizeAuthSession(response({account_id:id,organization_id:id}))?.organizationId).toBe('');
  expect(normalizeAuthSession(response({organizationId:' ',OrganizationID:'org-B'}))?.organizationId).toBe('org-B');
 });
 it('restores legacy account/token objects synchronously before route consumers',()=>{
  localStorage.setItem('currentUser',JSON.stringify({id:'org-A',type:'organization',token:{value:'t',issueAt:new Date().toISOString(),expiresIn:3600}}));
  const service=TestBed.inject(AuthSessionService);expect(service.isAuthenticated()).toBe(true);expect(service.organizationContext().isReady).toBe(true);expect(service.organizationId()).toBe('org-A');
 });
 it('clears prior tenant on logout and cannot leak it to the next staff session',()=>{
  const service=TestBed.inject(AuthSessionService);service.setSession(normalizeAuthSession(response())!);service.clearSession();
  expect(service.organizationId()).toBe('');expect(localStorage.getItem('currentUser')).toBeNull();
  service.setSession(normalizeAuthSession(response({account_type:'staff',account_id:'staff-B'}))!);expect(service.organizationId()).toBe('');
 });
 it('fresh login installs normalized organization before emitting, and serializes campaign path',()=>{
  const http=TestBed.inject(HttpTestingController);let org='';
  TestBed.inject(AuthService).login({username:'u',password:'local-test'}).subscribe(s=>{org=s.organizationId;expect(TestBed.inject(AuthSessionService).organizationId()).toBe('org-A');TestBed.inject(CampaignService).getCampaigns(org).subscribe();});
  http.expectOne(r=>r.method==='POST'&&r.url.endsWith('/login')).flush(response());
  expect(org).toBe('org-A');http.expectOne(r=>r.method==='GET'&&r.url.endsWith('/org-A/campaigns')).flush([]);
 });
 it('blocks invalid organization paths without sending HTTP',()=>{
  const api=TestBed.inject(ApiClientService);for(const id of ['', 'undefined','null','%20']){
   expect(()=>api.get('/organization/'+id+'/events')).toThrow('No organization context');
   expect(()=>api.get('/'+id+'/campaigns')).toThrow('No organization context');
  }
 });
 it('ignores unrelated persisted selection and does not infer tenant from a JWT subject',()=>{
  localStorage.setItem('organizationId','other-org');localStorage.setItem('selectedOrganization','other-org');
  const service=TestBed.inject(AuthSessionService);service.setSession(normalizeAuthSession(response({account_type:'staff',account_id:'staff-A'}))!);
  expect(service.organizationId()).toBe('');expect(organizationIdFor(null)).toBe('');
 });
});
