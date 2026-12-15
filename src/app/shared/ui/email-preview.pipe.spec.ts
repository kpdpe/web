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

it('makes preview links and forms inert without removing their visible copy', () => {
  TestBed.configureTestingModule({});
  const pipe = TestBed.runInInjectionContext(() => new EmailPreviewPipe());
  const safe = pipe.transform('<a href="https://example.org/pay" target="_blank" ping="https://example.org/track" onclick="alert(1)">Register</a><form action="https://example.org/send"><input name="recipient"></form><img src="https://example.org/logo.png" onerror="alert(1)">');
  const html = TestBed.inject(DomSanitizer).sanitize(SecurityContext.HTML, safe)!;
  expect(html).toContain('Register');
  expect(html).toContain('https://example.org/logo.png');
  expect(html).not.toContain('href=');
  expect(html).not.toContain('target=');
  expect(html).not.toContain('ping=');
  expect(html).not.toContain('onclick');
  expect(html).not.toContain('onerror');
  expect(html).not.toContain('<form');
});

it('removes tracking pixels from previews without removing content images', () => {
  TestBed.configureTestingModule({});
  const pipe = TestBed.runInInjectionContext(() => new EmailPreviewPipe());
  const safe = pipe.transform('<img data-ga-open-tracking="true" src="https://example.org/pixel"><img src="https://api.gogiveanywhere.com/dev/organization/tracking/email/pixel?email_tracking_id=abc"><img src="https://example.org/story.jpg" alt="Our story">');
  const html = TestBed.inject(DomSanitizer).sanitize(SecurityContext.HTML, safe)!;
  expect(html).not.toContain('data-ga-open-tracking');
  expect(html).not.toContain('/tracking/email/pixel');
  expect(html).toContain('story.jpg');
});
