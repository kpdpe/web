import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { Component, Input, OnChanges, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { firstValueFrom } from 'rxjs';
import { CrmOutreachService } from './crm-outreach.service';
import { normalizeSocialPost } from './social-post.model';
import { validationErrorMessage } from '../../core/api/api-error';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-text-social-composer',
  imports: [CrmFieldErrorDirective, FormsModule, ButtonModule, CheckBoxModule, TextBoxModule, DropDownListModule],
  templateUrl: './text-social-composer.component.html',
  styleUrl: './text-social-composer.component.css',
})
export class TextSocialComposerComponent implements OnChanges {
  @Input({ required: true }) platform: 'linkedin' | 'x' = 'x';
  @Input({ required: true }) organizationId = '';
  @Input({ required: true }) connection: Record<string, unknown> = {};
  private readonly outreach = inject(CrmOutreachService);
  private revision = 0;
  readonly busy = signal(false);
  readonly message = signal('');
  readonly messageIsError = signal(false);
  readonly postId = signal('');
  readonly pages = signal<{ id: string; name: string }[]>([]);
  readonly pageFields = { text: 'name', value: 'id' };
  pageUrn = '';
  content = '';
  destinationUrl = '';
  consent = false;
  get title(): string {
    return this.platform === 'x' ? 'X' : 'LinkedIn';
  }
  readonly X_CHAR_LIMIT = 280;
  readonly LINKEDIN_CHAR_LIMIT = 3000;
  get charCount(): number {
    return this.content.length;
  }
  get linkedinContentLength(): number {
    return this.content.length;
  }
  get preview(): string {
    return (
      this.content.trim() + (this.destinationUrl.trim() ? '\n\n' + this.destinationUrl.trim() : '')
    );
  }

  ngOnChanges(): void {
    this.revision++;
    this.pages.set([]);
    this.pageUrn = '';
    this.consent = false;
    this.postId.set('');
    this.message.set('');
    this.busy.set(false);
  }

  async loadPages(): Promise<void> {
    this.messageIsError.set(false);
    if (this.busy()) return;
    const revision = this.revision;
    this.busy.set(true);
    this.pages.set([]);
    this.pageUrn = '';
    this.consent = false;
    try {
      const response = await firstValueFrom(this.outreach.getSocialConnection(this.organizationId, String(this.connection['social_connection_id'])));
      if (revision !== this.revision) return;
      const pages = (response['linkedin_pages'] || []) as Record<string, unknown>[];
      this.pages.set(pages.map((page) => ({
        id: String(page['ID'] || page['id'] || ''),
        name: String(page['Name'] || page['name'] || ''),
      })));
      this.message.set(pages.length ? 'Choose the nonprofit Page to publish to.' : 'No manageable Pages found. Check your Page role and Community Management approval.');
    } catch (error) {
      if (revision === this.revision) this.showError(error);
    } finally {
      if (revision === this.revision) this.busy.set(false);
    }
  }

  async publish(): Promise<void> {
    this.messageIsError.set(false);
    if (this.busy() || this.postId()) return;
    if (!String(this.connection['social_connection_id'] || '').trim()) {
      this.messageIsError.set(true);
      this.message.set('Select a connected account before publishing.');
      return;
    }
    if (this.platform === 'x' && this.content.trim().length > this.X_CHAR_LIMIT) {
      this.messageIsError.set(true);
      this.message.set(`X posts cannot exceed ${this.X_CHAR_LIMIT} characters. Your post is ${this.content.trim().length} characters long.`);
      return;
    }
    if (this.platform === 'linkedin' && this.content.trim().length > this.LINKEDIN_CHAR_LIMIT) {
      this.messageIsError.set(true);
      this.message.set(`LinkedIn posts cannot exceed ${this.LINKEDIN_CHAR_LIMIT} characters. Your post is ${this.content.trim().length} characters long.`);
      return;
    }
    if (!this.content.trim() || !this.consent || (this.platform === 'linkedin' && !this.pages().some((page) => page.id === this.pageUrn))) {
      this.messageIsError.set(true);
      this.message.set('Enter your post, select its destination, and confirm before publishing.');
      return;
    }
    if (this.destinationUrl.trim()) {
      try {
        const url = new URL(this.destinationUrl);
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password)
          throw new Error();
      } catch {
        this.message.set('Enter a valid HTTP or HTTPS link.');
        return;
      }
    }
    const revision = this.revision;
    const organizationId = this.organizationId;
    this.busy.set(true);
    try {
      const response = await firstValueFrom(this.outreach.createSocialPost(organizationId, {
        content: this.content.trim(),
        destination_url: this.destinationUrl.trim(),
        platforms: [this.platform],
        text_social: {
          platform: this.platform,
          connection_id: this.connection['social_connection_id'],
          linkedin_page_urn: this.pageUrn,
          consent: true,
        },
      }),
      );
      if (revision !== this.revision) return;
      const id = String(normalizeSocialPost(response)['social_post_id'] || '');
      if (!id) throw new Error('The API did not return a post identifier.');
      this.postId.set(id);
      const published = normalizeSocialPost(await firstValueFrom(this.outreach.publishSocialPost(organizationId, id)));
      if (revision !== this.revision) return;
      this.messageIsError.set(published['status'] !== 'published');
      this.message.set(published['status'] === 'published' ? `${this.title} confirmed your post was published.` : 'Publication was not confirmed. Check status before creating another post.');
    } catch (error) {
      if (revision === this.revision) this.showError(error);
    } finally {
      if (revision === this.revision) this.busy.set(false);
    }
  }

  async checkStatus(): Promise<void> {
    this.messageIsError.set(false);
    if (this.busy() || !this.postId()) return;
    const revision = this.revision;
    this.busy.set(true);
    try {
      const post = normalizeSocialPost(await firstValueFrom(this.outreach.getSocialPostStatus(this.organizationId, this.postId())));
      if (revision === this.revision) this.message.set(post['status'] === 'published' ? `${this.title} confirmed your post was published.` : `Post status: ${post['status']}. Check the platform before creating another post.`);
    } catch (error) {
      if (revision === this.revision) this.showError(error);
    } finally {
      if (revision === this.revision) this.busy.set(false);
    }
  }

  private showError(error: unknown): void {
    this.messageIsError.set(true);
    this.message.set(validationErrorMessage(
      error,
      `Unable to complete the ${this.title} request. Check the post status before trying again.`,
    ));
  }
}
