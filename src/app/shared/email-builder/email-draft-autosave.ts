export interface EmailSaveState {
  revision: number;
  dirty: boolean;
  saving: boolean;
  savedAt: Date | null;
  error: string;
}

/** Serializes saves, coalesces edits, and never replaces newer local content with a response. */
export class EmailDraftAutosave<T> {
  private pending: T;
  private confirmed: string;
  private timer?: ReturnType<typeof setTimeout>;
  private running: Promise<void> | null = null;
  private disposed = false;
  private revision: number;
  private savedAt: Date | null = null;
  private error = '';

  constructor(
    initial: T,
    revision: number,
    private readonly persist: (value: T, expectedRevision: number) => Promise<void>,
    private readonly notify: (state: EmailSaveState) => void,
    private readonly validate: (value: T) => string | null,
    private readonly delayMs = 1500,
  ) {
    this.pending = structuredClone(initial);
    this.confirmed = JSON.stringify(initial);
    this.revision = revision;
    // The initial document came from persistence; expose its clean state immediately.
    this.publish();
  }

  get dirty(): boolean { return JSON.stringify(this.pending) !== this.confirmed; }

  change(value: T): void {
    if (this.disposed) return;
    this.pending = structuredClone(value);
    clearTimeout(this.timer);
    this.publish();
    // A failed/conflicted write requires an explicit retry or reload, not an endless autosave loop.
    if (!this.error && this.dirty)
      this.timer = setTimeout(() => { void this.flush().catch(() => {}); }, this.delayMs);
  }

  flush(): Promise<void> {
    clearTimeout(this.timer);
    if (this.disposed) return Promise.reject(new Error('This editor session has closed.'));
    if (this.running) return this.running;
    this.error = '';
    this.running = this.savePending().finally(() => {
      this.running = null;
      if (!this.disposed) this.publish();
    });
    this.publish();
    return this.running;
  }

  private async savePending(): Promise<void> {
    while (!this.disposed && this.dirty) {
      const value = structuredClone(this.pending);
      const serialized = JSON.stringify(value);
      const validation = this.validate(value);
      if (validation) {
        this.error = validation;
        throw new Error(validation);
      }
      try {
        await this.persist(value, this.revision);
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Unable to save this draft. Your local changes are retained.';
        throw error;
      }
      if (this.disposed) return;
      this.revision++;
      this.confirmed = serialized;
      this.savedAt = new Date();
      this.publish();
    }
  }

  private publish(): void {
    this.notify({ revision: this.revision, dirty: this.dirty, saving: this.running !== null, savedAt: this.savedAt, error: this.error });
  }

  dispose(): void {
    this.disposed = true;
    clearTimeout(this.timer);
  }
}
