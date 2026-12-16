import type { EmailCallToAction } from '../../features/crm/crm-template-action';
export type EmailBlockType = 'custom-html' | 'columns' | 'heading' | 'text' | 'image' | 'button' | 'divider' | 'spacer' | 'logo' | 'header' | 'footer' | 'video' | 'social-links'
  | 'donation-cta' | 'campaign-progress' | 'campaign-summary' | 'campaign-image' | 'campaign-deadline' | 'event-image' | 'event-registration' | 'event-details'
  | 'sponsorship-cta' | 'raffle-promotion' | 'auction-promotion' | 'workshop-registration' | 'impact-stats' | 'organization-mission'
  | 'contact-information' | 'donor-personalization';
export const EMAIL_RESOURCE_KINDS: Partial<Record<EmailBlockType, string>> = {
  'donation-cta': 'campaign', 'campaign-progress': 'campaign', 'campaign-summary': 'campaign', 'campaign-image': 'campaign', 'campaign-deadline': 'campaign', 'event-image': 'event',
  'sponsorship-cta': 'campaign', 'event-registration': 'event', 'event-details': 'event', 'raffle-promotion': 'raffle',
  'auction-promotion': 'auction', 'workshop-registration': 'class',
};
export interface EmailResourceOption { id: string; name: string; kind: string; imageUrl?: string; url?: string; status?: string; description?: string; raised?: number; goal?: number | null; currency?: string; }
export interface EmailColumn { width: number; blocks: EmailBlock[]; }
export interface EmailBlock {
  callToAction?: EmailCallToAction;
  resourceAction?: boolean;
  columns?: EmailColumn[];
  id: string;
  type: EmailBlockType;
  text: string;
  url: string;
  alt: string;
  color: string;
  background: string;
  align: 'left' | 'center' | 'right';
  padding: number;
  fontSize: number;
  resourceType?: string;
  resourceId?: string;
  showDate?: boolean;
  showLocation?: boolean;
  showGoal?: boolean;
  showRaised?: boolean;
  showPercentage?: boolean;
  destinationUrl?: string;
  width?: number;
  borderRadius?: number;
  font?: string;
  weight?: number;
  lineHeight?: number;
}
export interface EmailDocument {
  schemaVersion: 1;
  previewText: string;
  blocks: EmailBlock[];
}
export const EMAIL_ACTION_BLOCKS: readonly EmailBlockType[] = ['button', 'donation-cta', 'sponsorship-cta', 'event-registration', 'raffle-promotion', 'auction-promotion', 'workshop-registration'];
export const EMAIL_STANDARD_BLOCKS: readonly EmailBlockType[] = ['heading', 'text', 'image', 'button', 'divider', 'spacer', 'logo', 'header', 'footer', 'video', 'social-links'];
export const EMAIL_FUNDRAISING_BLOCKS: readonly EmailBlockType[] = ['donation-cta', 'campaign-progress', 'campaign-summary', 'campaign-image', 'campaign-deadline', 'event-image', 'event-registration', 'event-details', 'sponsorship-cta', 'raffle-promotion', 'auction-promotion', 'workshop-registration', 'donor-personalization', 'impact-stats', 'organization-mission', 'contact-information'];
export const EMAIL_BLOCK_TYPES: readonly EmailBlockType[] = [...EMAIL_STANDARD_BLOCKS, ...EMAIL_FUNDRAISING_BLOCKS, 'columns', 'custom-html'];
export const EMAIL_FONTS = ['Arial', 'Helvetica', 'Georgia', 'Verdana', 'Tahoma', 'Times New Roman'];
export function emailBlockLabel(type: EmailBlockType): string {
  return type.split('-').map(word => word === 'cta' ? 'CTA' : word[0].toUpperCase() + word.slice(1)).join(' ');
}
export function blankEmail(): EmailDocument {
  return { schemaVersion: 1, previewText: '', blocks: [] };
}
export function newEmailBlock(type: EmailBlockType): EmailBlock {
  return {
    ...(type === 'columns' ? { columns: [{ width: 50, blocks: [] }, { width: 50, blocks: [] }] } : {}),
    id: crypto.randomUUID(), type, text: type === 'heading' ? 'Your heading' : type === 'button' ? 'Learn more' : 'Your message',
    url: '', alt: '', color: type === 'button' ? '#542488' : '#222222', background: '#ffffff',
    align: 'left', padding: 16, fontSize: type === 'heading' ? 28 : 16,
    resourceType: EMAIL_RESOURCE_KINDS[type] || '', resourceId: '', destinationUrl: '', width: 568,
    borderRadius: 4, font: 'Arial', weight: 400, lineHeight: 1.5,
    ...(EMAIL_RESOURCE_KINDS[type] ? { text: type === 'donation-cta' ? 'Donate now' : type === 'sponsorship-cta' ? 'Become a sponsor' : 'Learn more', color: '#542488' } : {}),
  };
}
export function safeActionUrl(value: string): boolean {
  if (/[\u0000-\u001f\u007f\\]/.test(value)) return false;
  if (/^\[[A-Z][A-Z0-9_]*\]$/.test(value)) return true;
  try {
    const url = new URL(value.replace(/\[[A-Z][A-Z0-9_]*\]/g, 'token'));
    return ['http:', 'https:'].includes(url.protocol) && !!url.hostname && !url.username && !url.password;
  } catch { return false; }
}
export function safeEmailUrl(value: string): boolean {
  if (value.includes('{{') || value.includes('}}') || /[\u0000-\u001f\u007f\\]/.test(value) || !/^https:\/\//i.test(value)) return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && Boolean(url.hostname) && !url.username && !url.password;
  } catch { return false; }
}
export function validateEmail(document: EmailDocument, options: { allowUnboundResources?: boolean } = {}): string | null {
  if (!document || document.schemaVersion !== 1) return 'Unsupported email document version.';
  if (typeof document.previewText !== 'string' || document.previewText.length > 250 || !Array.isArray(document.blocks) || document.blocks.length > 100)
    return 'Email content exceeds supported limits.';
  for (const block of document.blocks) {
    if (!block) return 'Invalid block.';
    if (block.type === 'columns') {
      const columns = block.columns;
      if (!Array.isArray(columns) || columns.length < 1 || columns.length > 4 || columns.some(c => !c || !Number.isInteger(c.width) || c.width < 10 || c.width > 100 || !Array.isArray(c.blocks)) || columns.reduce((sum, c) => sum + c.width, 0) !== 100) return 'Column widths must total 100%.';
      if (columns.some(c => c.blocks.some(b => !b || b.type === 'columns' || (b.columns !== undefined && (!Array.isArray(b.columns) || b.columns.length > 0))))) return 'Nested layouts are not supported.';
    } else if (block.columns !== undefined && (!Array.isArray(block.columns) || block.columns.length > 0)) return 'Only layouts can contain columns.';
  }
  const blocks = allEmailBlocks(document);
  if (blocks.length > 100) return 'Emails support at most 100 blocks, including column content.';
  if (blocks.filter(block => block.callToAction).length > 3) return 'Emails support up to three calls to action.';
  const ids = new Set<string>();
  for (const block of blocks) {
    if (!block || !EMAIL_BLOCK_TYPES.includes(block.type) || !/^[a-zA-Z0-9_-]{1,64}$/.test(block.id) || ids.has(block.id)) return 'Invalid block type or duplicate block ID.';
    ids.add(block.id);
    if (typeof block.text !== 'string' || block.text.length > (block.type === 'custom-html' ? 50000 : 10000) || typeof block.alt !== 'string' || block.alt.length > 500 || typeof block.url !== 'string' || block.url.length > 2048)
      return 'Block content exceeds supported limits.';
    if (!/^#[\da-f]{6}$/i.test(block.color) || !/^#[\da-f]{6}$/i.test(block.background) || !['left', 'center', 'right'].includes(block.align) ||
      !Number.isInteger(block.padding) || block.padding < 0 || block.padding > 64 || !Number.isInteger(block.fontSize) || block.fontSize < 10 || block.fontSize > 48)
      return 'Invalid block styling.';
    if (block.callToAction) {
      const action = block.callToAction;
      if (!EMAIL_ACTION_BLOCKS.includes(block.type)) return 'Call To Action settings require a button block.';
      if (typeof action.trackable !== 'boolean' || ['name', 'description', 'action_label', 'action_url'].some(key => typeof action[key as keyof EmailCallToAction] !== 'string' || !String(action[key as keyof EmailCallToAction]).trim()))
        return 'Complete the name, tag line, button text and URL for each call to action.';
      if (action.trackable && (typeof action.action_id !== 'string' || !action.action_id.trim())) return 'Select an action type.';
      if (!safeActionUrl(action.action_url)) return 'Use a safe destination URL or a classic destination token.';
      if (action.action_url.length > 2048 || action.name.length > 500 || action.description.length > 4000 || action.action_label.length > 500 || typeof action.action_id !== 'string' || action.action_id.length > 128)
        return 'Call To Action content exceeds supported limits.';
    }
    if (!block.callToAction && block.url && !safeEmailUrl(block.url)) return 'Use an absolute HTTPS URL without credentials.';
    if (['image', 'logo', 'video'].includes(block.type) && (!block.url || !block.alt.trim())) return 'Images need a hosted HTTPS URL and alternative text.';
    if (['button', 'social-links'].includes(block.type) && !block.url && !block.callToAction) return 'Buttons need a destination URL.';
    if (block.destinationUrl && !safeEmailUrl(block.destinationUrl)) return 'Use a safe HTTPS image destination.';
    if (block.type === 'video' && !block.destinationUrl) return 'Video thumbnails need a destination URL.';
    const resourceKind = EMAIL_RESOURCE_KINDS[block.type];
    if (!options.allowUnboundResources && resourceKind && (!block.callToAction || block.resourceAction) && (block.resourceType !== resourceKind || !/^[a-zA-Z0-9_-]{1,128}$/.test(block.resourceId || ''))) return 'Select a resource for this fundraising block.';
    if ((block.font !== undefined && !EMAIL_FONTS.includes(block.font)) ||
      (block.weight !== undefined && ![400, 600, 700].includes(block.weight)) ||
      (block.lineHeight !== undefined && (!Number.isFinite(block.lineHeight) || block.lineHeight < 1 || block.lineHeight > 2.5)) ||
      (block.width !== undefined && (!Number.isInteger(block.width) || block.width < 32 || block.width > 600)) ||
      (block.borderRadius !== undefined && (!Number.isInteger(block.borderRadius) || block.borderRadius < 0 || block.borderRadius > 32))) return 'Invalid typography or image dimensions.';
    for (const key of ['showDate', 'showLocation', 'showGoal', 'showRaised', 'showPercentage'] as const)
      if (block[key] !== undefined && typeof block[key] !== 'boolean') return 'Invalid resource display option.';
  }
  return new TextEncoder().encode(JSON.stringify(document)).length > 64000 ? 'Email document exceeds 64,000 bytes.' : null;
}

export function allEmailBlocks(document: EmailDocument): EmailBlock[] {
  return document.blocks.flatMap(block => [block, ...(block.columns || []).flatMap(column => column.blocks)]);
}
export function emailBlockLocation(document: EmailDocument, id: string): { blocks: EmailBlock[]; index: number; container: string } | undefined {
  const index = document.blocks.findIndex(block => block.id === id);
  if (index >= 0) return { blocks: document.blocks, index, container: '' };
  for (const layout of document.blocks) {
    for (const [columnIndex, column] of (layout.columns || []).entries()) {
      const childIndex = column.blocks.findIndex(block => block.id === id);
      if (childIndex >= 0) return { blocks: column.blocks, index: childIndex, container: layout.id + ':' + columnIndex };
    }
  }
  return undefined;
}
export function emailContainer(document: EmailDocument, container = ''): EmailBlock[] | undefined {
  if (!container) return document.blocks;
  const [id, column] = container.split(':');
  return document.blocks.find(block => block.id === id)?.columns?.[Number(column)]?.blocks;
}

/** Bounded, immutable snapshots shared by every editor wrapper. No recipient data is stored here. */
export class EmailDocumentHistory {
  private past: EmailDocument[] = [];
  private future: EmailDocument[] = [];
  document: EmailDocument = blankEmail();
  get canUndo(): boolean { return this.past.length > 0; }
  get canRedo(): boolean { return this.future.length > 0; }
  reset(document: EmailDocument): void {
    this.document = structuredClone(document);
    this.past = [];
    this.future = [];
  }
  change(update: (draft: EmailDocument) => void, checkpoint = false): void {
    const next = structuredClone(this.document);
    update(next);
    if (!checkpoint && JSON.stringify(next) === JSON.stringify(this.document)) return;
    this.past.push(this.document);
    if (this.past.length > 50) this.past.shift();
    this.document = next;
    this.future = [];
  }
  undo(): void {
    const previous = this.past.pop();
    if (previous) { this.future.push(this.document); this.document = previous; }
  }
  redo(): void {
    const next = this.future.pop();
    if (next) { this.past.push(this.document); this.document = next; }
  }
  move(id: string, index: number, container = ''): void {
    this.change(draft => {
      const source = emailBlockLocation(draft, id);
      const target = emailContainer(draft, container);
      if (!source || !target || (container && source.blocks[source.index].type === 'columns')) return;
      const [block] = source.blocks.splice(source.index, 1);
      target.splice(Math.max(0, Math.min(index, target.length)), 0, block);
    });
  }
}

/** Saved history is an inert snapshot; never resolve resources or activate tracked links. */
export function emailActionHistoryPreview(html: string, section: unknown): string {
  const actions = section && typeof section === 'object' && 'actions' in section && Array.isArray(section.actions) ? section.actions : [];
  const escape = (value: unknown): string => String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
  return html.replace(/ href="\[EMAIL_ACTION_\d+\]"/g, '').replace(/\[EMAIL_ACTION_(\d+)\]/g, (_token, index: string) => {
    const action = actions[Number(index)];
    if (!action || typeof action !== 'object') return '<p>Call To Action is unavailable in this saved version.</p>';
    return '<div><strong>' + escape(action['name']) + '</strong><p>' + escape(action['description']) + '</p><span>' + escape(action['action_label']) + '</span></div>';
  });
}

/** Preserve existing branding and visual styles when replacing only the email's generated content. */
export function inheritEmailBranding(proposal: EmailDocument, current: EmailDocument): EmailDocument {
  const result = structuredClone(proposal);
  const existing = allEmailBlocks(current);
  for (const block of allEmailBlocks(result)) {
    const styled = existing.find(item => item.type === block.type && !item.callToAction);
    if (styled) {
      block.color = styled.color; block.background = styled.background; block.fontSize = styled.fontSize;
      block.font = styled.font; block.weight = styled.weight; block.lineHeight = styled.lineHeight;
      block.align = styled.align; block.padding = styled.padding; block.borderRadius = styled.borderRadius;
    }
  }
  result.blocks = [...structuredClone(current.blocks.filter(block => ['header', 'logo'].includes(block.type))),
    ...result.blocks, ...structuredClone(current.blocks.filter(block => block.type === 'footer'))];
  return result;
}
