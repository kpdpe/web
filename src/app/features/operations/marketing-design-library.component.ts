import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { EmailTemplateLibraryComponent } from '../../shared/email-builder/email-template-library.component';
import { EmailDocument, validateEmail } from '../../shared/email-builder/email-document';
import { confirmAction } from '../../shared/ui/confirm-action';
import { MarketingEmailsService, MarketingLibraryItem, MarketingLibraryKind } from './marketing-emails.service';

@Component({
  selector: 'app-marketing-design-library',
  imports: [FormsModule, DialogModule, ButtonModule, TextBoxModule, DropDownListModule, EmailTemplateLibraryComponent],
  templateUrl: './marketing-design-library.component.html',
  styleUrl: './marketing-design-library.component.css',
})
export class MarketingDesignLibraryComponent implements OnInit {
  private readonly service = inject(MarketingEmailsService);
  private readonly changes = inject(ChangeDetectorRef);
  @Input() kind: MarketingLibraryKind = 'template';
  @Input() documentToSave?: EmailDocument;
  @Input() subject = '';
  @Output() selected = new EventEmitter<MarketingLibraryItem>();
  @Output() closed = new EventEmitter<void>();
  rows: Record<string, unknown>[] = [];
  cursor = '';
  busy = false;
  error = '';
  message = '';
  editing: MarketingLibraryItem | null = null;
  readonly visibilityOptions = [{ id: 'private', name: 'Only me' }, { id: 'platform', name: 'Platform marketing team' }];
  readonly preview = async (row: Record<string, unknown>): Promise<string> =>
    (await this.service.libraryPreview(this.kind, String(row['email_template_id']))).html;

  ngOnInit(): void {
    if (this.documentToSave) {
      this.editing = { id: '', revision: '', kind: this.kind, name: '', description: '', category: 'general', visibility: 'private', subject: this.subject, document: structuredClone(this.documentToSave) };
    } else void this.load();
  }
  async load(more = false): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    this.error = '';
    try {
      const result = await this.service.libraryList(this.kind, more ? this.cursor : '');
      this.rows = more ? [...this.rows, ...result.items] : result.items;
      this.cursor = result.next_cursor || '';
    } catch { this.error = 'Unable to load the library. Retry to continue.'; }
    finally { this.busy = false; this.changes.markForCheck(); }
  }
  async choose(row: Record<string, unknown>, edit = false): Promise<void> {
    if (this.busy || row['context'] !== 'PLATFORM_MARKETING' || edit && !row['can_manage']) return;
    this.busy = true;
    this.error = '';
    try {
      const { item } = await this.service.libraryDetail(this.kind, String(row['email_template_id']));
      const invalid = validateEmail(item.document);
      if (invalid) throw new Error(invalid);
      if (edit) this.editing = structuredClone(item);
      else this.selected.emit(item);
    } catch { this.error = 'Unable to open this item. It may have changed or become unavailable.'; }
    finally { this.busy = false; this.changes.markForCheck(); }
  }
  async save(): Promise<void> {
    const item = this.editing;
    if (!item || this.busy) return;
    if (!item.name.trim() || item.name.length > 150 || !item.category.trim() || item.category.length > 100 || item.description.length > 1000) {
      this.error = 'Enter a name (up to 150 characters), category (up to 100), and description (up to 1,000).';
      return;
    }
    this.busy = true;
    this.error = '';
    try {
      await this.service.librarySave(item);
      this.editing = null;
      this.message = 'Saved to the marketing library. Existing emails keep their own copies.';
    } catch { this.error = 'Unable to save. If this item changed, close and reload it before retrying.'; }
    finally { this.busy = false; this.changes.markForCheck(); }
    if (!this.editing) await this.load();
  }
  async remove(): Promise<void> {
    const item = this.editing;
    if (!item?.id || this.busy || !await confirmAction('Remove “' + item.name + '” from the library? Existing emails keep their copies.')) return;
    this.busy = true;
    this.error = '';
    try { await this.service.libraryDelete(item); this.editing = null; this.message = 'Removed from the library.'; }
    catch { this.error = 'Unable to remove this item. Close and reload it before retrying.'; }
    finally { this.busy = false; this.changes.markForCheck(); }
    if (!this.editing) await this.load();
  }
}
