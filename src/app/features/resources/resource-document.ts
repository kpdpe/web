/** Keep document links outside the script-disabled iframe, preserving relative assets. */
export function prepareResourceDocument(html: string, sourceUrl: string): string {
  const document = new DOMParser().parseFromString(html, 'text/html');
  let baseUrl = sourceUrl;
  const authoredBase = document.querySelector('base[href]')?.getAttribute('href');
  if (authoredBase) {
    try {
      const resolved = new URL(authoredBase, sourceUrl);
      if (['https:', 'http:'].includes(resolved.protocol)) baseUrl = resolved.href;
    } catch { /* Use the document URL for malformed bases. */ }
  }
  document.querySelectorAll('base').forEach(element => element.remove());
  const base = document.createElement('base');
  base.href = baseUrl;
  base.target = '_blank';
  document.head.prepend(base);
  document.querySelectorAll('a[href], area[href]').forEach(link => {
    link.setAttribute('target', '_blank');
    const rel = new Set((link.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
    rel.add('noopener');
    rel.add('noreferrer');
    link.setAttribute('rel', [...rel].join(' '));
  });
  return '<!doctype html>\n' + document.documentElement.outerHTML;
}
