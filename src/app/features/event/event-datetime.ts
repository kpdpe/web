export function eventDateTime(date: Date | null, time: Date | null): string | null {
  if(!date || !time || !Number.isFinite(date.getTime()) || !Number.isFinite(time.getTime())) return null;
  const combined=new Date(date); combined.setHours(time.getHours(),time.getMinutes(),0,0); return combined.toISOString();
}
