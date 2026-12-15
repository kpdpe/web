import { inject as injectVisibility } from '@angular/core';
import { OperationsAccessService as VisibilityService } from '../../core/auth/operations-access.service';
import { MarketingContentUploadComponent } from './marketing-content-upload.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { AccordionModule } from '@syncfusion/ej2-angular-navigations';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import {
  GridModule,
  PageService,
  SortService,
  ToolbarService,
  SearchService,
} from '@syncfusion/ej2-angular-grids';
import { firstValueFrom } from 'rxjs';
import { ResourceAttachmentComponent, AttachmentKind } from './resource-attachment.component';
import {
  publicAssetUrl,
  ResourceCenterService,
} from '../../core/resource-center/resource-center.service';
import { appEnvironment } from '../../core/config/app-environment';
import { ResourceCenterCategory } from '../../core/resource-center/resource-center.model';
import {
  blankResource,
  EditableResource,
  ResourcePublishingService,
} from '../../core/resource-center/resource-publishing.service';

@Component({
  selector: 'app-resource-editor-page',
  imports: [
    AccordionModule,
    MarketingContentUploadComponent,
    CheckBoxModule,
    ResourceAttachmentComponent,
    FormsModule,
    RouterLink,
    ButtonModule,
    DropDownListModule,
    TextBoxModule,
    GridModule,
  ],
  providers: [PageService, SortService, ToolbarService, SearchService],
  templateUrl: './resource-editor.page.html',
  styleUrl: './resource-editor.page.css',
})
export class ResourceEditorPage {
  readonly moduleVisibility = injectVisibility(VisibilityService);
  readonly showEmailUpload = signal(false);
  async emailDesignSaved(item: EditableResource): Promise<void> {
    this.showEmailUpload.set(false);
    this.draft = { ...blankResource(), ...item };
    this.dirty.set(false);
    this.notice.set('Email design saved. Select “Use in an email” to choose your recipients.');
    await this.load();
  }
  async openEmailUpload(): Promise<void> {
    if (this.dirty() && !(await confirmAction('Discard unsaved changes before uploading an email design?'))) return;
    this.showEmailUpload.set(true);
  }
  readonly localPreview = appEnvironment.localResourcePreview === true;
  private readonly publishing = inject(ResourcePublishingService);
  private readonly resources = inject(ResourceCenterService);
  readonly canPromote = this.publishing.canPromote;
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  dropdownHeight(optionCount: number): string {
    const viewportHeight = typeof window === 'undefined' ? 800 : window.innerHeight;
    // Show the complete catalog when it fits; preserve scrolling on small screens.
    return `${Math.min(optionCount * 40 + 16, Math.max(160, viewportHeight - 120))}px`;
  }

  readonly visibilityOptions = [
    { value: 'website', text: 'Public Resource Center' },
    { value: 'marketing_email', text: 'Email only' },
  ];

  readonly optionFields = { text: 'text', value: 'value' };
  readonly categoryFields = { text: 'name', value: 'id' };
  readonly formatOptions = [
    'marketing',
    'newsletter',
    'article',
    'guide',
    'fundraising_tip',
    'product_update',
    'webinar',
    'case_study',
    'partner_resource',
    'ai_fundraising',
    'faq',
  ].map((value) => ({
    value,
    text: value.replaceAll('_', ' ').replace(/^./, (c) => c.toUpperCase()),
  }));
  readonly articleOptions = [
    { value: 'article', text: 'Article' },
    { value: 'blog', text: 'Blog post' },
    { value: 'external', text: 'External Article' },
  ];
  readonly items = signal<EditableResource[]>([]);
  readonly categories = signal<ResourceCenterCategory[]>([]);
  readonly busy = signal(false);
  readonly allowed = signal(false);
  readonly dirty = signal(false);
  readonly error = signal('');
  readonly notice = signal('');
  readonly attachmentTypes: {
    kind: AttachmentKind;
    title: string;
    help: string;
    extensions: string;
    buttonLabel: string;
    maxBytes: number;
  }[] = [
    {
      kind: 'video',
      title: 'Video recording',
      help: 'MP4 · Up to 1 GiB. Failed upload chunks retry automatically.',
      extensions: '.mp4',
      buttonLabel: 'Upload video',
      maxBytes: 1024 ** 3,
    },
    {
      kind: 'html',
      title: 'HTML',
      help: 'HTML or HTM · Up to 20 MiB including embedded images.',
      extensions: '.html,.htm',
      buttonLabel: 'Upload HTML',
      maxBytes: 20 * 1024 * 1024,
    },
    {
      kind: 'pdf',
      title: 'PDF download',
      help: 'PDF · Up to 3 MiB. Available as a downloadable attachment.',
      extensions: '.pdf',
      buttonLabel: 'Upload PDF',
      maxBytes: 3 * 1024 * 1024,
    },
    {
      kind: 'cover',
      title: 'Cover image',
      help: 'PNG, JPG, GIF or WebP · Up to 3 MiB.',
      extensions: '.png,.jpg,.jpeg,.gif,.webp',
      buttonLabel: 'Upload image',
      maxBytes: 3 * 1024 * 1024,
    },
  ];
  readonly attachmentInfo = signal<Partial<Record<AttachmentKind, { name: string; size: number }>>>(
    {},
  );
  readonly uploadingKind = signal<AttachmentKind | null>(null);
  readonly uploadProgress = signal('');
  readonly uploadErrors = signal<Partial<Record<AttachmentKind, string>>>({});
  draft = blankResource();
  readonly videoPreviewError = signal('');
  private videoAbort?: AbortController;
  ngOnDestroy(): void {
    this.videoAbort?.abort();
  }
  cancelVideoUpload(): void {
    this.videoAbort?.abort();
  }
  safeVideoUrl(): string {
    return publicAssetUrl(this.draft.video_url);
  }
  setVideoUrl(value: string): void {
    this.draft.video_url = value.trim();
    this.draft.video_document_id = '';
    this.draft.video_filename = '';
    this.draft.video_size_bytes = 0;
    this.videoPreviewError.set('');
    this.changed();
  }

  constructor() {
    void this.load();
  }
  async load(): Promise<void> {
    await this.run(async () => {
      const [items, categories] = await Promise.all([
        this.publishing.list(),
        firstValueFrom(this.resources.getCategories()),
      ]);
      this.items.set(items);
      this.categories.set([...categories]);
      this.allowed.set(true);
    });
  }
  get selectedFormat(): string {
    return this.draft.type === 'external' ? 'article' : this.draft.type;
  }

  set selectedFormat(value: string) {
    this.draft.type = value;
    this.draft.article_type = value === 'article' ? 'article' : '';
    this.draft.external_url = '';
  }

  get selectedArticleType(): string {
    return this.draft.type === 'external' ? 'external' : this.draft.article_type || 'article';
  }

  set selectedArticleType(value: string) {
    this.draft.type = value === 'external' ? 'external' : 'article';
    this.draft.article_type = value === 'external' ? '' : value;
    if (value !== 'external') this.draft.external_url = '';
  }

  changed(): void {
    this.dirty.set(true);
    this.notice.set('');
  }
  setTags(value: string): void {
    this.draft.tags = value
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean);
    this.changed();
  }
  async newResource(): Promise<void> {
    if (this.dirty() && !(await confirmAction('Discard unsaved changes?'))) return;
    this.draft = blankResource();
    this.attachmentInfo.set({});
    this.uploadErrors.set({});
    this.dirty.set(false);
    this.error.set('');
    this.notice.set('');
  }
  async edit(id: string): Promise<void> {
    if (this.dirty() && !(await confirmAction('Discard unsaved changes?'))) return;
    await this.run(async () => {
      this.draft = { ...blankResource(), ...(await this.publishing.get(id)) };
      this.attachmentInfo.set({});
      this.uploadErrors.set({});
      this.dirty.set(false);
    });
  }
  async save(): Promise<void> {
    if (this.draft.video_url && !this.safeVideoUrl()) {
      this.error.set('Video URL must be an HTTPS URL without credentials.');
      return;
    }
    if (!this.draft.title.trim()) {
      this.error.set('Title is required.');
      return;
    }
    if (this.draft.title.length > 200 || this.draft.summary.length > 2000) {
      this.error.set('Title must be at most 200 characters and summary at most 2000 characters.');
      return;
    }
    await this.run(async () => {
      const id = await this.publishing.save(this.draft);
      this.draft = { ...blankResource(), ...(await this.publishing.get(id)) };
      this.dirty.set(false);
      this.items.set(await this.publishing.list());
      this.notice.set('Resource saved.');
    });
  }
  async publish(published: boolean): Promise<void> {
    await this.run(async () => {
      await this.publishing.setPublished(this.draft.content_id, published);
      this.draft = { ...blankResource(), ...(await this.publishing.get(this.draft.content_id)) };
      this.items.set(await this.publishing.list());
      this.notice.set(
        published
          ? this.draft.visibility === 'marketing_email'
              ? 'Published for Marketing Email. Your resource is available by direct link and excluded from website listings and search.'
              : 'Published. Your resource is available on the public website.'
          : 'Unpublished. The resource is now a draft.',
      );
    });
  }
  async promote(item: EditableResource): Promise<void> {
    if (this.busy() || !this.allowed() || !this.canPromote || item.status === 'archived') return;
    if (this.dirty() && this.draft.content_id === item.content_id) {
      this.error.set('Save your changes before promoting this resource.');
      return;
    }
    if (
      !(await confirmAction(
        `Promote “${item.title}” to Production? This copies the saved resource and its files into a production draft. It does not publish it.`,
      ))
    )
      return;
    await this.run(async () => {
      const result = await this.publishing.promote(item.content_id);
      this.notice.set(
        result.reused
          ? `This revision was already promoted. Production resource ${result.content_id} is ${result.status}; it was not changed.`
          : `Production draft created: ${result.content_id}. Review and publish it from the production Resource Center.`,
      );
    });
  }
  async archive(item: EditableResource = this.draft): Promise<void> {
    if (this.busy() || !this.allowed() || !item.content_id || item.status === 'archived') return;
    const discard =
      this.dirty() && this.draft.content_id === item.content_id
        ? ' Unsaved edits to this resource will be discarded.'
        : '';
    if (
      !(await confirmAction(
        `Archive “${item.title}”? This archives it and removes it from the public Resource Center. Existing file links remain available, and you can restore it later.${discard}`,
      ))
    )
      return;
    await this.run(async () => {
      await this.publishing.archive(item.content_id);
      if (this.draft.content_id === item.content_id) {
        this.draft = blankResource();
        this.attachmentInfo.set({});
        this.uploadErrors.set({});
        this.dirty.set(false);
      }
      this.items.update((items) =>
        items.map((row) =>
          row.content_id === item.content_id ? { ...row, status: 'archived' } : row,
        ),
      );
      this.items.set(await this.publishing.list());
      this.notice.set(
        'Resource archived and removed from the public Resource Center. Existing file links are unchanged.',
      );
    });
  }
  async delete(item: EditableResource): Promise<void> {
    if (this.busy() || !this.allowed() || !item.content_id) return;
    const discard =
      this.dirty() && this.draft.content_id === item.content_id
        ? ' Unsaved edits to this resource will be discarded.'
        : '';
    if (
      !(await confirmAction(
        `Permanently delete “${item.title}”? This cannot be undone. Uploaded files remain available.${discard}`,
      ))
    )
      return;
    await this.run(async () => {
      await this.publishing.delete(item.content_id);
      if (this.draft.content_id === item.content_id) {
        this.draft = blankResource();
        this.attachmentInfo.set({});
        this.uploadErrors.set({});
        this.dirty.set(false);
      }
      this.items.update((items) => items.filter((row) => row.content_id !== item.content_id));
      this.notice.set('Resource permanently deleted. Uploaded files remain available.');
    });
  }

  attachmentUrl(kind: AttachmentKind): string {
    if (kind === 'video') return this.draft.video_url;
    return kind === 'html'
      ? this.draft.html_url
      : kind === 'pdf'
        ? this.draft.pdf_url
        : this.draft.hero_image_url;
  }
  async upload(file: File, kind: AttachmentKind): Promise<void> {
    if (this.busy() || !this.allowed()) return;
    this.uploadingKind.set(kind);
    this.uploadProgress.set('Uploading file…');
    this.uploadErrors.update((errors) => ({ ...errors, [kind]: '' }));
    await this.run(async () => {
      if (kind === 'video') this.videoAbort = new AbortController();
      const asset =
        kind === 'video'
          ? await this.publishing.uploadVideo(
              file,
              (percent) =>
                this.uploadProgress.set(
                  percent === 100 ? 'Upload complete' : `Uploading video: ${percent}%`,
                ),
              this.videoAbort!.signal,
              this.draft.type,
            )
          : kind === 'html'
            ? await this.publishing.uploadNewsletter(
                file,
                (message) => this.uploadProgress.set(message),
                this.draft.type,
              )
            : await this.publishing.upload(file, this.draft.type);
      if (kind === 'video') {
        this.draft.video_document_id = asset.document_id;
        this.draft.video_url = asset.url;
        this.draft.video_filename = file.name;
        this.draft.video_size_bytes = asset.size_bytes;
        this.videoPreviewError.set('');
      } else if (kind === 'html') {
        this.draft.html_document_id = asset.document_id;
        this.draft.html_url = asset.url;
      } else if (kind === 'pdf') {
        this.draft.pdf_document_id = asset.document_id;
        this.draft.pdf_url = asset.url;
      } else {
        this.draft.hero_image_url = asset.url;
        this.draft.featured_image_url = asset.url;
      }
      this.attachmentInfo.update((info) => ({
        ...info,
        [kind]: { name: file.name, size: asset.size_bytes },
      }));
      this.changed();
      this.notice.set('File uploaded. Save the resource to keep this attachment.');
    });
    if (this.error()) this.uploadErrors.update((errors) => ({ ...errors, [kind]: this.error() }));
    this.uploadingKind.set(null);
    this.uploadProgress.set('');
    this.videoAbort = undefined;
  }
  removeFile(kind: AttachmentKind): void {
    if (this.busy() || !this.allowed()) return;
    if (kind === 'video') {
      this.setVideoUrl('');
    } else if (kind === 'html') {
      this.draft.html_document_id = '';
      this.draft.html_url = '';
    } else if (kind === 'pdf') {
      this.draft.pdf_document_id = '';
      this.draft.pdf_url = '';
    } else {
      this.draft.hero_image_url = '';
      this.draft.featured_image_url = '';
    }
    this.attachmentInfo.update((info) => {
      const next = { ...info };
      delete next[kind];
      return next;
    });
    this.uploadErrors.update((errors) => ({ ...errors, [kind]: '' }));
    this.changed();
    this.notice.set('Attachment removed. Save the resource to keep this change.');
  }
  publicLink(): string {
    return `${window.location.origin}/resources/read/${encodeURIComponent(this.draft.content_id)}/${encodeURIComponent(this.draft.slug)}`;
  }
  private async run(action: () => Promise<void>): Promise<void> {
    if (this.busy()) return;
    this.busy.set(true);
    this.error.set('');
    this.notice.set('');
    try {
      await action();
    } catch (error: unknown) {
      const failure = error as {
        error?: { Message?: string; message?: string };
        message?: string;
        status?: number;
      };
      this.error.set(
        failure.error?.Message ||
          failure.error?.message ||
          (failure.status === 401 ? 'Sign in again to continue.' : failure.message) ||
          'The resource could not be saved. Please try again.',
      );
      if (this.error().includes('publishing access')) this.allowed.set(false);
    } finally {
      this.busy.set(false);
    }
  }
}

