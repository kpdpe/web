import { inject } from '@angular/core';
import { CAMPAIGN_EDITOR_CONTEXT } from './campaign-editor-context';

/** Keep reused Event workspace links inside the verified support editor. */
export function eventSupportNavigation() {
  const context = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  return (commands: string | readonly unknown[]): any[] => {
    if (context?.creationChannel) return ['/operations/events/all'];
    const parts = (typeof commands === 'string' ? [commands] : commands).flatMap(value => String(value).split('/')).filter(Boolean);
    if (!context || context.value.record?.record_type !== 'event' || parts[0] !== 'event') {
      return typeof commands === 'string' ? [commands] : [...commands];
    }
    const eventId = context.value.record.record_id;
    const base = ['/operations/events', context.value.organization.organization_id, eventId];
    let rest = parts.slice(1);
    if (rest[0] === eventId) rest = rest.slice(1);
    if (!rest.length || rest[0] === 'edit') rest = ['edit'];
    return [...base, ...rest];
  };
}
