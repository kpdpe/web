import type { GeneralFundIdentity } from './general-fund-poster';

export interface FundraisingDetails {
  identity: GeneralFundIdentity;
  goal?: number;
  raised?: number;
  currency: string;
  deadline: string;
}

/** Extract text without executing HTML; retain paragraph boundaries. */
export function posterPlainText(value: string): string {
  const parsed = new DOMParser().parseFromString(value || '', 'text/html');
  parsed.querySelectorAll('script,style,iframe,object,embed,form,button,input,select,textarea,template').forEach(node => node.remove());
  parsed.querySelectorAll('br').forEach(node => node.replaceWith('\n'));
  parsed.querySelectorAll('p,div,li,h1,h2,h3,h4,blockquote,tr').forEach(node => node.append('\n'));
  return (parsed.body.textContent || '').replace(/\u00a0/g, ' ').replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function posterIdentity(profile: Record<string, any>): GeneralFundIdentity {
  const text = (value: unknown) => typeof value === 'string' ? value.trim() : '';
  const address = profile['businesss_address'] || profile['business_address'];
  const parts = address ? [address.street_1, address.street_2, address.city, address.state, address.postal_code, address.country_name || address.country_code].map(text).filter(Boolean) : [];
  const digits = text(profile['ein']).replace(/[-\s]/g, '');
  return {
    legalName: text(profile['name']),
    ein: /^\d{9}$/.test(digits) ? digits.slice(0, 2) + '-' + digits.slice(2) : '',
    address: text(profile['address']) || parts.join(', '),
    website: text(profile['url']), warnings: [], missionOptional: true,
  };
}

export function campaignFinances(record: Record<string, any>): Pick<FundraisingDetails, 'goal' | 'raised' | 'currency'> {
  const amount = (value: unknown) => value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value)) ? Number(value) : undefined;
  const goal = amount(record['goal_amount']);
  return {
    goal: record['has_target_goal'] !== false && goal !== undefined && goal > 0 ? goal : undefined,
    // received_amount is the existing CampaignInfo accounting aggregate; never sum payments here.
    raised: amount(record['received_amount']),
    currency: typeof record['currency'] === 'string' ? record['currency'] : 'USD',
  };
}
