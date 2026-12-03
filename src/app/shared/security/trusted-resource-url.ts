import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { appEnvironment } from '../../core/config/app-environment';

const safeFallbackUrl = 'about:blank';
const trustedHostSuffixes = ['.gogiveanywhere.com', '.youtube.com', '.youtube-nocookie.com', '.vimeo.com'];
const trustedHosts = new Set([
  'gogiveanywhere.com',
  'youtube.com',
  'youtu.be',
  'youtube-nocookie.com',
  'vimeo.com',
  'player.vimeo.com',
  'localhost',
  '127.0.0.1',
]);

export function trustedResourceUrl(value: string | undefined | null, sanitizer: DomSanitizer): SafeResourceUrl {
  return sanitizer.bypassSecurityTrustResourceUrl(normalizeTrustedResourceUrl(value));
}

export function normalizeTrustedResourceUrl(value: string | undefined | null): string {
  const raw = (value ?? '').trim();

  if (!raw) {
    return safeFallbackUrl;
  }

  let url: URL;

  try {
    url = new URL(raw);
  } catch {
    return safeFallbackUrl;
  }

  if (!isTrustedProtocol(url) || !isTrustedHost(url.hostname)) {
    return safeFallbackUrl;
  }

  return normalizeVideoUrl(url) ?? url.toString();
}

function isTrustedProtocol(url: URL): boolean {
  return url.protocol === 'https:' || ((url.hostname === 'localhost' || url.hostname === '127.0.0.1') && url.protocol === 'http:');
}

function isTrustedHost(hostname: string): boolean {
  const host = hostname.toLowerCase();

  if (trustedHosts.has(host) || trustedHostSuffixes.some((suffix) => host.endsWith(suffix))) {
    return true;
  }

  return host === environmentHost(appEnvironment.siteUrl) || host === environmentHost(appEnvironment.campaignSiteUrl);
}

function normalizeVideoUrl(url: URL): string | null {
  const host = url.hostname.toLowerCase();

  if (host === 'youtu.be') {
    const videoId = safePathSegment(url.pathname);
    return videoId ? `https://www.youtube.com/embed/${videoId}` : safeFallbackUrl;
  }

  if (host === 'youtube.com' || host.endsWith('.youtube.com') || host === 'youtube-nocookie.com' || host.endsWith('.youtube-nocookie.com')) {
    const videoId = url.searchParams.get('v');
    if (videoId) return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}`;
    if (url.pathname.startsWith('/embed/')) return url.toString();
    return safeFallbackUrl;
  }

  if (host === 'vimeo.com') {
    const videoId = safePathSegment(url.pathname);
    return videoId ? `https://player.vimeo.com/video/${videoId}` : safeFallbackUrl;
  }

  return null;
}

function safePathSegment(pathname: string): string {
  const segment = pathname.split('/').filter(Boolean)[0] ?? '';
  return /^[A-Za-z0-9_-]+$/.test(segment) ? segment : '';
}

function environmentHost(value: string): string {
  try {
    return new URL(value).hostname.toLowerCase();
  } catch {
    return '';
  }
}
