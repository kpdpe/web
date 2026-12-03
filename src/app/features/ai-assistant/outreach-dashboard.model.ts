export type OutreachRow = Record<string, any>;
export function scopeOutreach(rows: readonly OutreachRow[], conversation: string, journey: string): OutreachRow[] {
 if (!conversation || !journey) return [];
 return rows.filter(r=>r['conversation_id']===conversation && r['journey_instance_id']===journey)
 .sort((a,b)=>String(a['schedule_date']||'').localeCompare(String(b['schedule_date']||'')));
}
export function outreachState(r:OutreachRow):string {return String(r['status_state']||'unknown').trim().toLowerCase();}
export function outreachContext(messages:readonly any[], id:string):OutreachRow {
 for(const message of [...messages].reverse()) for(const block of message.blocks||[]) {
  const d=block.data||{},r=d.result||d,p=d.parameters||r.parameters||{};
  const ids=[d.journey_instance_id,r.journey_instance_id,p.journey_instance_id,
   ...(r.actions||[]).map((a:any)=>a.payload?.journey_instance_id),
   ...(r.schedule_items||[]).map((a:any)=>a.journey_instance_id)];
  if(id && ids.includes(id) && (p.source_type || p.resource_type || r.source_type || r.resource_type)) return {...r,...p};
 }
 return {};
}

