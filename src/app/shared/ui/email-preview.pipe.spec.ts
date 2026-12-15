import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { SecurityContext } from '@angular/core';
import { EmailPreviewPipe } from './email-preview.pipe';

it('preserves email styling while placing a restrictive policy before uploaded markup', () => {
  TestBed.configureTestingModule({});
  const pipe = TestBed.runInInjectionContext(() => new EmailPreviewPipe());
  const safe = pipe.transform('<html><head><style>.brand { color: red; }</style><meta http-equiv="refresh" content="0;url=https://example.com"></head><body><script>alert(1)</script><base href="https://example.com"><p class="brand" style="font-size:20px">Hello</p></body></html>');
  const html = TestBed.inject(DomSanitizer).sanitize(SecurityContext.HTML, safe)!;
  expect(html).toContain('.brand { color: red; }');
  expect(html).toContain('font-size:20px');
  expect(html).toContain("script-src 'none'");
  expect(html).not.toContain('<script');
  expect(html).not.toContain('<base');
  expect(html).not.toContain('http-equiv="refresh"');
  expect(html.indexOf('Content-Security-Policy')).toBeLessThan(html.indexOf('<style>'));
});
