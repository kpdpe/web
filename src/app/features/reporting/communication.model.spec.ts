import { describe, it, expect } from 'vitest';
import {
  emailBatch,
  smsBatch,
  socialBatch,
  money,
  total,
  csv,
  samples,
} from './communication.model';

describe('Communication reporting', () => {
  it('preserves distinct executions under one schedule', () => {
    const rows = ['a', 'b'].map((id) => emailBatch({ type: 'schedule', source: 'SCH', id }));
    expect(rows.map((b) => b.schedule)).toEqual(['SCH', 'SCH']);
    expect(new Set(rows.map((b) => b.key)).size).toBe(2);
    expect(total(rows.map((b) => b.opens))).toBeNull();
    expect(total([null, 0])).toBe(0);
  });
  it('preserves SMS batch scope and separate currencies', () => {
    const b = smsBatch(
      {
        id: 'one',
        first_message: 'a',
        messages: 2,
        delivered: 1,
        issues: 1,
        amounts: { USD: 15, EUR: 2 },
      },
      'start',
      'end',
      'cutoff',
    );
    expect(b.smsQuery).toMatchObject({
      batch_id: 'one',
      from_utc: 'start',
      to_utc: 'end',
      outcome_before_utc: 'cutoff',
    });
    expect(b.status).toBe('Issues');
    expect(money([b])).toBe('EUR 2.00 · USD 15.00');
    expect(b.clicks).toBeNull();
  });
  it('counts a multi-platform post once and does not invent a publication', () => {
    const post = socialBatch({
      SocialPostID: '1',
      Platforms: ['instagram', 'facebook'],
      Status: 'partially_published',
    });
    expect(post.messages).toBe(1);
    expect(post.delivered).toBeNull();
    expect(post.activity.length).toBe(2);
  });
  it('quotes untrusted CSV cells', () => {
    expect(csv([{ a: ' =1+1', b: '"hey"' }])).toContain(`"' =1+1","""hey"""`);
  });
  it('reconciles the sample batch and activity counts', () => {
    for (const row of samples(Date.now())) expect(row.activity.length).toBe(row.messages);
  });
});
