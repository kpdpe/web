import { DestroyRef, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Observable, Subject, finalize, map, takeUntil } from 'rxjs';
import { assertApiSuccess } from '../../core/api/api-response';

export function performTeamAction(options: {
  request: Observable<unknown>;
  busy: WritableSignal<boolean>;
  error: WritableSignal<string>;
  message: WritableSignal<string>;
  cancel: Subject<void>;
  destroyRef: DestroyRef;
  validateResponse: boolean;
  success: (response: unknown) => void;
  failure: string;
}): void {
  options.busy.set(true);
  options.error.set('');
  options.message.set('');
  options.request
    .pipe(
      map((response) => (options.validateResponse ? assertApiSuccess(response) : response)),
      takeUntil(options.cancel),
      takeUntilDestroyed(options.destroyRef),
      finalize(() => options.busy.set(false)),
    )
    .subscribe({ next: options.success, error: () => options.error.set(options.failure) });
}
