import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { Component, Input, OnDestroy, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { ButtonModule, CheckBoxModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { firstValueFrom } from 'rxjs';
import { CrmOutreachService } from './crm-outreach.service';
import { normalizeSocialPost, tikTokPublishingModes } from './social-post.model';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-tiktok-composer',
  imports: [CrmFieldErrorDirective, FormsModule, ButtonModule, CheckBoxModule, TextBoxModule, DropDownListModule],
  templateUrl: './tiktok-composer.component.html',
  styleUrl: './tiktok-composer.component.css',
})
export class TikTokComposerComponent implements OnDestroy {
  @Input({ required: true }) organizationId = '';
  @Input({ required: true }) connection: Record<string, unknown> = {};
  private readonly outreach = inject(CrmOutreachService);
  private timer?: ReturnType<typeof setTimeout>;
  private destroyed = false;
  readonly busy = signal(false);
  readonly message = signal('');
  readonly messageIsError = signal(false);
  readonly statusBackground = signal(false);
  readonly creator = signal<Record<string, unknown> | null>(null);
  readonly preview = signal('');
  readonly postId = signal('');
  readonly privacyFields = { text: 'label', value: 'value' };
  get modes(): { label: string; value: boolean }[] {
    return tikTokPublishingModes(this.connection);
  }

  get modeAvailable(): boolean {
    return this.modes.some(mode => mode.value === this.inbox);
  }

  get maximumDuration(): number {
    return this.inbox ? 600 : Number(this.creator()?.['max_video_post_duration_sec'] || 0);
  }
  privacyOptions: { label: string; value: string }[] = [];
  videoUrl = '';
  caption = '';
  privacy = '';
  duration = 0;
  inbox = false;
  comments = false;
  duet = false;
  stitch = false;
  commercial = false;
  yourBrand = false;
  brandedContent = false;
  aigc = false;
  consent = false;

  async prepare(): Promise<void> {
    this.statusBackground.set(false);
    this.messageIsError.set(false);
    this.busy.set(true);
    this.creator.set(null);
    this.preview.set('');
    this.privacy = '';
    this.comments = this.duet = this.stitch = this.consent = false;
    this.duration = 0;
    try {
      const url = new URL(this.videoUrl);
      if (
        url.protocol !== 'https:' ||
        url.username ||
        url.password ||
        url.hash ||
        !(url.hostname === 'gogiveanywhere.com' || url.hostname.endsWith('.gogiveanywhere.com'))
      ) {
        throw new Error(
          'Use an HTTPS video URL hosted on gogiveanywhere.com or one of its subdomains.',
        );
      }
      const response = await firstValueFrom(
        this.outreach.getSocialConnection(
          this.organizationId,
          String(this.connection['social_connection_id']),
        ),
      );
      const connection = response['social_connection'] as Record<string, unknown> | undefined;
      if (!connection) throw new Error('TikTok connection could not be loaded.');
      this.connection = connection;
      if (!this.modes.length) throw new Error('Reconnect TikTok and grant publishing or inbox upload permission.');
      if (!this.modeAvailable) this.inbox = this.modes[0].value;
      const creator = response['tiktok_creator_info'] as Record<string, unknown> | undefined;
      if (!this.inbox && !creator) throw new Error('TikTok creator settings could not be loaded.');
      this.creator.set(creator || null);
      const labels: Record<string, string> = {
        SELF_ONLY: 'Only me',
        PUBLIC_TO_EVERYONE: 'Everyone',
        MUTUAL_FOLLOW_FRIENDS: 'Friends',
        FOLLOWER_OF_CREATOR: 'Followers',
      };
      this.privacyOptions = ((creator?.['privacy_level_options'] as string[]) || []).map((value) => ({
        value,
        label: labels[value] || value,
      }));
      this.preview.set(url.href);
      this.message.set('Review the video and select your publishing settings.');
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }

  videoLoaded(event: Event): void {
    this.duration = (event.target as HTMLVideoElement).duration;
    if (
      !Number.isFinite(this.duration) ||
      this.duration <= 0 || this.duration > this.maximumDuration
    ) {
      this.messageIsError.set(true);
      this.message.set('This video exceeds the TikTok duration limit or its duration could not be read.');
      this.duration = 0;
    }
  }

  async publish(): Promise<void> {
    this.statusBackground.set(false);
    this.messageIsError.set(false);
    if (this.busy() || this.postId()) return;
    if (!this.modeAvailable) {
      this.messageIsError.set(true);
      this.message.set('Reconnect TikTok and grant permission for the selected publishing destination.');
      return;
    }
    if (!this.preview() || !Number.isFinite(this.duration) || this.duration <= 0 ||
        this.duration > this.maximumDuration || !this.consent || (!this.inbox && !this.privacy)) {
      this.message.set(
        'Preview a valid video, choose privacy, and confirm consent before sending.',
      );
      return;
    }
    if (!this.inbox && this.commercial && !this.yourBrand && !this.brandedContent) {
      this.messageIsError.set(true);
      this.message.set('Choose Your brand or Branded content for the commercial disclosure.');
      return;
    }
    if (!this.inbox && this.commercial && this.brandedContent && this.privacy === 'SELF_ONLY') {
      this.messageIsError.set(true);
      this.message.set('Branded content cannot use Only me privacy.');
      return;
    }
    this.busy.set(true);
    try {
      const created = await firstValueFrom(
        this.outreach.createSocialPost(this.organizationId, {
          content: this.caption,
          platforms: ['tiktok'],
          tiktok: {
            connection_id: this.connection['social_connection_id'],
            video_url: this.preview(),
            duration_seconds: this.duration,
            privacy_level: this.privacy,
            send_to_inbox: this.inbox,
            allow_comments: this.comments,
            allow_duet: this.duet,
            allow_stitch: this.stitch,
            your_brand: this.commercial && this.yourBrand,
            branded_content: this.commercial && this.brandedContent,
            is_aigc: this.aigc,
            consent: true,
          },
        }),
      );
      const id = String(normalizeSocialPost(created)['social_post_id'] || '');
      if (!id) throw new Error('The post identifier was not returned.');
      this.postId.set(id);
      await firstValueFrom(this.outreach.publishSocialPost(this.organizationId, id));
      this.message.set('TikTok is processing your video. It may take a few minutes.');
      await this.checkStatus(0);
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }

  async checkStatus(attempt = 0): Promise<void> {
    this.statusBackground.set(attempt > 0);
    this.messageIsError.set(false);
    clearTimeout(this.timer);
    if (this.destroyed || !this.postId()) return;
    try {
      const response = await firstValueFrom(
        this.outreach.getSocialPostStatus(this.organizationId, this.postId()),
      );
      const status = normalizeSocialPost(response)['status'];
      this.messageIsError.set(status === 'failed' || status === 'submission_unknown');
      if (status === 'published')
        this.message.set('TikTok confirmed that your video was published.');
      else if (status === 'sent_to_inbox')
        this.message.set(
          'Video sent to TikTok. Open your TikTok inbox notification to finish editing and publish it.',
        );
      else if (status === 'submission_unknown')
        this.message.set(
          'Submission could not be confirmed. Check your TikTok account before creating another post.',
        );
      else if (status === 'failed')
        this.message.set(
          'TikTok could not publish this video. Review its status before creating another post.',
        );
      else if (attempt < 20 && !this.destroyed)
        this.timer = setTimeout(() => void this.checkStatus(attempt + 1), 15000);
      else this.message.set('Processing is taking longer. Use Check status again later.');
    } catch (error) {
      this.showError(error);
    }
  }

  private showError(error: unknown): void {
    this.messageIsError.set(true);
    const detail = error as { error?: { message?: string }; message?: string };
    this.message.set(detail.error?.message || detail.message || 'The TikTok request failed.');
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    clearTimeout(this.timer);
  }
}
