import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { RichTextThemeDirective } from './rich-text-theme.directive';
import { SaveNoticeService } from './save-notice.service';

describe('On-demand rich text theme', () => {
  afterEach(() => {
    document.getElementById('platform-rich-text-theme')?.remove();
    document.getElementById('theme-test-platform')?.remove();
    TestBed.resetTestingModule();
  });

  it('loads once, ahead of global platform overrides, only when an editor is created', () => {
    const platform = document.createElement('style');
    platform.id = 'theme-test-platform';
    document.head.appendChild(platform);
    TestBed.configureTestingModule({});
    expect(document.getElementById('platform-rich-text-theme')).toBeNull();
    TestBed.runInInjectionContext(() => new RichTextThemeDirective());
    TestBed.runInInjectionContext(() => new RichTextThemeDirective());
    const theme = document.getElementById('platform-rich-text-theme') as HTMLLinkElement;
    expect(document.querySelectorAll('#platform-rich-text-theme')).toHaveLength(1);
    expect(theme.href).toContain('/assets/vendor/syncfusion/richtexteditor/material.css');
    expect(theme.compareDocumentPosition(platform) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('reports a download failure and permits the next editor to retry', () => {
    const show = vi.fn();
    TestBed.configureTestingModule({ providers: [{ provide: SaveNoticeService, useValue: { show } }] });
    TestBed.runInInjectionContext(() => new RichTextThemeDirective());
    document.getElementById('platform-rich-text-theme')!.dispatchEvent(new Event('error'));
    expect(show).toHaveBeenCalledWith('error', expect.stringContaining('theme could not load'));
    expect(document.getElementById('platform-rich-text-theme')).toBeNull();
    TestBed.runInInjectionContext(() => new RichTextThemeDirective());
    expect(document.getElementById('platform-rich-text-theme')).not.toBeNull();
  });
});
