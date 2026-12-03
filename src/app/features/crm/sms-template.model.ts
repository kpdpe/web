export interface SmsTemplate {
  name: string;
  body: string;
}

// Source: GoGiveAnywhere.Web origin/Give-2774, SmsCampaignsComponent.
export const DEFAULT_SMS_TEMPLATES: readonly SmsTemplate[] = [
    {
      name: 'Donation Appeal',
      body: 'Hi {{first_name}}, your support makes a real difference! Help us reach our campaign goal today by giving to {{organization_name}}. Every gift counts: [Link]',
    },
    {
      name: 'Campaign Update',
      body: 'Exciting news, {{first_name}}! Thanks to donors like you, {{organization_name}} has reached 75% of our goal. See the latest impact: [Link]',
    },
    {
      name: 'Event Reminder',
      body: 'Reminder for {{first_name}}: Our upcoming charity event starts tomorrow at 6 PM! We cannot wait to see you there. Details: [Link]',
    },
    {
      name: 'Auction Notification',
      body: 'Hi {{first_name}}, the {{organization_name}} charity auction is live! Place your bids now on exclusive items to support our cause: [Link]',
    },
    {
      name: 'Volunteer Reminder',
      body: 'Hi {{first_name}}, thank you for volunteering with {{organization_name}} this weekend. Please arrive 15 minutes early for check-in. See you soon!',
    },
    {
      name: 'Thank-You Message',
      body: 'Dear {{first_name}}, thank you so much for your generous support of {{organization_name}}. Your kindness creates lasting impact in our community!',
    },
    {
      name: 'Urgent Announcement',
      body: 'Urgent update from {{organization_name}}: We need immediate community support. Please check this brief announcement on how you can help: [Link]',
    },
  ];

export function readSmsTemplates(storage: Pick<Storage, 'getItem'>, organizationId: string): SmsTemplate[] {
  if (!organizationId) throw new Error('No organization context is available.');
  const saved = storage.getItem(`sms-templates-${organizationId}`);
  if (saved === null) return DEFAULT_SMS_TEMPLATES.map(template => ({ ...template }));
  const parsed: unknown = JSON.parse(saved);
  if (!Array.isArray(parsed) || !parsed.every(template =>
    template && typeof template.name === 'string' && typeof template.body === 'string')) {
    throw new Error('Saved SMS templates are invalid.');
  }
  return parsed;
}

export function writeSmsTemplates(storage: Pick<Storage, 'setItem'>, organizationId: string, templates: SmsTemplate[]): void {
  if (!organizationId) throw new Error('No organization context is available.');
  storage.setItem(`sms-templates-${organizationId}`, JSON.stringify(templates));
}
