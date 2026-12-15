import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { LearningReviewComponent } from './learning-review.component';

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
 function setup(fail=false,empty=false,channel='raffle',accountType='organization'){
  const api={
   getOrganizationProfile:vi.fn(()=>of({geo_info:{time_zone_name:'America/Los_Angeles'}})),
   getCompletedOutreachAssets:vi.fn(()=>fail?throwError(()=>new Error('Unavailable')):of({outreach_schedule:empty?[]:[row,{...row,journey_instance_id:'other',outreach_schedule_id:'task2',title:'Other fundraiser'}]})),
   getConversation:vi.fn(()=>of({conversation:{recent_messages:[{blocks:[{data:{journey_instance_id:'raffle-plan',parameters:{source_type:channel,source_id:'fund',source_name:'Hawaii Raffle'}}}]}]}})),
   runSql:vi.fn((_query:string)=>of({data_set:empty?[]:[{schedule_id:'task1',trackable_mails:10,opened_mails:4,clicked_link_mails:2,converted_mails:1,amount:50}]}))
  };
  TestBed.configureTestingModule({imports:[OutreachDashboardComponent],providers:[provideRouter([]),
   {provide:ActivatedRoute,useValue:{paramMap:of(convertToParamMap({chatid:'chat'})),snapshot:{queryParamMap:convertToParamMap({journey:'raffle-plan'})}}},
   {provide:AuthSessionService,useValue:{session:()=>({accountId:accountType==='staff'?'staff-id':'org',organizationId:'org',accountType})}},
   {provide:AiAssistantService,useValue:api}]});
  TestBed.overrideComponent(OutreachDashboardComponent, { remove: { imports: [LearningReviewComponent] }, add: { schemas: [CUSTOM_ELEMENTS_SCHEMA] } });
  const fixture=TestBed.createComponent(OutreachDashboardComponent);fixture.detectChanges();return {fixture,api,component:fixture.componentInstance};
 }
 it('supplies organization, environment and resource scope for a General Fund review',()=>{
  const {component}=setup(false,false,'offering');
  expect(component.learningScope()).toEqual(expect.objectContaining({organizationId:'org',resourceType:'offering',resourceId:'fund',runway:'dev',organizationTimeZone:'America/Los_Angeles'}));
  component.context.set({source_type:'offering',source_id:'fund',resource_id:'other'});
  expect(component.learningScope()).toBeNull();
 });
 it('uses the staff organization and rejects individual review context',()=>{
  const {component}=setup(false,false,'offering','staff');
  expect(component.learningScope()).toEqual(expect.objectContaining({organizationId:'org',reviewerAccountId:'staff-id'}));
 });
 it('keeps the dashboard usable when the organization zone cannot be read',()=>{
  const {component,api}=setup(false,false,'offering');
  api.getOrganizationProfile.mockReturnValue(throwError(()=>new Error('Unavailable')));
  component.load();
  expect(component.error()).toBe('');
  expect(component.learningScope()?.organizationTimeZone).toBeNull();
 });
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
 it('renders UTC schedule timestamps in the organization time zone', () => {
  const { component } = setup();
  expect(component.date('2026-11-11T20:18:04')).toBe(component.date('2026-11-11T20:18:04Z'));
  expect(component.date('2026-11-11T20:18:04')).toContain('12:18:04');
  component.organizationZone.set(null);
  expect(component.date('2026-11-11T20:18:04')).toBe('Organization time zone required');
 });
 it('shows a recoverable loading error',()=>{
  const {fixture}=setup(true);
  expect(fixture.nativeElement.textContent).toContain('Unable to load this outreach plan');
  expect(fixture.nativeElement.textContent).toContain('Retry');
 });
});


vi.mock('@syncfusion/ej2-angular-inputs', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-buttons', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-dropdowns', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-calendars', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-navigations', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-popups', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-grids', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-richtexteditor', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));

vi.mock('@syncfusion/ej2-angular-charts', () => new Proxy({}, { has: () => true, get: (_target, name) => name === 'then' ? undefined : class {} }));
