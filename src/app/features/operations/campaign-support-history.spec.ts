import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { SupportComponent } from './support/support.component';
import { TestBed } from '@angular/core/testing';
import { Subject, of } from 'rxjs';
import { CampaignService } from '../campaign/campaign.service';
import { CampaignSupportHistoryComponent } from './campaign-support-history.component';
const context = { operator_id:'real', runway:'dev', organization:{ organization_id:'org' }, record:null };
describe('Private campaign support notes', () => {
  function setup() {
    // The embedded support-case browser has its own integration suite.
    TestBed.overrideComponent(CampaignSupportHistoryComponent, {
      remove: { imports: [SupportComponent] }, add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] },
    });
    const response=new Subject<any>();
    const service={ getPlatformCampaignActivity:vi.fn().mockReturnValue(response), addPlatformCampaignNote:vi.fn().mockReturnValue(of({})) };
    TestBed.configureTestingModule({ providers:[{provide:CampaignService,useValue:service}] });
    const fixture=TestBed.createComponent(CampaignSupportHistoryComponent);
    fixture.componentRef.setInput('context',context); fixture.detectChanges();
    return {fixture,page:fixture.componentInstance,service,response};
  }
  it('rejects history for another organization', () => {
    const {page,response}=setup(); response.next({items:[{organization_id:'foreign'}],next_cursor:''});
    expect(page.items()).toEqual([]); expect(page.error()).toContain('match');
  });
  it('cancels the old history request and clears notes when organization changes', () => {
    const {fixture,page,response}=setup(); page.changeNote('Private draft');
    fixture.componentRef.setInput('context',{...context,organization:{organization_id:'other'}}); fixture.detectChanges();
    expect(page.note()).toBe(''); expect(page.items()).toEqual([]);
    expect(response.observers.length).toBe(1);
  });
  it('submits the verified target and leaves attribution to the server', () => {
    const {page,service}=setup(); page.changeNote('Private note'); page.saveNote();
    expect(service.addPlatformCampaignNote.mock.calls[0][0]).toBe(context);
    expect(service.addPlatformCampaignNote.mock.calls[0][1]).toBe('Private note');
    expect(service.addPlatformCampaignNote.mock.calls[0][2]).toMatch(/^[a-f0-9-]{36}$/);
  });
  it('renders notes as text rather than executable markup', () => {
    const {fixture,response}=setup(); response.next({items:[{operation_id:'id',organization_id:'org',operator_id:'real',action:'support_note',result:'completed',timestamp:'2026-01-01T00:00:00Z',note:'<img src=x onerror=alert(1)>'}],next_cursor:''}); fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.platform-support-note').textContent).toContain('<img');
    expect(fixture.nativeElement.querySelector('.platform-support-note img')).toBeNull();
  });
});
