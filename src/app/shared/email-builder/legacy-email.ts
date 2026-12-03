import { blankEmail, EmailDocument, newEmailBlock, safeActionUrl, safeEmailUrl, validateEmail } from './email-document';
import type { EmailCallToAction } from '../../features/crm/crm-template-action';

/** Conversion is an in-memory proposal. The caller must save a new template explicitly. */
export function legacyEmailDocument(template: Record<string, unknown>): EmailDocument {
  if (template['editor_json']) {
    const existing = JSON.parse(String(template['editor_json'])) as EmailDocument;
    const error = validateEmail(existing);
    if (error) throw new Error(error);
    return structuredClone(existing);
  }
  if (template['resource_id'] || template['template_type'] === 'flyer')
    throw new Error('Linked newsletters and PDF flyers must keep their existing editor.');
  const result = blankEmail();
  result.previewText = String(template['preheader'] || '').slice(0, 250);
  const parsed = new DOMParser().parseFromString(String(template['message'] || ''), 'text/html');
  parsed.querySelectorAll('script,style,noscript,iframe,object').forEach(node => node.remove());
  const tracking = (value: string): boolean => {
    try {
      const url = new URL(value);
      return ['api.gogiveanywhere.com', '6op50ujgu6.execute-api.us-east-1.amazonaws.com'].includes(url.hostname) && url.pathname.endsWith('/organization/tracking/email/pixel');
    } catch { return false; }
  };
  const addText = (value: string, heading = false): void => {
    if (!value.trim()) return;
    if (value.length > 10000) throw new Error('A legacy paragraph exceeds the editor limit. Split it in the classic editor first.');
    const block = newEmailBlock(heading ? 'heading' : 'text');
    block.text = value.trim();
    result.blocks.push(block);
  };
  const visit = (node: Node): void => {
    if (node.nodeType === Node.TEXT_NODE) { addText(node.textContent || ''); return; }
    if (!(node instanceof Element)) return;
    if (node.tagName === 'IMG') {
      const url = node.getAttribute('src') || '';
      if (tracking(url) || node.hasAttribute('data-ga-open-tracking')) return;
      if (!safeEmailUrl(url)) throw new Error('A legacy image needs a hosted HTTPS URL before visual conversion.');
      const image = newEmailBlock('image');
      image.url = url; image.text = ''; image.alt = node.getAttribute('alt') || 'Email image';
      result.blocks.push(image);
      return;
    }
    if (node.tagName === 'A') {
      const url = node.getAttribute('href') || '';
      if (tracking(url)) return;
      if (!safeActionUrl(url)) throw new Error('A legacy link is not supported by the visual editor. Review it in the classic editor first.');
      const button = newEmailBlock('button');
      button.text = node.textContent?.trim() || 'Learn more';
      // Classic destination tokens are supported by the existing CTA contract.
      button.callToAction = { name: button.text, description: button.text, action_label: button.text, action_url: url, action_id: '', trackable: false };
      result.blocks.push(button);
      node.querySelectorAll('img').forEach(visit);
      return;
    }
    if (node.tagName === 'HR') { result.blocks.push(newEmailBlock('divider')); return; }
    if (!node.querySelector('img,a,p,div,table,ul,ol,h1,h2,h3,h4,h5,h6') && node.tagName !== 'BODY') {
      addText((node as HTMLElement).innerHTML.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')
        ? node.textContent || '' : '', /^H[1-6]$/.test(node.tagName));
      return;
    }
    node.childNodes.forEach(visit);
  };
  parsed.body.childNodes.forEach(visit);
  const section = template['action_section'] as { title?: string; actions?: EmailCallToAction[] } | undefined;
  if (section?.title) addText(section.title, true);
  for (const action of section?.actions || []) {
    const block = newEmailBlock('button');
    block.text = action.action_label;
    block.callToAction = structuredClone(action);
    result.blocks.push(block);
  }
  const error = validateEmail(result);
  if (error) throw new Error(error);
  return result;
}
