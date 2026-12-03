import { EmailDocument } from './email-document';

export const EMAIL_DESIGN_CATEGORIES: Readonly<Record<string, string>> = {
  'event-invitation': 'Event Invitations',
  'campaign-appeal': 'Donation Requests',
  'general-outreach': 'Campaign Updates',
  'donation-thank-you': 'Thank You Emails',
  'welcome-email': 'Welcome Emails',
  newsletter: 'Newsletters',
};
export const EMAIL_DESIGN_STYLES = [
  'Minimal and Clean', 'Editorial and Magazine', 'Image-Led Storytelling',
  'Bold Fundraising', 'Elegant and Formal', 'Friendly and Community-Oriented',
];
export interface EmailLibraryDesign {
  id: string;
  name: string;
  subject: string;
  description: string;
  category: string;
  style: string;
  document: EmailDocument;
}

/** The backend catalog is authoritative. No duplicate browser-side template definitions. */
export function libraryDesigns(records: readonly Record<string, unknown>[]): EmailLibraryDesign[] {
  return records.filter(row => row['template_scope'] === 'platform' && row['editor_source'] === 'system-design')
    .flatMap(row => {
      try {
        const document = JSON.parse(String(row['editor_json'] || '')) as EmailDocument;
        if (document.schemaVersion !== 1 || !Array.isArray(document.blocks)) return [];
        return [{ id: String(row['email_template_id']), name: String(row['name']), subject: String(row['subject']),
          description: String(row['description']), category: String(row['editor_category']), style: String(row['design_style']), document }];
      } catch { return []; }
    }).sort((left, right) => left.id.localeCompare(right.id));
}
