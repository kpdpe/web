import { afterEach, describe, expect, it, vi } from 'vitest';
import { of, throwError } from 'rxjs';
import { completeChannelRemoval } from './channel-removal-request';

describe('Resumable channel removal', () => {
  const target = { record_id: 'record', organization_id: 'owner', record_type: 'store' };
  afterEach(() => vi.useRealTimers());
  it('waits for an explicit complete response and keeps one request at a time', async () => {
    vi.useFakeTimers();
    const request = vi.fn().mockReturnValueOnce(of({ pending: true, ...target }))
      .mockReturnValueOnce(of({ pending: true, ...target })).mockReturnValueOnce(of({ allowed: true }));
    const next = vi.fn();
    completeChannelRemoval(request, target).subscribe(next);
    expect(next).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(2000);
    expect(request).toHaveBeenCalledTimes(3);
    expect(next).toHaveBeenCalledExactlyOnceWith({ allowed: true });
  });
  it('stops polling when the dialog is closed', async () => {
    vi.useFakeTimers();
    const request = vi.fn(() => of({ pending: true, ...target }));
    const subscription = completeChannelRemoval(request, target).subscribe();
    subscription.unsubscribe();
    await vi.advanceTimersByTimeAsync(5000);
    expect(request).toHaveBeenCalledTimes(1);
  });
  it('does not retry an error or a foreign pending response', async () => {
    vi.useFakeTimers();
    for (const response of [throwError(() => new Error('uncertain result')), of({ pending: true, ...target, record_id: 'foreign' })]) {
      const request = vi.fn(() => response);
      const error = vi.fn();
      completeChannelRemoval(request, target).subscribe({ error });
      await vi.advanceTimersByTimeAsync(5000);
      expect(error).toHaveBeenCalledTimes(1);
      expect(request).toHaveBeenCalledTimes(1);
    }
  });
});
