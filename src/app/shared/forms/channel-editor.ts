import { sessionMatches } from '../../core/auth/auth-session.service';
import { WritableSignal } from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { Observable, finalize } from 'rxjs';
import { AuthSession, organizationIdFor } from '../../core/auth/auth-session.service';
import { errorMessage } from '../../core/api/api-error';
import { stringValue } from './value-conversion';

export function channelEditorValues(record: {
  name?: unknown;
  campaign_id?: unknown;
  description?: unknown;
  video_url?: unknown;
  image_url?: unknown;
  image_uri?: unknown;
  image?: unknown;
  open?: unknown;
  location_name?: unknown;
  location?: {
    street_1?: unknown;
    street_2?: unknown;
    state?: unknown;
    city?: unknown;
    postal_code?: unknown;
    country_code?: unknown;
  };
}) {
  const location = record.location ?? {};
  return {
    name: stringValue(record.name),
    campaign_id: stringValue(record.campaign_id),
    video_url: stringValue(record.video_url),
    description: stringValue(record.description),
    image_url: stringValue(record.image_url ?? record.image_uri ?? record.image),
    open: record.open === true,
    location_name: stringValue(record.location_name),
    street_1: stringValue(location.street_1),
    street_2: stringValue(location.street_2),
    state: stringValue(location.state),
    city: stringValue(location.city),
    postal_code: stringValue(location.postal_code),
    country_code: stringValue(location.country_code) || 'US',
  };
}

export function saveChannelRecord(options: {
  form: AbstractControl;
  saving: WritableSignal<boolean>;
  session: () => AuthSession | null;
  organization?: () => string;
  prepare: (session: AuthSession, organizationId: string) => Observable<unknown> | undefined;
  complete: (response: unknown) => void;
  success: () => string;
  failure: string;
  allowCapitalizedMessage?: boolean;
  status: (type: 'success' | 'info' | 'error', message: string) => void;
}): void {
  if (options.saving()) return;
  if (options.form.invalid) {
    options.form.markAllAsTouched();
    return;
  }
  const session = options.session();
  const organizationId = options.organization?.() ?? organizationIdFor(session);
  if (!session || !organizationId) {
    options.status('error', 'No organization context is available.');
    return;
  }
  const request = options.prepare(session, organizationId);
  if (!request) return;
  saveChannelRequest({
    saving: options.saving,
    request: () => request,
    current: () => sessionMatches(session, options.session()) && organizationId === (options.organization?.() ?? organizationIdFor(options.session())),
    next: (response) => {
      options.status('success', options.success());
      options.complete(response);
    },
    error: (error: unknown) =>
      options.status(
        'error',
        errorMessage(error, options.failure, options.allowCapitalizedMessage),
      ),
  });
}

/** Editors retain their domain validation/payload; async save lifecycle has one implementation. */
export function saveChannelRequest<T>(options: {
  saving: WritableSignal<boolean>;
  request: () => Observable<T>;
  next: (response: T) => void;
  error: (error: unknown) => void;
  current?: () => boolean;
}): void {
  if (options.saving()) return;
  options.saving.set(true);
  options
    .request()
    .pipe(finalize(() => options.saving.set(false)))
    .subscribe({
      next: (response) => {
        options.saving.set(false);
        if (!options.current || options.current()) options.next(response);
      },
      error: (error: unknown) => {
        options.saving.set(false);
        if (!options.current || options.current()) options.error(error);
      },
    });
}

/** Shared channel text/association fields; Class/Auction preserve their explicit empty-id policy. */
export function channelDetailsRequest(
  value: {
    name: string | null;
    description: string | null;
    video_url: string | null;
    campaign_id: string | null;
  },
  options: { trimText?: boolean; omitEmptyCampaign?: boolean } = {},
) {
  const text = (value: string | null) => (options.trimText ? (value?.trim() ?? '') : value);
  return {
    name: text(value.name),
    description: text(value.description),
    video_url: text(value.video_url),
    campaign_id:
      options.omitEmptyCampaign === false ? value.campaign_id : value.campaign_id || undefined,
  };
}

export function channelLocationRequest(
  value: {
    street_1: string | null;
    street_2: string | null;
    state: string | null;
    city: string | null;
    postal_code: string | null;
    country_code?: string | null;
  },
  options: { trimText?: boolean; emptyStreet2AsNull?: boolean } = {},
) {
  const text = (value: string | null) => (options.trimText ? (value?.trim() ?? '') : value);
  return {
    street_1: text(value.street_1),
    street_2: options.emptyStreet2AsNull ? text(value.street_2) || null : text(value.street_2),
    state: text(value.state),
    city: text(value.city),
    postal_code: text(value.postal_code),
    ...(value.country_code !== undefined ? { country_code: text(value.country_code) } : {}),
  };
}
