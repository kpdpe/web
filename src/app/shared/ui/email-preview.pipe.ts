import { inject, Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/** Only use in an iframe with sandbox="" and referrerpolicy="no-referrer". */
@Pipe({ name: 'emailPreview', standalone: true })
export class EmailPreviewPipe implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);

  transform(html: string, importedSource = false): SafeHtml {
    const document = new DOMParser().parseFromString(html, 'text/html');
    document.querySelectorAll('script, base, meta[http-equiv], iframe, object, embed, form').forEach(element => element.remove());
    // Never load an outbound tracking pixel in an editor, gallery or email preview.
    document.querySelectorAll('img').forEach(image => {
      if (image.hasAttribute('data-ga-open-tracking') || /\/organization\/tracking\/email\/pixel(?:[?#]|$)/i.test(image.getAttribute('src') || '')) image.remove();
    });
    // Links in previews must not register clicks or activate transactional destinations.
    document.querySelectorAll('a, area').forEach(element => {
      element.removeAttribute('href');
      element.removeAttribute('target');
      element.removeAttribute('ping');
    });
    document.querySelectorAll('*').forEach(element => {
      for (const attribute of Array.from(element.attributes)) {
        if (attribute.name.toLowerCase().startsWith('on')) element.removeAttribute(attribute.name);
      }
    });
    if (importedSource) {
      // Unsaved source edits have not passed the server sanitizer yet. Do not load CSS resources,
      // including escaped/comment-obfuscated tracking URLs, in these sandboxed previews.
      const fetchesResource = (css: string): boolean => /url\s*\(|@import|\\|\/\*/i.test(css);
      document.querySelectorAll('link').forEach(element => element.remove());
      document.querySelectorAll('style').forEach(element => { if (fetchesResource(element.textContent || '')) element.remove(); });
      document.querySelectorAll('[style]').forEach(element => { if (fetchesResource(element.getAttribute('style') || '')) element.removeAttribute('style'); });
    }
    const policy = document.createElement('meta');
    policy.httpEquiv = 'Content-Security-Policy';
    policy.content = "default-src 'none'; script-src 'none'; style-src 'unsafe-inline' https:; img-src https: data:; font-src https: data:; connect-src 'none'; form-action 'none'; base-uri 'none'";
    if (importedSource) policy.content = policy.content.replace("style-src 'unsafe-inline' https:", "style-src 'unsafe-inline'").replace('font-src https: data:', "font-src 'none'");
    document.head.prepend(policy);
    // Preserve email CSS; the iframe's empty sandbox blocks scripts, forms and parent access.
    return this.sanitizer.bypassSecurityTrustHtml('<!doctype html>' + document.documentElement.outerHTML);
  }
}
