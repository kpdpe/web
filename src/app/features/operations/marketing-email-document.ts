import { GIVEANYWHERE_EMAIL_LOGO_URL } from '../../core/config/branding';
import { MarketingSelection } from './marketing-emails.service';
import { sanitizeTemplateBody } from '../crm/crm-template-body';

const managedSelector = '[data-marketing-block]';
function parse(html: string): Document {
  return new DOMParser().parseFromString(sanitizeTemplateBody(html), 'text/html');
}
function escape(value: string | undefined): string {
  const element = document.createElement('span');
  element.textContent = value || '';
  return element.innerHTML;
}

/** Legacy fields seed the canvas once. Subsequent edits are stored in edited_html. */
export function starterEmailDocument(selection: MarketingSelection): string {
  return (
    '<div style="max-width:660px;margin:auto;padding:24px;font-family:Arial,sans-serif;color:#15253e">' +
    '<div style="display:none;max-height:0;overflow:hidden">' +
    escape(selection.preview_text) +
    '</div>' +
    '<div data-marketing-block="branding"></div><hr><p>Dear [FIRST_NAME],</p>' +
    '<h2>' +
    escape(selection.headline || selection.subject) +
    '</h2><p>' +
    escape(selection.introduction).replace(/\n/g, '<br>') +
    '</p>' +
    '<div data-marketing-block="cta" style="text-align:center;padding:20px 0"></div>' +
    '<div data-marketing-block="signature"></div></div>'
  );
}

/** Upgrade only the old generated wordmark; keep custom headings and all message content. */
export function ensureEmailBranding(html: string): string {
  const doc = parse(html);
  if (!doc.querySelector('[data-marketing-block="branding"]')) {
    const branding = doc.createElement('div');
    branding.setAttribute('data-marketing-block', 'branding');
    const oldHeading = Array.from(doc.querySelectorAll('h1')).find(
      (node) => node.textContent?.replace(/\s/g, '') === 'GiveAnywhere',
    );
    const existingLogo = Array.from(doc.querySelectorAll('img')).find(
      (node) =>
        node.getAttribute('src') === GIVEANYWHERE_EMAIL_LOGO_URL &&
        !node.closest('footer,[data-marketing-block]'),
    );
    if (oldHeading) oldHeading.replaceWith(branding);
    else if (existingLogo) existingLogo.replaceWith(branding);
    else
      (doc.body.firstElementChild?.tagName === 'DIV'
        ? doc.body.firstElementChild
        : doc.body
      ).prepend(branding);
  }
  return doc.body.innerHTML;
}

export function prepareEmailDocument(html: string): string {
  const doc = parse(
    html.replace(
      /<!--marketing-signature-->|\[CRM_SIGNATURE\]/g,
      '<div data-marketing-block="signature"></div>',
    ),
  );
  if (!doc.querySelector('[data-marketing-block="signature"]')) {
    const signature = doc.createElement('div');
    signature.setAttribute('data-marketing-block', 'signature');
    doc.body.append(signature);
  }
  return ensureEmailBranding(doc.body.innerHTML);
}

/** Derive the visible protected blocks from metadata, never from edited markup. */
export function displayEmailDocument(
  html: string,
  selection: MarketingSelection,
  signature: string,
  destination: string,
): string {
  const doc = parse(html);
  for (const block of doc.querySelectorAll(managedSelector)) {
    block.setAttribute('contenteditable', 'false');
    if (block.getAttribute('data-marketing-block') === 'branding') {
      const logo = doc.createElement('img');
      logo.src = GIVEANYWHERE_EMAIL_LOGO_URL;
      logo.alt = 'GiveAnywhere';
      logo.width = 200;
      logo.setAttribute(
        'style',
        'display:block;width:200px;max-width:100%;height:auto;border:0;margin:0 0 20px',
      );
      block.replaceChildren(logo);
    } else if (block.getAttribute('data-marketing-block') === 'signature') {
      block.innerHTML =
        sanitizeTemplateBody(signature) || '<p style="color:#667085">No signature selected</p>';
    } else if (block.getAttribute('data-marketing-block') === 'cta') {
      const link = doc.createElement('a');
      link.textContent = selection.button_text || 'Choose button text';
      if (/^https?:\/\//.test(destination)) link.setAttribute('href', destination);
      link.setAttribute(
        'style',
        'display:inline-block;background:#542488;color:#ffffff;padding:16px 28px;text-decoration:none;border-radius:6px',
      );
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
      block.replaceChildren(link);
    }
  }
  return doc.body.innerHTML;
}

/** Reject deleted or nested managed blocks; the server repeats this check independently. */
export function captureEmailDocument(html: string, websiteLink: boolean): string {
  const doc = parse(html);
  if (
    doc.querySelectorAll('[data-marketing-block="branding"]').length !== 1 ||
    doc.querySelectorAll('[data-marketing-block="signature"]').length !== 1 ||
    (websiteLink && doc.querySelectorAll('[data-marketing-block="cta"]').length !== 1)
  ) {
    throw new Error(
      'Keep the protected logo, button and signature in your email. Undo the removal to continue.',
    );
  }
  for (const block of doc.querySelectorAll(managedSelector)) {
    if (
      !['branding', 'cta', 'signature', 'required'].includes(
        block.getAttribute('data-marketing-block') || '',
      ) ||
      block.querySelector(managedSelector)
    ) {
      throw new Error('Protected email blocks cannot be nested or renamed.');
    }
    if (block.getAttribute('data-marketing-block') !== 'required') block.innerHTML = '';
    block.removeAttribute('contenteditable');
  }
  const result = doc.body.innerHTML;
  if (new TextEncoder().encode(result).length > 48000) {
    throw new Error(
      'Email content must be under 48 KB. Use hosted image URLs instead of embedded images.',
    );
  }
  return result;
}

/** Update selected legacy article blocks, retaining edits to articles that remain selected. */
export function synchronizeEmailArticles(edited: string, fresh: string): string {
  const current = parse(edited);
  const source = parse(fresh);
  const blocks = Array.from(current.querySelectorAll('[data-marketing-content]'));
  const next = Array.from(source.querySelectorAll('[data-marketing-content]'));
  if (!blocks.length) return fresh;
  const anchor = current.createComment('selected articles');
  blocks[0].before(anchor);
  blocks.forEach((block) => block.remove());
  for (const block of next) {
    const existing = blocks.find(
      (item) =>
        item.getAttribute('data-marketing-content') ===
        block.getAttribute('data-marketing-content'),
    );
    anchor.before(existing || current.importNode(block, true));
  }
  anchor.remove();
  return current.body.innerHTML;
}

export function blankClassicEmailDocument(): string {
  return '<div data-marketing-block="branding"></div><p><br></p><div data-marketing-block="signature"></div>';
}

export function hasClassicEmailContent(html: string): boolean {
  const document = parse(html);
  document.querySelectorAll('[data-marketing-block],style,script').forEach(element => element.remove());
  return !!document.body.textContent?.replace(/\u00a0/g, ' ').trim() || !!document.querySelector('img[src]');
}
