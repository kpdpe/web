import { loadSelectedOperationsRecord } from '../../features/operations/operations-editor';
import { flattenSpotlights } from '../../features/operations/operations.service';
import { signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Subject, of, throwError } from 'rxjs';
import { AuthSession } from '../../core/auth/auth-session.service';
import { deleteRecord } from '../ui/delete-record';
import { loadRecord, loadRecords } from '../ui/load-records';
import { saveChannelRecord, channelEditorValues } from '../forms/channel-editor';
import { copyCodeSnippet } from './code-snippet-clipboard';
import {
  loadOperationsRecord,
  saveOperationsRecord,
} from '../../features/operations/operations-editor';

describe('shared record lifecycle', () => {
  it('delays deletion until confirmation and drops stale results', async () => {
    const response = new Subject<unknown>();
    const request = vi.fn(() => response);
    const status = vi.fn(),
      reload = vi.fn();
    let current = true;
    const options = {
      message: 'Delete?',
      request,
      status,
      reload,
      success: 'Deleted',
      failure: 'Failed',
      current: () => current,
    };
    await deleteRecord(options, async () => false);
    expect(request).not.toHaveBeenCalled();
    await deleteRecord(options, async () => true);
    current = false;
    response.next({});
    expect(status).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();
  });

  it('reloads after deletion and reports errors without reloading', async () => {
    const status = vi.fn(),
      reload = vi.fn();
    const options = {
      message: 'Delete?',
      request: () => of({}),
      status,
      reload,
      success: 'Deleted',
      failure: 'Failed',
    };
    await deleteRecord(options, async () => true);
    expect(status).toHaveBeenLastCalledWith('success', 'Deleted');
    expect(reload).toHaveBeenCalledTimes(1);
    await deleteRecord(
      { ...options, request: () => throwError(() => new Error('failure')) },
      async () => true,
    );
    expect(status).toHaveBeenLastCalledWith('error', expect.any(String));
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it('maps lists, clears loading messages and suppresses stale loads and errors', () => {
    const response = new Subject<unknown>();
    const rows = signal<readonly string[]>([]),
      status = vi.fn();
    let current = true;
    loadRecords({
      request: () => response,
      rows,
      map: () => ['mapped'],
      status,
      message: () => '',
      failure: 'Failed',
      current: () => current,
    });
    response.next({});
    expect(rows()).toEqual(['mapped']);
    expect(status).toHaveBeenLastCalledWith('info', '');
    current = false;
    status.mockClear();
    response.error(new Error('stale'));
    expect(status).not.toHaveBeenCalled();
    const apply = vi.fn();
    loadRecord({ request: () => of({}), apply, status, failure: 'Failed', current: () => false });
    expect(apply).not.toHaveBeenCalled();
  });

  it('retains channel image aliases, zero values and location defaults', () => {
    expect(
      channelEditorValues({
        name: 'Name',
        campaign_id: 12,
        image_uri: 'image.png',
        open: true,
        location: { city: 'Austin' },
      }),
    ).toMatchObject({
      name: 'Name',
      campaign_id: '12',
      image_url: 'image.png',
      open: true,
      city: 'Austin',
      street_1: '',
    });
  });

  it('guards invalid channel forms and busy saves, and ignores previous sessions', () => {
    const form = new FormBuilder().group({ name: ['', Validators.required] });
    const response = new Subject<unknown>();
    const prepare = vi.fn(() => response),
      complete = vi.fn(),
      status = vi.fn();
    const saving = signal(false);
    const account = signal<AuthSession | null>({
      accountId: 'org-1',
      organizationId: 'org-1',
      accountType: 'organization',
    } as AuthSession);
    const options = {
      form,
      saving,
      session: account,
      prepare,
      complete,
      status,
      success: () => 'Saved',
      failure: 'Failed',
    };
    saveChannelRecord(options);
    expect(form.controls.name.touched).toBe(true);
    expect(prepare).not.toHaveBeenCalled();
    form.controls.name.setValue('Name');
    saveChannelRecord(options);
    saveChannelRecord(options);
    expect(prepare).toHaveBeenCalledTimes(1);
    account.set(null);
    response.next({});
    response.complete();
    expect(complete).not.toHaveBeenCalled();
    expect(saving()).toBe(false);
  });
});

describe('shared clipboard lifecycle', () => {
  it('copies once, marks busy, then reports success and releases the flag', async () => {
    const copying = signal(false),
      status = vi.fn();
    let finish!: () => void;
    const write = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve;
        }),
    );
    const options = { code: '<button>Give</button>', copying, status, current: () => true };
    const first = copyCodeSnippet(options, write);
    await copyCodeSnippet(options, write);
    expect(write).toHaveBeenCalledTimes(1);
    expect(copying()).toBe(true);
    finish();
    await first;
    expect(copying()).toBe(false);
    expect(status).toHaveBeenCalledWith('success', 'Code snippet copied to clipboard.');
  });

  it('preserves optional empty-code feedback and handles clipboard errors', async () => {
    const copying = signal(false),
      status = vi.fn(),
      write = vi.fn(async () => {});
    const options = { code: ' ', copying, status, current: () => true };
    await copyCodeSnippet(options, write);
    expect(status).not.toHaveBeenCalled();
    await copyCodeSnippet({ ...options, emptyMessage: 'Load first' }, write);
    expect(status).toHaveBeenCalledWith('error', 'Load first');
    expect(write).not.toHaveBeenCalled();
    await copyCodeSnippet({ ...options, code: 'code' }, async () => {
      throw new Error('denied');
    });
    expect(status).toHaveBeenLastCalledWith('error', expect.stringContaining('read-only field'));
    expect(copying()).toBe(false);
  });

  it('suppresses feedback from a stale clipboard completion', async () => {
    const status = vi.fn(),
      copying = signal(false);
    await copyCodeSnippet({ code: 'code', status, copying, current: () => false }, async () => {});
    expect(status).not.toHaveBeenCalled();
    expect(copying()).toBe(false);
  });
});

describe('shared operations editor lifecycle', () => {
  it('retains form edits on failed saves, blocks repeats and finalizes busy state', () => {
    const form = new FormBuilder().group({ name: ['Keep', Validators.required] });
    const loading = signal(false),
      error = signal(''),
      complete = vi.fn();
    const response = new Subject<unknown>();
    const save = vi.fn(() => response);
    const options = { form, loading, error, complete, save, failure: 'Failed' };
    saveOperationsRecord(options);
    saveOperationsRecord(options);
    expect(save).toHaveBeenCalledTimes(1);
    response.error(new Error('failure'));
    expect(form.controls.name.value).toBe('Keep');
    expect(loading()).toBe(false);
    expect(error()).toBe('Failed');
    expect(complete).not.toHaveBeenCalled();
  });

  it('loads through the module hydrator and finalizes load errors', () => {
    const loading = signal(false),
      error = signal(''),
      apply = vi.fn();
    loadOperationsRecord({
      loading,
      error,
      apply,
      load: () => of({ id: 'record-1' }),
      failure: 'Failed',
    });
    expect(apply).toHaveBeenCalledWith({ id: 'record-1' });
    expect(loading()).toBe(false);
    loadOperationsRecord({
      loading,
      error,
      apply,
      load: () => throwError(() => new Error('failure')),
      failure: 'Failed',
    });
    expect(error()).toBe('Failed');
    expect(loading()).toBe(false);
  });
});

describe('shared operations record selection', () => {
  it('hydrates the selected spotlight across category envelopes', () => {
    const form = new FormBuilder().group({ campaign_id: [''], headline_message: [''] });
    const loading = signal(false),
      error = signal('');
    loadSelectedOperationsRecord({
      form,
      loading,
      error,
      id: 'selected',
      recordId: (record) => record.spotlight_item_id,
      load: () =>
        of(
          flattenSpotlights({
            headlines: [{ spotlight_item_id: 'other', headline_message: 'Other' }],
            causes: [{ spotlight_item_id: 'selected', campaign_id: 'campaign' }],
          }),
        ),
      failure: 'Failed',
    });
    expect(form.controls.campaign_id.value).toBe('campaign');
    expect(form.controls.headline_message.value).toBe('');
    expect(loading()).toBe(false);
  });
  it('retains edits when the record is absent or loading fails', () => {
    const form = new FormBuilder().group({ name: ['Keep'] });
    const loading = signal(false),
      error = signal('');
    const options = {
      form,
      loading,
      error,
      id: 'missing',
      recordId: (record: { id: string }) => record.id,
      failure: 'Failed',
    };
    loadSelectedOperationsRecord({ ...options, load: () => of([{ id: 'other' }]) });
    expect(form.controls.name.value).toBe('Keep');
    loadSelectedOperationsRecord({
      ...options,
      load: () => throwError(() => new Error('failure')),
    });
    expect(form.controls.name.value).toBe('Keep');
    expect(error()).toBe('Failed');
    expect(loading()).toBe(false);
  });
});
