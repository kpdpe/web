vi.mock('@syncfusion/ej2-angular-richtexteditor', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
// Cover the underlying CommonJS import when shared workspace UI is loaded by the full suite.
vi.mock('@syncfusion/ej2-navigations', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_t, n) => n === 'then' ? undefined : class {} }));
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController,provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute,Router,convertToParamMap } from '@angular/router';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CrmEditPage } from './crm-edit.page';
describe('CRM contact persistence',()=>{
 let page:CrmEditPage; let http:HttpTestingController;
 const snapshot={data:{editType:'contact'},paramMap:convertToParamMap({}),queryParamMap:convertToParamMap({})};
 const navigate=vi.fn(); const req=(method:string,path:string)=>http.expectOne(r=>r.method===method && r.url.endsWith(path));
 const createPage=()=>TestBed.runInInjectionContext(()=>new CrmEditPage());
 beforeEach(()=>{snapshot.paramMap=convertToParamMap({});TestBed.configureTestingModule({providers:[provideHttpClient(),provideHttpClientTesting(),{provide:ActivatedRoute,useValue:{snapshot}},{provide:Router,useValue:{navigate}},{provide:AuthSessionService,useValue:{session:()=>({accountType:'staff',accountId:'staff-1',organizationId:'org-1'})}}]});http=TestBed.inject(HttpTestingController);page=createPage();});
 afterEach(()=>http.verify());
 it('saves social handles in donor_contact and reloads source field names without changing opt-outs',async()=>{
   page.form.patchValue({first_name:'Test',last_name:'Contact',email:'test@example.org',social_handle:' @test ',address:'123 Main',postalcode:'92620',emailoptin:false});
   page.save(); req('GET','organization/org-1/crm/contacts').flush([]); await Promise.resolve();
   const saved=req('POST','organization/org-1/crm/contacts');
   expect(saved.request.body).toMatchObject({account_id:'staff-1',owner_account_id:'org-1',donor_contact:{organization_id:'org-1',social_handle:'@test',address_line_1:'123 Main',postal_code:'92620',email_optin:false}});
   const record={...saved.request.body.donor_contact,contact_id:'contact-1'}; saved.flush(record); await Promise.resolve();
   snapshot.paramMap=convertToParamMap({contactid:'contact-1'}); page=createPage();page.ngOnInit();
   const reads=http.match(r=>r.method==='GET');for(const read of reads) {read.flush(read.request.url.endsWith('/contacts/contact-1') ? record : []);}
   expect(page.form.controls.social_handle.value).toBe('@test');expect(page.form.controls.address.value).toBe('123 Main');expect(page.form.controls.emailoptin.value).toBe(false);
   page.form.controls.social_handle.setValue('@updated');page.save();req('GET','organization/org-1/crm/contacts').flush([record]);await Promise.resolve();
   const updated=req('PUT','organization/org-1/crm/contacts/contact-1');expect(updated.request.body.donor_contact.social_handle).toBe('@updated');updated.flush({});await Promise.resolve();
 });
 it('does not send invalid handles or duplicate email addresses',async()=>{
   page.form.patchValue({social_handle:'no-at',email:'same@example.org'});page.save();http.expectNone(r=>true);
   page.form.controls.social_handle.setValue('@valid');page.save();req('GET','organization/org-1/crm/contacts').flush([{contact_id:'different',email:'SAME@example.org'}]);await Promise.resolve();http.expectNone(r=>r.method==='POST');expect(page.saving()).toBe(false);
 });
 it('keeps group choices intact when available contacts fail, then supports retry', () => {
   page.form.controls.contacts.setValue(['existing-member']);
   page.reloadContactChoices();
   expect(page.contactChoicesLoading()).toBe(true);
   req('GET','organization/org-1/crm/contacts').flush({}, { status: 500, statusText: 'Failed' });
   expect(page.contactChoicesLoading()).toBe(false);
   expect(page.contactChoicesError()).toContain('could not be loaded');
   expect(page.form.controls.contacts.value).toEqual(['existing-member']);
   page.reloadContactChoices();
   req('GET','organization/org-1/crm/contacts').flush([{contact_id:'existing-member',first_name:'Existing'}]);
   expect(page.contactChoicesError()).toBe('');
   expect(page.contactOptions()).toHaveLength(1);
 });
 it('retries failed group membership without losing edits or clearing existing members', () => {
   snapshot.paramMap=convertToParamMap({contact_group_id:'group-1'});
   page.form.patchValue({name:'Edited group',contacts:['existing-member']});
   page.reloadGroupMembers();
   page.reloadGroupMembers();
   req('GET','organization/org-1/crm/contactgroups/group-1/contacts').flush({}, {status:500,statusText:'Failed'});
   expect(page.groupMembersLoaded()).toBe(false);
   expect(page.groupMembersLoading()).toBe(false);
   expect(page.groupMembersError()).toContain('Retry');
   expect(page.form.controls.contacts.value).toEqual(['existing-member']);
   page.reloadGroupMembers();
   expect(page.groupMembersError()).toBe('');
   req('GET','organization/org-1/crm/contactgroups/group-1/contacts').flush([{contact_id:'saved-member'}]);
   expect(page.groupMembersLoaded()).toBe(true);
   expect(page.form.controls.contacts.value).toEqual(['saved-member']);
   expect(page.form.controls.name.value).toBe('Edited group');
   page.form.controls.contacts.setValue(['unsaved-selection']);
   page.reloadGroupMembers();
   http.expectNone(()=>true);
   expect(page.form.controls.contacts.value).toEqual(['unsaved-selection']);
 });
 it('does not submit changes before saved details have loaded', () => {
   page.recordLoading.set(true);
   page.save();
   http.expectNone(() => true);
   page.recordLoading.set(false);
   page.recordLoadError.set(true);
   page.save();
   http.expectNone(() => true);
 });

});
