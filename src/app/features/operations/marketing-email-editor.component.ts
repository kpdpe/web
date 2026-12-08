import { EmailMediaItem, validEmailMedia } from '../../shared/email-builder/email-media.service';
import { RichTextThemeDirective } from '../../shared/ui/rich-text-theme.directive';
import {
  Component,
  EventEmitter,
  Input,
  HostListener,
  OnChanges,
  SimpleChanges,
  Output,
  ViewChild,
} from '@angular/core';
import {
  RichTextEditorComponent,
  RichTextEditorModule,
  ToolbarService,
  LinkService,
  ImageService,
  HtmlEditorService,
  TableService,
  ToolbarSettingsModel,
} from '@syncfusion/ej2-angular-richtexteditor';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { MarketingSelection } from './marketing-emails.service';
import { captureEmailDocument, displayEmailDocument } from './marketing-email-document';

@Component({
  selector: 'app-marketing-email-editor',
  imports: [RichTextThemeDirective, RichTextEditorModule, DropDownListModule],
  providers: [ToolbarService, LinkService, ImageService, HtmlEditorService, TableService],
  templateUrl: './marketing-email-editor.component.html',
  styleUrl: './marketing-email-editor.component.css',
})
export class MarketingEmailEditorComponent implements OnChanges {
  @Input() html = '';
  @Input() selection!: MarketingSelection;
  @Input() signature = '';
  @Input() destination = '';
  @Input() disabled = false;
  @Output() htmlChange = new EventEmitter<string>();
  @Output() validityChange = new EventEmitter<boolean>();
  @ViewChild('editor') editor?: RichTextEditorComponent;
  value = '';
  error = '';
  readonly tokens = ['[FIRST_NAME]', '[DONOR]', '[ORGANIZATION]', '[ORGANIZATION_LOGO_IMAGEURL]', '[REFERRAL_CODE]', '[REFERRAL_URL]'];
  readonly toolbar: ToolbarSettingsModel = {
    items: [
      'Formats', 'FontName', 'FontSize',
      '|',
      'Bold',
      'Italic',
      'Underline',
      'StrikeThrough',
      'FontColor',
      'BackgroundColor',
      '|',
      'Alignments',
      'OrderedList',
      'UnorderedList',
      '|',
      'CreateLink',
      'Image',
      'CreateTable',
      '|',
      'Undo',
      'Redo',
      'SourceCode',
    ],
  };
  ngOnChanges(changes: SimpleChanges): void {
    if (this.error && !changes['html']) return;
    const displayed = displayEmailDocument(
      this.html,
      this.selection,
      this.signature,
      this.destination,
    );
    // Avoid resetting the caret after our own change event.
    if (this.editor && !this.error) {
      try {
        if (
          captureEmailDocument(
            this.editor.getHtml(),
            this.selection.email_style === 'website_link',
          ) === this.html
        ) {
          const panel = this.editor.contentModule?.getEditPanel?.();
          const doc = new DOMParser().parseFromString(displayed, 'text/html');
          panel?.querySelectorAll('[data-marketing-block]').forEach((block) => {
            const fresh = Array.from(doc.querySelectorAll('[data-marketing-block]')).find(
              (node) =>
                node.getAttribute('data-marketing-block') ===
                  block.getAttribute('data-marketing-block') &&
                node.getAttribute('data-marketing-key') ===
                  block.getAttribute('data-marketing-key'),
            );
            if (fresh) block.innerHTML = fresh.innerHTML;
          });
          return;
        }
      } catch {
        /* A new draft replaces the old editor document. */
      }
    }
    this.value = displayed;
    this.error = '';
    this.validityChange.emit(true);
  }
  changed(value: string): void {
    try {
      const html = captureEmailDocument(value, this.selection.email_style === 'website_link');
      this.error = '';
      this.validityChange.emit(true);
      if (html !== this.html) this.htmlChange.emit(html);
    } catch (error) {
      this.error = (error as Error).message;
      this.validityChange.emit(false);
    }
  }
  flush(): boolean {
    const source = this.editor?.element.querySelector(
      'textarea.e-rte-srctextarea',
    ) as HTMLTextAreaElement | null;
    this.changed(source?.value ?? this.editor?.getHtml() ?? this.value);
    return !this.error;
  }
  @HostListener('beforeinput', ['$event'])
  protectBlocks(event: InputEvent): void {
    const selection = window.getSelection();
    if (!selection?.rangeCount || selection.isCollapsed) return;
    const range = selection.getRangeAt(0);
    const panel = this.editor?.contentModule?.getEditPanel?.();
    if (
      Array.from(panel?.querySelectorAll('[data-marketing-block]') || []).some((block) =>
        range.intersectsNode(block),
      )
    ) {
      event.preventDefault();
    }
  }
  insertMedia(item: EmailMediaItem): void {
    if (this.disabled || !validEmailMedia(item)) return;
    const image = document.createElement('img');
    image.src = item.url;
    image.alt = item.name;
    image.width = Math.min(item.width, 600);
    const panel = this.editor?.contentModule?.getEditPanel?.();
    if (!panel || !this.editor) return;
    // The modal takes focus away from the editor. Never reuse a stale caret inside
    // protected branding/signature content, whose body is stripped on save.
    const signature = panel.querySelector('[data-marketing-block="signature"]');
    const range = panel.ownerDocument.createRange();
    if (signature) range.setStartBefore(signature);
    else { range.selectNodeContents(panel); range.collapse(false); }
    range.collapse(true);
    this.editor.selectRange(range);
    this.editor.executeCommand('insertHTML', image.outerHTML);
    this.changed(this.editor?.getHtml() || this.value);
  }
  insertToken(token: string | null): void {
    if (token && this.tokens.includes(token) && !this.disabled) {
      this.editor?.executeCommand('insertText', token);
      this.changed(this.editor?.getHtml() || this.value);
    }
  }
}

