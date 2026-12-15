import type { OperationsAccess } from './operations-access.service';

export const operationsModules = {
  BusinessDevelopment: 'Business Development',
  Partners: 'Partners',
  MarketingEmails: 'Marketing Emails',
  ResourceCenter: 'Resource Center',
  Promotions: 'Promotions & Discounts',
  Spotlight: 'Spotlight',
  Referrals: 'Referrals',
  ReferralCommissions: 'Referral Commissions',
  DonationsPledges: 'Donations & Pledges',
  Campaigns: 'Campaigns',
  Events: 'Events',
  Stores: 'Stores',
  Auctions: 'Auctions',
  Raffles: 'Raffles',
  Classes: 'Classes',
  Optimization: 'Optimization',
  CRM: 'CRM',
  AccountManagement: 'Account Management',
  Support: 'Support',
} as const;
export type ModuleId = keyof typeof operationsModules;
export const moduleIds = Object.keys(operationsModules) as ModuleId[];
export const marketingModules: ModuleId[] = ['MarketingEmails','ResourceCenter','Promotions','Spotlight'];
export const referralModules: ModuleId[] = ['Referrals','ReferralCommissions'];

export function administrator(access: OperationsAccess): boolean {
  return access.allowed && (access.can_delegate || access.is_platform_operator);
}
export function permits(access: OperationsAccess, ...ids: ModuleId[]): boolean {
  return access.allowed && ids.some(id => moduleIds.includes(id) &&
    (administrator(access) || access.allowed_operations_modules?.includes(id) === true));
}
const routeModules: Record<string, ModuleId[]> = {
  'business-development': ['BusinessDevelopment'], partners: ['Partners'], accounts: ['AccountManagement'],
  'donations-pledges': ['DonationsPledges'], crm: ['CRM'], 'support-center': ['Support'], support: ['Support'],
  campaigns: ['Campaigns'], events: ['Events'], stores: ['Stores'], auctions: ['Auctions'], classes: ['Classes'],
  raffles: ['Raffles'], resources: ['ResourceCenter'], marketing: ['MarketingEmails'], spotlight: ['Spotlight'],
  add: ['Referrals'], edit: ['Referrals'], commissions: ['ReferralCommissions']
};
export function modulesForPath(path = ''): ModuleId[] {
  const key = path.split('/')[0];
  return Object.hasOwn(routeModules, key) ? routeModules[key] : [];
}
export function routeAllowed(access: OperationsAccess, modules?: ModuleId[]): boolean {
  return modules?.length ? permits(access, ...modules) : administrator(access);
}
