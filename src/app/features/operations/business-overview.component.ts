import { Component, computed, input, output } from '@angular/core';
import { CurrencyPipe, PercentPipe } from '@angular/common';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { ChartModule, CategoryService, ColumnSeriesService, TooltipService, AccumulationChartModule, PieSeriesService, AccumulationLegendService, AccumulationTooltipService } from '@syncfusion/ej2-angular-charts';
import { Opportunity, opportunityAttention, followUpState } from './business-development.model';
import { businessDashboard } from './business-dashboard.model';
@Component({selector:'app-business-overview',imports:[ButtonModule,CurrencyPipe,PercentPipe,ChartModule,AccumulationChartModule],providers:[CategoryService,ColumnSeriesService,TooltipService,PieSeriesService,AccumulationLegendService,AccumulationTooltipService],templateUrl:'./business-overview.component.html',styleUrl:'./business-overview.component.css'})
export class BusinessOverviewComponent {
  readonly rows=input<Opportunity[]>([]); readonly now=input(Date.now());
  readonly loading=input(false); readonly error=input(''); readonly ready=input(false);
  readonly open=output<Opportunity>(); readonly browse=output<{view:number;stage?:string;source?:string;month?:boolean;active?:boolean}>(); readonly retry=output<void>();
  readonly data=computed(()=>businessDashboard(this.rows(),this.now()));
  readonly axis={valueType:'Category',labelIntersectAction:'Wrap'};
  readonly tooltip={enable:true}; readonly legend={visible:true,position:'Bottom'};
  readonly sections=computed(()=>[
    {title:'Recent Opportunities',view:1,rows:this.data().recent,empty:'No opportunities recorded.'},
    {title:'Upcoming & Overdue Follow-ups',view:2,rows:this.data().followUps,empty:'No scheduled follow-ups.'},
    {title:'Opportunities Requiring Attention',view:3,rows:this.data().attention,empty:'No actionable flags.'},
    {title:'Won Opportunities',view:1,stage:'won',rows:this.data().wins,empty:'No won opportunities recorded.'}
  ]);
  readonly followUp=followUpState; readonly issues=opportunityAttention;
  stageClick(event:{point?:{index:number}}):void {const stage=this.data().stages[event.point?.index??-1];if(stage)this.browse.emit({view:1,stage:stage.value});}
}
