import { DOCUMENT } from '@angular/common';
import { Directive, inject } from '@angular/core';
import { SaveNoticeService } from './save-notice.service';

/** Load the unchanged vendor theme only on screens that actually render an editor. */
@Directive({ selector: 'ejs-richtexteditor[appRichTextTheme]' })
export class RichTextThemeDirective {
  constructor() {
    const document = inject(DOCUMENT);
    const notices = inject(SaveNoticeService);
    if (document.getElementById('platform-rich-text-theme')) return;
    const stylesheet = document.createElement('link');
    stylesheet.id = 'platform-rich-text-theme';
    stylesheet.rel = 'stylesheet';
    stylesheet.href = new URL('assets/vendor/syncfusion/richtexteditor/material.css', document.baseURI).href;
    stylesheet.addEventListener('error', () => {
      stylesheet.remove(); // A subsequent editor visit can retry a transient download failure.
      notices.show('error', 'The editor theme could not load. Reload the page to retry.');
    }, { once: true });
    // Shared platform overrides must retain precedence over the vendor theme.
    const platformStyles = document.head.querySelector('link[rel="stylesheet"], style');
    document.head.insertBefore(stylesheet, platformStyles);
  }
}
