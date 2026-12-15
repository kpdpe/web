import { allEmailBlocks, blankEmail, EmailBlock, EmailDocument, newEmailBlock } from '../../shared/email-builder/email-document';
import { MarketingDesignContentItem } from './marketing-emails.service';

export function independentMarketingDesign(document: EmailDocument): EmailDocument {
  const copy = structuredClone(document);
  for (const block of allEmailBlocks(copy)) block.id = crypto.randomUUID();
  return copy;
}

export function marketingContentSection(item: MarketingDesignContentItem): EmailDocument {
  const document = blankEmail();
  const section = newEmailBlock('columns');
  section.text = '';
  section.resourceType = item.kind;
  section.resourceId = item.id;
  const children: EmailBlock[] = [
    { ...newEmailBlock('heading'), text: item.name },
    { ...newEmailBlock('text'), text: item.summary },
  ];
  if (item.image_url) children.push({ ...newEmailBlock('image'), url: item.image_url, alt: item.name });
  children.push({ ...newEmailBlock('button'), text: item.cta, url: item.url });
  section.columns = [{ width: 100, blocks: children }];
  document.blocks = [section];
  return document;
}
