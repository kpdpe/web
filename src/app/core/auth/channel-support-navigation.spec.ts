import { Injector, runInInjectionContext } from '@angular/core';
import { describe, expect, it } from 'vitest';
import { CAMPAIGN_EDITOR_CONTEXT } from './campaign-editor-context';
import { channelSupportNavigation } from './channel-support-navigation';

describe('Raffle and Auction support navigation', () => {
  const create = (type?: string) => runInInjectionContext(
    Injector.create({ providers: [{ provide: CAMPAIGN_EDITOR_CONTEXT, useValue: type ? {
      value: { organization: { organization_id: 'supported-org' }, record: { record_id: 'selected-record', record_type: type } },
    } : null }] }), () => channelSupportNavigation(),
  );
  it('preserves nonprofit routes when support is absent', () => {
    expect(create()(['/raffle', 'other-record', 'prizes'])).toEqual(['/raffle', 'other-record', 'prizes']);
  });
  for (const type of ['raffle', 'auction']) {
    it(`keeps ${type} parent editing in the verified organization`, () => {
      expect(create(type)([`/${type}/edit`, 'selected-record'])).toEqual([`/operations/${type}s`, 'supported-org', 'selected-record', 'edit']);
      expect(create(type)(`/${type}`)).toEqual([`/operations/${type}s`, 'supported-org', 'selected-record', 'edit']);
    });
    it(`keeps ${type} child and settings navigation scoped`, () => {
      const child = type === 'raffle' ? 'prizes' : 'auctionitem';
      expect(create(type)([`/${type}`, 'selected-record', child, 'edit', 'child-id'])).toEqual([`/operations/${type}s`, 'supported-org', 'selected-record', child, 'edit', 'child-id']);
      for (const section of ['packages', 'packageorders', 'downloads']) {
        expect(create(type)(`/${type}/${section}`)).toEqual([`/operations/${type}s`, 'supported-org', 'selected-record', section]);
      }
    });
  }
  it('preserves unrelated navigation', () => {
    expect(create('raffle')('/dashboard')).toEqual(['/dashboard']);
    expect(create('auction')('/event')).toEqual(['/event']);
  });
});

describe('Store/Class support navigation', () => {
  for (const [type, plural] of [['store', 'stores'], ['class', 'classes']]) {
    it(`keeps ${type} editors and child links within the selected support context`, () => {
      const navigate = runInInjectionContext(Injector.create({ providers: [{ provide: CAMPAIGN_EDITOR_CONTEXT, useValue: {
        value: { organization: { organization_id: 'owner' }, record: { record_id: 'parent', record_type: type } },
      } }] }), () => channelSupportNavigation());
      expect(navigate([`/${type}/edit`, 'parent'])).toEqual([`/operations/${plural}`, 'owner', 'parent', 'edit']);
      expect(navigate([`/${type}/orderedit`, 'order'])).toEqual([`/operations/${plural}`, 'owner', 'parent', 'orderedit', 'order']);
      expect(navigate([`/${type}/scheduled-pickups/details`, 'parent', 'session', 'pickup'])).toEqual([`/operations/${plural}`, 'owner', 'parent', 'scheduled-pickups', 'details', 'session', 'pickup']);
    });
  }
});
