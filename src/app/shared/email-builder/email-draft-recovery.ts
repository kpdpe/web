export interface RecoveredEmailDraft {
  schemaVersion: 1;
  revision: number;
  updatedAt: number;
  payload: Record<string, unknown>;
}

/** Tab-local recovery only; the API remains the source of truth and enforces ownership. */
export class EmailDraftRecovery {
  private readonly key: string;
  private readonly maximumBytes = 160000;
  constructor(
    private readonly storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>,
    actor: string,
    organization: string,
    template: string,
  ) {
    if (!actor || !organization || !template) throw new Error('An authenticated template context is required.');
    this.key = 'giveanywhere-email-draft:' + JSON.stringify([actor, organization, template]);
  }

  read(): RecoveredEmailDraft | null {
    const serialized = this.storage.getItem(this.key);
    if (!serialized) return null;
    if (new TextEncoder().encode(serialized).length > this.maximumBytes) throw new Error('Recovery copy exceeds the size limit.');
    const value = JSON.parse(serialized) as RecoveredEmailDraft;
    if (value.schemaVersion !== 1 || !Number.isSafeInteger(value.revision) || value.revision < 0 ||
        !Number.isFinite(value.updatedAt) || !value.payload || typeof value.payload !== 'object' ||
        Array.isArray(value.payload) || typeof value.payload['editor_json'] !== 'string')
      throw new Error('This recovery copy cannot be read by this version.');
    return value;
  }

  write(payload: Record<string, unknown>, revision: number): void {
    if (!Number.isSafeInteger(revision) || revision < 0) throw new Error('Invalid recovery revision.');
    // Retain template fields only, never audience selections, credentials or recipient context.
    const allowed = ['name', 'subject', 'description', 'editor_json', 'editor_category', 'editor_source',
      'hide_top_banner', 'email_type', 'template_type_id', 'tokens', 'action_section'];
    const content = Object.fromEntries(allowed.filter(key => key in payload).map(key => [key, payload[key]]));
    const value: RecoveredEmailDraft = { schemaVersion: 1, revision, updatedAt: Date.now(), payload: content };
    const serialized = JSON.stringify(value);
    if (new TextEncoder().encode(serialized).length > this.maximumBytes) throw new Error('Recovery copy exceeds the size limit.');
    this.storage.setItem(this.key, serialized);
  }

  clear(): void { this.storage.removeItem(this.key); }
}
