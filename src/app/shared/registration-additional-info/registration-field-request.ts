import { objectFromApi } from '../../core/api/api-response';
/** The three channel APIs carry field changes inside their module update envelope. */
export function registrationFieldChange(
  action: 'create' | 'update' | 'delete',
  value: unknown,
): object {
  const field =
    action === 'create' ? 'datafield' : action === 'update' ? 'datafields' : 'datafield_id';
  return { action, [field]: value };
}

export function registrationFieldRequest(
  organizationId: string,
  moduleId: string,
  idField: 'event_id' | 'storefront_id',
  change: object,
): object {
  return { owner_account_id: organizationId, [idField]: moduleId, data_field_changes: change };
}

/** Registration fields are embedded in these channel detail records, unlike Event/Class field APIs. */
export function registrationFieldsFromResponse(response: unknown, ...keys: string[]): unknown {
  return objectFromApi<{ data_fields?: unknown }>(response, ...keys).data_fields ?? [];
}
