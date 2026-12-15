import { apiDate } from '../../shared/forms/api-date';
import { organizationTimeZone } from '../event/event-time-zone';
import { environment } from '../../../environments/environment';
import { LearningReviewComponent } from './learning-review.component';
import { LearningReviewScope } from './learning-review.model';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { forkJoin, map, distinctUntilChanged, catchError, of } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { organizationIdFor, AuthSessionService } from '../../core/auth/auth-session.service';
import { AiAssistantService } from './ai-assistant.service';
import { OutreachRow, scopeOutreach, outreachState, outreachContext } from './outreach-dashboard.model';

@Component({selector:'app-outreach-dashboard',standalone:true,imports:[CommonModule,FormsModule,RouterLink,LearningReviewComponent],
templateUrl:'./outreach-dashboard.component.html',styleUrl:'./outreach-dashboard.component.css'})
export class OutreachDashboardComponent {
 private readonly route=inject(ActivatedRoute);
 private readonly router=inject(Router);
 private loadRequest=0;
 private readonly api=inject(AiAssistantService);
 private readonly sessions=inject(AuthSessionService);
 private readonly destroy=inject(DestroyRef);
 readonly loading=signal(true); readonly error=signal('');
 readonly organizationZone = signal<string | null>(null);
 readonly learningScope = computed<LearningReviewScope | null>(() => {
  const session = this.sessions.session();
  const context = this.context();
  const resourceType = String(context['source_type'] || context['resource_type'] || '').toLowerCase();
  const sourceId = String(context['source_id'] || '').trim();
  const resourceId = String(context['resource_id'] || '').trim();
  const organizationId = organizationIdFor(session);
  const runway = new URL(environment.apiBaseUrl).pathname.split('/').filter(Boolean).at(-1) || '';
  if (this.loading() || this.error() || !session?.accountId || !organizationId || !this.journey() ||
      !['dev', 'prod', 'development'].includes(runway) || !['campaign', 'offering'].includes(resourceType) ||
      (!sourceId && !resourceId) || (sourceId && resourceId && sourceId !== resourceId)) return null;
  return { organizationId, runway, resourceType: resourceType as 'campaign' | 'offering',
    resourceId: sourceId || resourceId, reviewerAccountId: session.accountId, journeyId: this.journey(), organizationTimeZone: this.organizationZone() };
 });
 readonly rows=signal<OutreachRow[]>([]); readonly context=signal<OutreachRow>({});
 readonly plans=signal<string[]>([]); readonly journey=signal('');
 conversationId=''; messages:readonly any[]=[]; allRows:readonly OutreachRow[]=[];
 filter=signal('all'); search=signal(''); readonly state=outreachState;
 readonly statuses=['all','scheduled','processing','completed','failed','cancelled'];
 readonly visible=computed(()=>this.rows().filter(r=>
  (this.filter()==='all'||this.state(r)===this.filter()) &&
  (String(r['title']||'')+' '+String(r['asset_type']||'')).toLowerCase().includes(this.search().toLowerCase())));
 readonly channel=computed(()=>{
  const c=this.context(),type=String(c['source_type']||c['resource_type']||'').toLowerCase();
  return ({campaign:'Campaign',offering:'General Fund',event:'Event',raffle:'Raffle',auction:'Auction',workshop:'Class / Workshop',class:'Class / Workshop'} as Record<string,string>)[type]||'Outreach';
 });
 readonly name=computed(()=>String(this.context()['source_name']||this.context()['resource_name']||this.context()['name']||'Outreach plan'));
 constructor(){this.route.paramMap.pipe(map(p=>p.get('chatid')||''),distinctUntilChanged(),takeUntilDestroyed(this.destroy)).subscribe(id=>{
  this.conversationId=id;this.load();
 });}

 readonly metrics=signal<OutreachRow[]>([]);
 readonly metricsLoading=signal(false); readonly metricsError=signal('');
 readonly metricLabels=[{key:'trackable_mails',label:'Tracked emails'},{key:'opened_mails',label:'Opened'},
 {key:'clicked_link_mails',label:'Clicked'},{key:'converted_mails',label:'Converted'},{key:'amount',label:'Attributed amount'}];
 readonly totals=computed(()=>Object.fromEntries(this.metricLabels.map(m=>[m.key,this.metrics().reduce((sum,r)=>sum+Number(r[m.key]||0),0)])));
 readonly hasMetrics=computed(()=>this.metrics().some(r=>Number(r['trackable_mails'])>0));
 metricFor(row:OutreachRow):OutreachRow|undefined{return this.metrics().find(m=>m['schedule_id']===row['outreach_schedule_id']);}
 private metricRequest=0;
 private loadMetrics():void {
  const request=++this.metricRequest;
  this.metrics.set([]);this.metricsError.set('');this.metricsLoading.set(false);
  const session=this.sessions.session();
  const ids=this.rows().map(r=>String(r['outreach_schedule_id']||'')).filter(Boolean);
  if(!session||!ids.length)return;
  this.metricsLoading.set(true);
  const quote=(s:string)=>"'" + s.replaceAll("'","''") + "'";
  const sql="select sourcetypeid as schedule_id, count(distinct emaildeliveryid) as trackable_mails,"+
   " count(distinct emaildeliveryid) filter(where readstatus='read') as opened_mails,"+
   " count(distinct emaildeliveryid) filter(where readstatus='read' and actionpage is true) as clicked_link_mails,"+
   " count(distinct emaildeliveryid) filter(where readstatus='read' and transactiondate is not null) as converted_mails,"+
   " coalesce(sum(actionamount),0) as amount from vwcrmemaildelivery where deliverystatus='delivery'"+
   " and hasactionsection is true and hastrackableaction is true and lower(sourcetype)='outreach-schedule'"+
   " and organizationid="+quote(organizationIdFor(session))+" and sourcetypeid in ("+ids.map(quote).join(',')+") group by sourcetypeid";
  this.api.runSql(sql).pipe(takeUntilDestroyed(this.destroy)).subscribe({next:r=>{
   if(request!==this.metricRequest)return;
   if(!Array.isArray(r.data_set)) {
    this.metricsError.set('Performance data could not be loaded. Refresh to retry.');
   } else this.metrics.set([...(r.data_set||[])]);
   this.metricsLoading.set(false);
  },error:()=>{if(request!==this.metricRequest)return;this.metricsError.set('Performance data could not be loaded. Refresh to retry.');this.metricsLoading.set(false);}});
 }
 count(status:string):number{return this.rows().filter(r=>this.state(r)===status).length;}
 load():void {
  const session=this.sessions.session();
  if(!session){this.error.set('Sign in to view this outreach plan.');this.loading.set(false);return;}
  this.loading.set(true);this.error.set('');this.rows.set([]);this.organizationZone.set(null);
  const request=++this.loadRequest;
  forkJoin({schedule:this.api.getCompletedOutreachAssets(session,this.conversationId),
   chat:this.api.getConversation(session,this.conversationId),
   profile:organizationIdFor(session) ? this.api.getOrganizationProfile(session).pipe(catchError(() => of(null))) : of(null)})
   .pipe(takeUntilDestroyed(this.destroy)).subscribe({next:({schedule,chat,profile})=>{
    if(request!==this.loadRequest)return;
    this.organizationZone.set(profile ? organizationTimeZone(profile) : null);
    this.messages=chat.conversation?.recent_messages||[];this.allRows=schedule.outreach_schedule||[];
    this.plans.set([...new Set(this.allRows.filter(r=>r['conversation_id']===this.conversationId)
      .map(r=>String(r['journey_instance_id']||'')).filter(Boolean))]);
    const requested=this.route.snapshot.queryParamMap.get('journey')||'';
    this.selectPlan(requested||(this.plans().length===1?this.plans()[0]:''));
    this.loading.set(false);
   },error:()=>{if(request!==this.loadRequest)return;this.error.set('Unable to load this outreach plan. Please retry.');this.loading.set(false);}});
 }
 selectPlan(id:string):void {
  if(id && this.route.snapshot.queryParamMap.get('journey')!==id) void this.router.navigate(['/ai-assistant',this.conversationId,'outreach'],{queryParams:{journey:id},replaceUrl:true});
  this.journey.set(id);this.rows.set(scopeOutreach(this.allRows,this.conversationId,id));
  this.context.set(outreachContext(this.messages,id));this.filter.set('all');this.search.set('');this.loadMetrics();
 }
 date(value:unknown):string {
  if(!value)return 'Not scheduled';const d=apiDate(value);
  return Number.isNaN(d.getTime())?'Not scheduled':this.organizationZone() ? d.toLocaleString('en-US', { timeZone: this.organizationZone()! }) : 'Organization time zone required';
 }
}

