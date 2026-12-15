import { inject } from '@angular/core';
import { CAMPAIGN_EDITOR_CONTEXT, supportManagementPath } from './campaign-editor-context';

/** Keep existing domain links in the verified support workspace without changing login identity. */
export function channelSupportNavigation() {
  const support = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  return (commands: string | readonly unknown[]): any[] => {
    const original = typeof commands === 'string' ? [commands] : [...commands];
    if (support?.creationChannel) return [supportManagementPath(support.creationChannel), 'all'];
    const type = support?.value.record?.record_type;
    if (!support || !type || !['raffle', 'auction', 'store', 'class'].includes(type)) return original;
    const parts = original.flatMap(value => String(value).split('/')).filter(Boolean);
    if (parts[0] !== type) return original;
    parts.shift();
    const id = support.value.record!.record_id;
    const suffix = parts.filter(part => part !== id);
    return [supportManagementPath(type), support.value.organization.organization_id, id, ...(suffix.length ? suffix : ['edit'])];
  };
}
