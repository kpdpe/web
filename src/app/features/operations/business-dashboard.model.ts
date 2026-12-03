import { apiTimestamp } from '../../shared/forms/api-date';
import { Opportunity, OPPORTUNITY_STAGES, opportunityOpen, opportunityAttention, followUpState } from './business-development.model';
export function businessDashboard(rows: Opportunity[], now: number) {
  const current = new Date(now);
  const month = Date.UTC(current.getUTCFullYear(), current.getUTCMonth(), 1);
  const order = (field: 'create_date' | 'updated_at') => (a: Opportunity,b: Opportunity) =>
    (apiTimestamp(b[field]) || 0) - (apiTimestamp(a[field]) || 0) || a.record_id.localeCompare(b.record_id);
  const sourceCounts = new Map<string,number>();
  rows.forEach(row => { const source=row.source.trim() || 'Unknown'; sourceCounts.set(source,(sourceCounts.get(source)||0)+1); });
  const open=rows.filter(opportunityOpen);
  const quarter=Date.UTC(current.getUTCFullYear(),Math.floor(current.getUTCMonth()/3)*3,1);
  const hasEstimate=(row:Opportunity)=>typeof row.estimated_annual_revenue==='number'&&Number.isFinite(row.estimated_annual_revenue)&&row.estimated_annual_revenue>=0&&/^[A-Z]{3}$/.test(row.revenue_currency||'');
  const hasWeight=(row:Opportunity)=>hasEstimate(row)&&typeof row.probability_percent==='number'&&Number.isFinite(row.probability_percent)&&row.probability_percent>=0&&row.probability_percent<=100;
  const currencies=Array.from(new Set(open.filter(hasEstimate).map(row=>row.revenue_currency!)));
  const revenue=currencies.map(currency=>{
    const estimated=open.filter(row=>row.revenue_currency===currency&&hasEstimate(row));
    const weighted=estimated.filter(hasWeight);
    return {currency,estimated:estimated.reduce((n,row)=>n+row.estimated_annual_revenue!,0),weighted:weighted.length?weighted.reduce((n,row)=>n+row.estimated_annual_revenue!*row.probability_percent!/100,0):null,covered:weighted.length,
      stages:OPPORTUNITY_STAGES.filter(stage=>stage.value!=='won'&&stage.value!=='lost').map(stage=>({label:stage.label,raw:estimated.filter(row=>row.stage===stage.value).reduce((n,row)=>n+row.estimated_annual_revenue!,0),weighted:weighted.filter(row=>row.stage===stage.value).reduce((n,row)=>n+row.estimated_annual_revenue!*row.probability_percent!/100,0)}))};
  });
  return {
    revenue, missingEstimates:open.filter(row=>!hasEstimate(row)).length,missingWeights:open.filter(row=>!hasWeight(row)).length,
    wonThisQuarter:rows.filter(row=>row.stage==='won'&&apiTimestamp(row.closed_at||'')>=quarter&&apiTimestamp(row.closed_at||'')<=now).length,
    unknownWonDates:rows.filter(row=>row.stage==='won'&&!Number.isFinite(apiTimestamp(row.closed_at||''))).length,
    active: rows.filter(opportunityOpen).length,
    newThisMonth: rows.filter(row => apiTimestamp(row.create_date)>=month && apiTimestamp(row.create_date)<=now).length,
    stages: OPPORTUNITY_STAGES.map(stage => ({...stage,count:rows.filter(row=>row.stage===stage.value).length})),
    sources: [...sourceCounts].map(([label,count])=>({label,count,percent:rows.length?count/rows.length:0})),
    recent: [...rows].sort(order('create_date')).slice(0,5),
    followUps: rows.filter(row=>opportunityOpen(row)&&row.follow_up_date&&row.follow_up_status!=='completed'&&row.follow_up_status!=='cancelled').sort((a,b)=>a.follow_up_date.localeCompare(b.follow_up_date)||a.record_id.localeCompare(b.record_id)).slice(0,5),
    attention: rows.filter(row=>opportunityAttention(row,now).length).sort((a,b)=>Number(followUpState(b,now)==='Overdue')-Number(followUpState(a,now)==='Overdue')||order('updated_at')(b,a)).slice(0,5),
    wins: rows.filter(row=>row.stage==='won').sort(order('updated_at')).slice(0,5),
  };
}
