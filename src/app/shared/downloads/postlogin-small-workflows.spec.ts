import { signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Subject, of } from 'rxjs';
import { AuthSession, sessionMatches } from '../../core/auth/auth-session.service';
import { errorMessage } from '../../core/api/api-error';
import {
  admitIndividualRecord,
  loadIndividualRows,
} from '../../features/individual/individual-page-support';
import { clearImageField } from '../image-field/read-image-file';
import { calendarDate } from '../forms/value-conversion';
import { saveChannelRequest } from '../forms/channel-editor';
import { registrationFieldsFromResponse } from '../registration-additional-info/registration-field-request';

const identity: AuthSession = {
  username: 'account',
  token: 'token',
  accessToken: '',
  refreshToken: '',
  accountId: 'account-1',
  organizationId: 'org-1',
  accountType: 'organization',
  statusOfAccount: 'active',
  expiresIn: 3600,
  timeIssue: '',
};

it('clears every part of an image field and stops the picker-opening click', () => {
  const field = new FormControl('saved.png', { nonNullable: true });
  const preview = signal('saved.png');
  const clearUpload = vi.fn(),
    markDeleted = vi.fn(),
    clear = vi.fn();
  const event = new Event('click');
  const stop = vi.spyOn(event, 'stopPropagation');
  clearImageField({ field, preview, clearUpload, markDeleted, picker: { clear } }, event);
  expect(field.value).toBe('');
  expect(preview()).toBe('');
  expect(clearUpload).toHaveBeenCalledOnce();
  expect(markDeleted).toHaveBeenCalledOnce();
  expect(clear).toHaveBeenCalledOnce();
  expect(stop).toHaveBeenCalledOnce();
});

it('also clears image state when no picker or event is attached', () => {
  const field = new FormControl('saved.png', { nonNullable: true });
  clearImageField({
    field,
    preview: signal('saved.png'),
    clearUpload: vi.fn(),
    markDeleted: vi.fn(),
  });
  expect(field.value).toBe('');
});

it.each(['accountId', 'organizationId', 'accountType', 'token'] as const)(
  'rejects onboarding identity changes to %s',
  (field) => {
    expect(sessionMatches(identity, { ...identity, [field]: 'different' })).toBe(false);
    expect(sessionMatches(identity, null)).toBe(false);
    expect(sessionMatches(identity, { ...identity, statusOfAccount: 'onboarding-complete' })).toBe(
      true,
    );
  },
);

it('shares admission update/refresh and only refreshes after the update succeeds', () => {
  const account = signal<AuthSession | null>(identity);
  const update = new Subject<unknown>();
  const reload = vi.fn(() => of({ status: 'used' })),
    apply = vi.fn();
  admitIndividualRecord({
    sessions: { session: account },
    update: () => update,
    reload,
    apply,
    current: () => true,
  });
  expect(reload).not.toHaveBeenCalled();
  update.next({});
  expect(reload).toHaveBeenCalledOnce();
  expect(apply).toHaveBeenCalledWith({ status: 'used' });
});

it('does not refresh an admission after its account or selected record changes', () => {
  const account = signal<AuthSession | null>(identity);
  const update = new Subject<unknown>();
  const reload = vi.fn(() => of({})),
    apply = vi.fn();
  admitIndividualRecord({
    sessions: { session: account },
    update: () => update,
    reload,
    apply,
    current: () => true,
  });
  account.set(null);
  update.next({});
  expect(reload).not.toHaveBeenCalled();
  account.set(identity);
  admitIndividualRecord({
    sessions: { session: account },
    update: () => of({}),
    reload,
    apply,
    current: () => false,
  });
  expect(reload).not.toHaveBeenCalled();
  expect(apply).not.toHaveBeenCalled();
});

it('finalizes individual list loading and rejects a result from a previous account', () => {
  const account = signal<AuthSession | null>(identity),
    busy = signal(false),
    error = signal('old');
  const response = new Subject<readonly string[]>(),
    rows = signal<readonly string[]>([]);
  loadIndividualRows({
    sessions: { session: account },
    busy,
    error,
    rows,
    request: () => response,
    failure: 'Failed',
  });
  expect(busy()).toBe(true);
  expect(error()).toBe('');
  account.set(null);
  response.next(['stale']);
  response.complete();
  expect(rows()).toEqual([]);
  expect(busy()).toBe(false);
});

it('keeps calendar days local and preserves the intentional timestamp-prefix policy', () => {
  const date = calendarDate('2026-10-02');
  expect([date.getFullYear(), date.getMonth(), date.getDate(), date.getHours()]).toEqual([
    2026, 9, 2, 0,
  ]);
  expect(calendarDate('2026-10-02T23:45:00Z', true)).toEqual(new Date(2026, 9, 2));
  expect(calendarDate('2026-10-02T23:45:00Z')).toEqual(new Date('2026-10-02T23:45:00Z'));
});

it('preserves registration-field envelope aliases and empty defaults', () => {
  const fields = [{ datafield_id: 'field-1', label: 'Question' }];
  expect(
    registrationFieldsFromResponse(
      { event: { data_fields: fields } },
      'raffle',
      'event',
      'storefront',
    ),
  ).toEqual(fields);
  expect(registrationFieldsFromResponse({ storefront: {} }, 'storefront', 'event')).toEqual([]);
});

it('uses capitalized SMS API errors only when the caller opts in', () => {
  const response = { error: { Message: 'Capitalized' }, message: 'Outer' };
  expect(errorMessage(response, 'Fallback')).toBe('Outer');
  expect(errorMessage(response, 'Fallback', true)).toBe('Capitalized');
  expect(errorMessage({ error: { message: 'Lower', Message: 'Upper' } }, 'Fallback', true)).toBe(
    'Lower',
  );
});

it('shares channel request busy/error handling and leaves domain completion to the caller', () => {
  const saving = signal(false),
    response = new Subject<unknown>();
  const request = vi.fn(() => response),
    next = vi.fn(),
    error = vi.fn();
  saveChannelRequest({ saving, request, next, error });
  saveChannelRequest({ saving, request, next, error });
  expect(request).toHaveBeenCalledOnce();
  response.error(new Error('Failed'));
  expect(saving()).toBe(false);
  expect(error).toHaveBeenCalledOnce();
  expect(next).not.toHaveBeenCalled();
  saveChannelRequest({ saving, request: () => of({ id: 'new' }), next, error });
  expect(next).toHaveBeenCalledWith({ id: 'new' });
});
