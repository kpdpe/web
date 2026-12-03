import { Observable } from 'rxjs';
import { errorMessage } from '../../core/api/api-error';

export function loadRecord<T>(options: {
  readonly request: () => Observable<T>;
  readonly apply: (response: T) => void;
  readonly status: (type: 'info' | 'error', message: string) => void;
  readonly loadingMessage?: string;
  readonly message?: () => string;
  readonly failure: string;
  readonly current?: () => boolean;
}): void {
  if (options.loadingMessage) options.status('info', options.loadingMessage);
  options.request().subscribe({
    next: (response) => {
      if (options.current && !options.current()) return;
      options.apply(response);
      if (options.message) options.status('info', options.message());
    },
    error: (error: unknown) => {
      if (!options.current || options.current())
        options.status('error', errorMessage(error, options.failure));
    },
  });
}

export function loadRecords<T>(options: {
  readonly request: () => Observable<unknown>;
  readonly rows: { set(value: readonly T[]): void };
  readonly map: (response: unknown) => readonly T[];
  readonly status: (type: 'info' | 'error', message: string) => void;
  readonly message?: () => string;
  readonly failure: string;
  readonly current?: () => boolean;
}): void {
  loadRecord({ ...options, apply: (response) => options.rows.set(options.map(response)) });
}
