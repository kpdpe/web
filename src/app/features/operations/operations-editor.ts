import { WritableSignal, DestroyRef } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable, finalize } from 'rxjs';
import { confirmAction } from '../../shared/ui/confirm-action';

export function saveOperationsRecord(options: {
  form: AbstractControl;
  loading: WritableSignal<boolean>;
  error: WritableSignal<string>;
  save: () => Observable<unknown>;
  complete: () => void;
  failure: string;
}): void {
  if (options.loading()) return;
  if (options.form.invalid) {
    options.form.markAllAsTouched();
    return;
  }
  options.loading.set(true);
  options
    .save()
    .pipe(finalize(() => options.loading.set(false)))
    .subscribe({ next: options.complete, error: () => options.error.set(options.failure) });
}

export function loadOperationsRecord<T>(options: {
  loading: WritableSignal<boolean>;
  error: WritableSignal<string>;
  load: () => Observable<T>;
  apply: (response: T) => void;
  failure: string;
}): void {
  options.loading.set(true);
  options
    .load()
    .pipe(finalize(() => options.loading.set(false)))
    .subscribe({ next: options.apply, error: () => options.error.set(options.failure) });
}

export async function deleteOperationsRecord(options: {
  id: string;
  loading: WritableSignal<boolean>;
  error: WritableSignal<string>;
  message: string;
  request: () => Observable<unknown>;
  complete: () => void;
  failure: string;
  destroyRef?: DestroyRef;
}): Promise<void> {
  if (!options.id || !(await confirmAction(options.message))) return;
  options.loading.set(true);
  const request = options.request();
  (options.destroyRef ? request.pipe(takeUntilDestroyed(options.destroyRef)) : request)
    .pipe(finalize(() => options.loading.set(false)))
    .subscribe({ next: options.complete, error: () => options.error.set(options.failure) });
}

/** Referral/Spotlight editors share list selection and form hydration as well as loading. */
export function loadSelectedOperationsRecord<T>(options: {
  loading: WritableSignal<boolean>;
  error: WritableSignal<string>;
  form: AbstractControl;
  load: () => Observable<readonly T[]>;
  id: string;
  recordId: (record: T) => unknown;
  failure: string;
}): void {
  loadOperationsRecord({
    ...options,
    apply: (records) => {
      const record = records.find((record) => options.recordId(record) === options.id);
      if (record) options.form.patchValue(record);
    },
  });
}
