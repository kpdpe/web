export type CrmSidebarSection = 'communications' | 'contacts';

/** The CRM sidebar keeps communications above contact management on every page. */
export const CRM_SIDEBAR_SECTIONS: readonly CrmSidebarSection[] = [
  'communications',
  'contacts',
];

export function crmSidebarSectionLabel(section: CrmSidebarSection): string {
  return section === 'communications' ? 'Email' : 'Contacts';
}

/**
 * Management and edit routes use different item IDs for the same destinations.
 * Keep the visual ordering in one place so Contact Groups and Contacts cannot
 * swap while moving between those routes.
 */
export function crmSidebarItemOrder(section: CrmSidebarSection, itemId: string): number {
  const order =
    section === 'contacts'
      ? ['groups', 'group', 'contacts', 'contact']
      : ['emailMarketing', 'email', 'templates', 'template'];
  const index = order.indexOf(itemId);
  return index === -1 ? order.length : index;
}
