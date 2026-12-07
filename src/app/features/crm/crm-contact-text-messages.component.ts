import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { smsTrackingResource } from './sms-campaign.model';
import { SmsInsightsComponent } from './sms-insights.component';
import { SmsTrackingCampaignComponent } from './sms-tracking-campaign.component';
import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { errorMessage } from '../../core/api/api-error';
import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { firstValueFrom } from 'rxjs';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DateTimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { GridModule, PageService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AuthSessionService, organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { CrmService, arrayFromApi, objectFromApi } from './crm.service';
import { CrmOutreachService } from './crm-outreach.service';
import {
  SmsRecord,
  normalizeSmsMessage,
  smsContactName,
  smsPhone,
  smsExclusion,
  smsHasConsent,
  smsOptedOut,
  smsSegmentInfo,
} from './sms-campaign.model';
import { organizationTimeZone, smsScheduledUtc, smsDisplayTime } from './sms-time';

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-crm-contact-text-messages',
  imports: [CrmFieldErrorDirective, SmsInsightsComponent, SmsTrackingCampaignComponent,
    FormsModule,
    RouterLink,
    ButtonModule,
    SwitchModule,
    DateTimePickerModule,
    GridModule,
    TextBoxModule,
    DialogModule,
    AccountWorkspaceHeaderComponent,
  ],
  providers: [PageService, SortService],
  templateUrl: './crm-contact-text-messages.component.html',
  styleUrl: './crm-contact-text-messages.component.css',
})
export class CrmContactTextMessagesComponent implements OnInit {
  readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  readonly crmPath = (path: string): string => this.support?.path(path) ?? path;

  private readonly sessions = inject(AuthSessionService);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly crm = inject(CrmService);
  private readonly outreach = inject(CrmOutreachService);
  private organizationId = '';
  private loadVersion = 0;
  readonly contactId = signal('');
  readonly contact = signal<SmsRecord>({});
  readonly messages = signal<SmsRecord[]>([]);
  readonly search = signal('');
  readonly rows = computed(() =>
    this.messages().filter((message) =>
      `${message['body']} ${message['status']} ${message['to_phone_number']}`
        .toLowerCase()
        .includes(this.search().trim().toLowerCase()),
    ),
  );
  readonly loading = signal(false);
  readonly busy = signal(false);
  readonly error = signal('');
  readonly notice = signal('');
  readonly timeZone = signal<string | null>(null);
  readonly composer = signal(false);
  readonly detail = signal<SmsRecord | null>(null);
  readonly detailLoading = signal(false);
  readonly name = computed(() => smsContactName(this.contact()));
  readonly phone = computed(() => smsPhone(this.contact()));
  readonly exclusion = computed(() => smsExclusion(this.contact()));
  readonly consentStatus = computed(() =>
    smsOptedOut(this.contact())
      ? 'Opted-Out (Excluded)'
      : smsHasConsent(this.contact())
        ? 'Opted-In (Eligible)'
        : 'Consent Required',
  );
  readonly hasConsent = computed(
    () => smsHasConsent(this.contact()) && !smsOptedOut(this.contact()),
  );
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100] };
  readonly dateSort = {
    columns: [{ field: 'messageDate', direction: 'Descending' as const }],
  };
  readonly compareGridDates = compareGridDates;
  readonly segmentInfo = smsSegmentInfo;
  readonly displayTime = smsDisplayTime;
  readonly sections = [
    { slug: 'contact-groups', label: 'Contact Groups', icon: 'bi-people' },
    { slug: 'contact-notes', label: 'Contact Notes', icon: 'bi-journal-text' },
    { slug: 'contact-pledges', label: 'Contact Pledges', icon: 'bi-heart' },
    {
      slug: 'contact-documents',
      label: 'Contact Documents',
      icon: 'bi-file-earmark',
    },
    {
      slug: 'text-messages',
      label: 'Text Messages',
      icon: 'bi-chat-dots-fill',
    },
  ];
  trackingCampaignId = '';
  private outreachCampaignId = '';
  readonly trackedPreview = signal('');
  changeTrackingCampaign(value: string): void {
    this.trackingCampaignId = value;
    this.outreachCampaignId = '';
    this.trackedPreview.set('');
  }
  body = '';
  schedule = false;
  scheduledAt: Date | null = null;

  ngOnInit(): void {
    this.organizationId = (this.support ? this.support.organizationId : organizationIdFor(this.sessions.session()));
    this.route.paramMap.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((params) => {
      this.contactId.set(params.get('contact_id') || '');
      this.composer.set(false);
      this.detail.set(null);
      void this.load();
    });
    if (this.organizationId) {
      this.outreach
        .getOrganizationProfile(this.organizationId)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (profile) => this.timeZone.set(organizationTimeZone(profile)),
          error: () => this.timeZone.set(null),
        });
    }
  }

  private assertContext(contactId = this.contactId()): void {
    if (
      !this.organizationId ||
      this.organizationId !== (this.support ? this.support.organizationId : organizationIdFor(this.sessions.session())) ||
      !contactId ||
      contactId !== this.contactId()
    ) {
      throw new Error('Organization or contact context changed. Reopen this page.');
    }
  }

  private showError(error: unknown): void {
    this.error.set(errorMessage(error, 'Unable to complete this operation. Please retry.'));
  }

  async load(): Promise<void> {
    const version = ++this.loadVersion;
    const contactId = this.contactId();
    this.loading.set(true);
    this.error.set('');
    this.contact.set({});
    this.messages.set([]);
    try {
      this.assertContext(contactId);
      const [contact, history] = await Promise.all([
        firstValueFrom(this.crm.getContact(this.organizationId, contactId)),
        firstValueFrom(this.outreach.getContactTextMessages(this.organizationId, contactId)),
      ]);
      if (version !== this.loadVersion) return;
      this.assertContext(contactId);
      this.contact.set({
        ...objectFromApi<SmsRecord>(contact, 'contact', 'data'),
        contact_id: contactId,
      });
      this.messages.set(
        arrayFromApi<SmsRecord>(history, 'text_messages', 'messages', 'data', 'items').map(
          normalizeSmsMessage,
        ),
      );
    } catch (error) {
      if (version === this.loadVersion) this.showError(error);
    } finally {
      if (version === this.loadVersion) this.loading.set(false);
    }
  }

  openComposer(): void {
    if (this.loading() || this.busy()) return;
    if (this.exclusion()) {
      this.error.set(this.exclusion());
      return;
    }
    this.body = '';
    this.schedule = false;
    this.scheduledAt = null;
    this.error.set('');
    this.composer.set(true);
  }

  async updateConsent(optIn: boolean): Promise<void> {
    if (this.busy() || this.loading() || !this.phone()) return;
    const contactId = this.contactId();
    this.busy.set(true);
    this.error.set('');
    try {
      if (
        !(await confirmAction(
          optIn
            ? `Confirm that ${this.name()} agreed to receive SMS. Record this consent?`
            : `Record SMS opt-out for ${this.name()}?`, { cssClass: 'platform-dialog-accent-header' },
        ))
      )
        return;
      this.assertContext(contactId);
      await firstValueFrom(
        this.outreach.updateTextConsent(this.organizationId, optIn, {
          contact_id: contactId,
          ContactID: contactId,
          phone_number: this.phone(),
          PhoneNumber: this.phone(),
          source: 'crm-contact-profile',
          Source: 'crm-contact-profile',
        }),
      );
      this.assertContext(contactId);
      this.contact.update((contact) => ({
        ...contact,
        text_optin: optIn,
        phone_optin: optIn,
        sms_opted_out: !optIn,
        is_suppressed: !optIn,
      }));
      this.notice.set(optIn ? 'SMS consent recorded.' : 'SMS opt-out recorded.');
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }

  async send(): Promise<void> {
    if (this.busy() || this.loading()) return;
    const contactId = this.contactId();
    this.error.set('');
    this.busy.set(true);
    try {
      this.assertContext(contactId);
      if (this.exclusion()) throw new Error(this.exclusion());
      const body = this.body.trim();
      if (!body || body.length > 1600) throw new Error('Enter a message of 1–1600 characters.');
      const scheduledAt = this.schedule ? smsScheduledUtc(this.scheduledAt, this.timeZone()) : null;
      let tracking: Record<string, unknown> = {};
      let previewBody = body;
      if (this.trackingCampaignId) {
        tracking = { ...smsTrackingResource(this.trackingCampaignId),
          ...(this.outreachCampaignId ? { text_message_campaign_id: this.outreachCampaignId } : {}) };
        const response = await firstValueFrom(this.outreach.previewTextMessage(this.organizationId, { body, ...tracking }));
        this.assertContext(contactId);
        const preview = objectFromApi<SmsRecord>(response);
        const metadata = preview['tracking'] as SmsRecord | undefined;
        if (preview['preview_only'] !== true || metadata?.['status'] !== 'tracked' || !preview['body_preview']) {
          throw new Error('Tracked preview is unavailable. Contact support before sending.');
        }
        this.outreachCampaignId = String(metadata['text_message_campaign_id']);
        tracking['text_message_campaign_id'] = this.outreachCampaignId;
        previewBody = String(preview['body_preview']);
        this.trackedPreview.set(previewBody);
      }
      const payload = {
        ...tracking,
        contact_id: contactId,
        ContactID: contactId,
        to_phone_number: this.phone(),
        ToPhoneNumber: this.phone(),
        body,
        Body: body,
      };
      if (
        !(await confirmAction(
          `${scheduledAt ? 'Schedule' : 'Send'} SMS to ${this.name()} (${this.phone()})?\n${scheduledAt ? this.displayTime(scheduledAt, this.timeZone()) : ''}\n\n${previewBody}`, { cssClass: 'platform-dialog-accent-header' },
        ))
      )
        return;
      this.assertContext(contactId);
      if (this.exclusion()) throw new Error(this.exclusion());
      if (scheduledAt && new Date(scheduledAt).getTime() <= Date.now())
        throw new Error('Delivery time has passed. Choose a future time.');
      await firstValueFrom(
        scheduledAt
          ? this.outreach.scheduleTextMessage(this.organizationId, {
              ...payload,
              scheduled_at_utc: scheduledAt,
              ScheduledAtUtc: scheduledAt,
            })
          : this.outreach.sendTextMessage(this.organizationId, payload),
      );
      this.assertContext(contactId);
      this.composer.set(false);
      this.changeTrackingCampaign('');
      this.notice.set(scheduledAt ? 'SMS scheduled successfully.' : 'SMS submitted for delivery.');
      await this.load();
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }

  async showDetails(message: SmsRecord): Promise<void> {
    if (!message['id']) return;
    const contactId = this.contactId();
    this.detail.set(message);
    this.detailLoading.set(true);
    try {
      this.assertContext(contactId);
      const response = await firstValueFrom(
        this.outreach.getTextMessage(this.organizationId, String(message['id'])),
      );
      this.assertContext(contactId);
      if (this.detail()?.['id'] === message['id'])
        this.detail.set(
          normalizeSmsMessage({
            ...message,
            ...objectFromApi<SmsRecord>(
              response,
              'send_text_message',
              'text_message',
              'message',
              'data',
            ),
          }),
        );
    } catch (error) {
      this.showError(error);
    } finally {
      this.detailLoading.set(false);
    }
  }

  async cancel(message: SmsRecord): Promise<void> {
    if (this.busy() || message['status'] !== 'scheduled' || !message['id']) return;
    const contactId = this.contactId();
    this.busy.set(true);
    this.error.set('');
    try {
      if (
        !(await confirmAction(
          'Cancel this scheduled SMS? This removes it from the delivery queue.', { cssClass: 'platform-dialog-accent-header' },
        ))
      )
        return;
      this.assertContext(contactId);
      await firstValueFrom(
        this.outreach.cancelTextMessage(this.organizationId, String(message['id'])),
      );
      this.assertContext(contactId);
      this.notice.set('Scheduled SMS cancelled.');
      await this.load();
    } catch (error) {
      this.showError(error);
    } finally {
      this.busy.set(false);
    }
  }
}
