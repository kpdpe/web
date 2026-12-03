import { Injector, runInInjectionContext } from '@angular/core';
import { describe, expect, it } from 'vitest';
import { CAMPAIGN_EDITOR_CONTEXT } from './campaign-editor-context';
import { eventSupportNavigation } from './event-support-navigation';

describe('Event support navigation', () => {
  const context = { value: { organization: { organization_id: 'supported-org' }, record: { record_id: 'selected-event', record_type: 'event' } } };
  const create = (support: unknown = null) => runInInjectionContext(
    Injector.create({ providers: [{ provide: CAMPAIGN_EDITOR_CONTEXT, useValue: support }] }),
    () => eventSupportNavigation(),
  );
  it('preserves nonprofit navigation without a support context', () => {
    expect(create()(['/event', 'existing-event', 'tickettypes'])).toEqual(['/event', 'existing-event', 'tickettypes']);
  });
  it('keeps ticket editors and return links inside the selected support organization', () => {
    expect(create(context)(['/event', 'selected-event', 'tickettypes', 'edit', 'ticket'])).toEqual(['/operations/events', 'supported-org', 'selected-event', 'tickettypes', 'edit', 'ticket']);
    expect(create(context)('/event')).toEqual(['/operations/events', 'supported-org', 'selected-event', 'edit']);
  });
  it('keeps organization settings, sponsorships and downloads in context', () => {
    for (const tab of ['attributes', 'pricecategory', 'promocodes', 'orders', 'sponsorshippackages', 'sponsorshiporders', 'downloads']) {
      expect(create(context)(`/event/${tab}`)).toEqual(['/operations/events', 'supported-org', 'selected-event', tab]);
    }
  });
  it('leaves unrelated navigation unchanged', () => {
    expect(create(context)('/dashboard')).toEqual(['/dashboard']);
  });
});
