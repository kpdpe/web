import { inject, Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/** Only use in an iframe with sandbox="" and referrerpolicy="no-referrer". */
@Pipe({ name: 'emailPreview', standalone: true })
export class EmailPreviewPipe implements PipeTransform {
  private readonly sanitizer = inject(DomSanitizer);

  transform(html: string): SafeHtml {
    const document = new DOMParser().parseFromString(html, 'text/html');
    document.querySelectorAll('script, base, meta[http-equiv], iframe, object, embed').forEach(element => element.remove());
    const policy = document.createElement('meta');
    policy.httpEquiv = 'Content-Security-Policy';
    policy.content = "default-src 'none'; script-src 'none'; style-src 'unsafe-inline' https:; img-src https: data:; font-src https: data:; connect-src 'none'; form-action 'none'; base-uri 'none'";
    document.head.prepend(policy);
    // Preserve email CSS; the iframe's empty sandbox blocks scripts, forms and parent access.
    return this.sanitizer.bypassSecurityTrustHtml('<!doctype html>' + document.documentElement.outerHTML);
  }
}
