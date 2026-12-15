import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { OutreachDashboardComponent } from './outreach-dashboard.component';
import { AiAssistantService } from './ai-assistant.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { scopeOutreach, outreachContext } from './outreach-dashboard.model';

describe('Shared outreach dashboard',()=>{
 const row={conversation_id:'chat',journey_instance_id:'raffle-plan',outreach_schedule_id:'task1',asset_type:'email',
 title:'Launch email',status_state:'completed',schedule_date:'2026-10-01T12:00:00Z',completed_date:'2026-10-01T12:01:00Z'};
 it('isolates the selected plan and conversation',()=>{
  expect(scopeOutreach([row,{...row,journey_instance_id:'auction-plan'},{...row,conversation_id:'other'}],'chat','raffle-plan')).toEqual([row]);
  expect(scopeOutreach([row],'chat','')).toEqual([]);
 });
 for(const channel of ['campaign','event','raffle','auction','workshop']) {
  it('recovers '+channel+' context from the matching journey',()=>{
   const messages=[{blocks:[{data:{journey_instance_id:'wrong',parameters:{source_name:'Wrong'}}},
    {data:{journey_instance_id:'plan',parameters:{source_type:channel,source_name:'My fundraiser'}}}]}];
   expect(outreachContext(messages,'plan')['source_type']).toBe(channel);
   expect(outreachContext(messages,'plan')['source_name']).toBe('My fundraiser');
  });
 }
 function setup(fail=false,empty=false){
  const api={
   getCompletedOutreachAssets:vi.fn(()=>fail?throwError(()=>new Error('Unavailable')):of({outreach_schedule:empty?[]:[row,{...row,journey_instance_id:'other',outreach_schedule_id:'task2',title:'Other fundraiser'}]})),
   getConversation:vi.fn(()=>of({conversation:{recent_messages:[{blocks:[{data:{journey_instance_id:'raffle-plan',parameters:{source_type:'raffle',source_name:'Hawaii Raffle'}}}]}]}})),
   runSql:vi.fn((_query:string)=>of({data_set:empty?[]:[{schedule_id:'task1',trackable_mails:10,opened_mails:4,clicked_link_mails:2,converted_mails:1,amount:50}]}))
  };
  TestBed.configureTestingModule({imports:[OutreachDashboardComponent],providers:[provideRouter([]),
   {provide:ActivatedRoute,useValue:{paramMap:of(convertToParamMap({chatid:'chat'})),snapshot:{queryParamMap:convertToParamMap({journey:'raffle-plan'})}}},
   {provide:AuthSessionService,useValue:{session:()=>({accountId:'org',organizationId:'org'})}},
   {provide:AiAssistantService,useValue:api}]});
  const fixture=TestBed.createComponent(OutreachDashboardComponent);fixture.detectChanges();return {fixture,api,component:fixture.componentInstance};
 }
 it('renders execution details and measured outcomes for this plan only',()=>{
  const {fixture,api,component}=setup();
  expect(fixture.nativeElement.textContent).toContain('Hawaii Raffle');
  expect(fixture.nativeElement.textContent).toContain('Launch email');
  expect(fixture.nativeElement.textContent).not.toContain('Other fundraiser');
  expect(component.totals()['amount']).toBe(50);
  expect(api.runSql.mock.calls[0]![0]).toContain("'task1'");
  expect(api.runSql.mock.calls[0]![0]).not.toContain("'task2'");
  component.filter.set('failed');fixture.detectChanges();
  expect(fixture.nativeElement.textContent).toContain('No tasks match');
 });
 it('shows unavailable instead of invented metrics for empty plans',()=>{
  const {fixture,component}=setup(false,true);
  expect(component.hasMetrics()).toBe(false);
  expect(fixture.nativeElement.textContent).toContain('No tracked performance is available');
 });
 it('shows a recoverable loading error',()=>{
  const {fixture}=setup(true);
  expect(fixture.nativeElement.textContent).toContain('Unable to load this outreach plan');
  expect(fixture.nativeElement.textContent).toContain('Retry');
 });
});

