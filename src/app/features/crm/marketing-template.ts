import { sanitizeTemplateBody } from './crm-template-body';

/** API template fields only: linked newsletters never copy HTML into DynamoDB. */
export function marketingTemplatePayload(value: Record<string, unknown>): Record<string, unknown> {
  const emailType = String(value['email_type'] || 'schedule').toLowerCase();
  const resourceId = emailType === 'marketing' ? String(value['resource_id'] || '').trim() : '';
  return {
    name: value['name'],
    subject: value['subject'],
    hide_top_banner: value['show_organization_header'] === false,
    description: value['description'],
    email_type: emailType,
    template_type: String(value['template_type'] || 'custom').toLowerCase(),
    resource_id: resourceId,
    message: resourceId ? '' : sanitizeTemplateBody(value['body']),
    template_type_id: resourceId ? '' : value['template_type_id'] || '',
    tokens: value['tokens'] || '',
  };
}
