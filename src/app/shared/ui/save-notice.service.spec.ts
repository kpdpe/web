import { SaveNoticeService } from './save-notice.service';

describe('Save feedback lifetime', () => {
  let notice: SaveNoticeService;
  beforeEach(() => { vi.useFakeTimers(); notice = new SaveNoticeService(); });
  afterEach(() => { notice.ngOnDestroy(); vi.useRealTimers(); });

  it('repairs legacy apostrophes while preserving valid Unicode', () => {
    notice.begin('Jo\u00e2\u20ac\u2122s résumé');
    expect(notice.notice()?.message).toBe('Jo’s résumé');
    notice.show('error', 'Can\u00c3\u00a2\u00e2\u201a\u00ac\u00e2\u201e\u00a2t save Café’s order');
    expect(notice.notice()?.message).toBe('Can’t save Café’s order');
    notice.show('success', 'It\u00e2\u0080\u0099s saved');
    expect(notice.notice()?.message).toBe('It’s saved');
  });

  it('retains confirmation when the destination reports loading and then clears its local status', () => {
    notice.show('success', 'Event saved successfully.');
    notice.show('info', 'Loading events...');
    notice.show('info', '');
    expect(notice.notice()?.message).toBe('Event saved successfully.');
    vi.advanceTimersByTime(9999);
    expect(notice.notice()).not.toBeNull();
    vi.advanceTimersByTime(1);
    expect(notice.notice()).toBeNull();
  });

  it('replaces a previous success with failure and resets the dismissal timer', () => {
    notice.show('success', 'Saved');
    vi.advanceTimersByTime(5000);
    notice.show('error', 'Unable to save');
    vi.advanceTimersByTime(5000);
    expect(notice.notice()).toEqual({ type: 'error', message: 'Unable to save' });
    notice.dismiss();
    expect(notice.notice()).toBeNull();
  });
  it('keeps pending feedback until a result replaces it', () => {
    notice.show('success', 'Previous save');
    notice.begin('Saving event…');
    vi.advanceTimersByTime(15000);
    notice.show('info', 'Loading');
    expect(notice.notice()).toEqual({type:'info', message:'Saving event…'});
    notice.show('error', 'Save failed');
    expect(notice.notice()?.type).toBe('error');
    vi.advanceTimersByTime(10000);
    expect(notice.notice()).toBeNull();
  });
});
