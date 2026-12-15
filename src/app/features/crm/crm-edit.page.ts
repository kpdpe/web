import { appEnvironment } from '../../core/config/app-environment';
import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { MarketingNavigationComponent } from '../marketing/marketing-navigation.component';
import { CrmFeedbackComponent } from './crm-feedback.component';
import { DecimalPipe } from '@angular/common';
import { CrmOutreachService } from './crm-outreach.service';
import { BulkContactPickerComponent } from '../../shared/contacts/bulk-contact-picker.component';
import { stringValue } from '../../shared/forms/value-conversion';
import { topLevelErrorMessage as errorMessage } from '../../core/api/api-error';
import { CrmGuideComponent } from './crm-guide.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { firstValueFrom, Subscription, finalize, from, switchMap } from 'rxjs';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';

import { Component, DestroyRef, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { confirmAction } from '../../shared/ui/confirm-action';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule, TimePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { SelectEventArgs, TabModule } from '@syncfusion/ej2-angular-navigations';
import {
  ActionBeginEventArgs,
  HtmlEditorService,
  ImageService,
  LinkService,
  RichTextEditorComponent,
  RichTextEditorModule,
  ToolbarService,
  ToolbarSettingsModel,
} from '@syncfusion/ej2-angular-richtexteditor';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { CampaignService } from '../campaign/campaign.service';
import { ClassService } from '../class/class.service';
import { EventService } from '../event/event.service';
import { RaffleService } from '../raffle/raffle.service';
import { StoreService } from '../store/store.service';
import { AuctionService } from '../auction/auction.service';
import { ResourceCenterService } from '../../core/resource-center/resource-center.service';
import { ResourceCenterContentItem } from '../../core/resource-center/resource-center.model';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import { marketingTemplatePayload } from './marketing-template';
import { sanitizeTemplateBody, templateBodyRequired } from './crm-template-body';
import { CrmService, arrayFromApi, crmId, objectFromApi } from './crm.service';

type CrmEditType =
  | 'contact'
  | 'group'
  | 'note'
  | 'pledge'
  | 'document'
  | 'fromEmail'
  | 'template'
  | 'email'
  | 'payment';

@Component({
  selector: 'app-crm-edit-page',
  imports: [
    MarketingNavigationComponent,
    DecimalPipe,
    CrmFeedbackComponent,
    BulkContactPickerComponent,
    CrmGuideComponent,
    DialogModule,
    AccountWorkspaceHeaderComponent,
    FilePickerComponent,
    ButtonModule,
    DatePickerModule,
    DropDownListModule,
    MultiSelectModule,
    NumericTextBoxModule,
    ReactiveFormsModule,
    RichTextEditorModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
    TimePickerModule,
    TabModule,
    TabSectionHeadingComponent,
  ],
  templateUrl: './crm-edit.page.html',
  styleUrl: './crm-edit.page.css',
  providers: [ToolbarService, LinkService, ImageService, HtmlEditorService],
})
export class CrmEditPage implements OnInit {
  readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  readonly crmPath = (path: string): string => this.support?.path(path) ?? path;

  private readonly destroyRef = inject(DestroyRef);
  @ViewChild('templateBodyEditor')
  private templateBodyEditor?: RichTextEditorComponent;
  readonly templateToolbar: ToolbarSettingsModel = {
    items: [
      'Bold',
      'Italic',
      'Underline',
      'StrikeThrough',
      '|',
      'FontName',
      'FontSize',
      'FontColor',
      'BackgroundColor',
      '|',
      'SubScript',
      'SuperScript',
      '|',
      'LowerCase',
      'UpperCase',
      '|',
      'Formats',
      'Alignments',
      '|',
      'OrderedList',
      'UnorderedList',
      '|',
      'Indent',
      'Outdent',
      '|',
      'CreateLink',
      '|',
      'ClearFormat',
      '|',
      'Undo',
      'Redo',
    ],
  };
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sessions = inject(AuthSessionService);
  private readonly crm = inject(CrmService);
  private readonly outreach = inject(CrmOutreachService);
  readonly senderStatus = signal('');
  readonly senderVerificationRequested = signal(false);
  readonly checkingSenderStatus = signal(false);
  private verifiedSenderEmail = '';
  private readonly campaigns = inject(CampaignService);
  private readonly events = inject(EventService);
  private readonly classes = inject(ClassService);
  private readonly raffles = inject(RaffleService);
  private readonly stores = inject(StoreService);
  private readonly auctions = inject(AuctionService);
  private emailOrganizationId = '';
  private emailActorId = '';
  private emailGroupRequest?: Subscription;
  private emailAudienceRequest?: Subscription;
  readonly emailAudienceLoading = signal(false);
  readonly emailAudienceError = signal('');
  readonly emailAudienceSummary = signal<{
    total: number;
    eligible: number;
    excluded: number;
    duplicateAddresses: number;
  } | null>(null);
  private emailEventRequest?: Subscription;
  private savedTriggers: Record<string, unknown> = {};
  readonly emailTriggersLoaded = signal(false);
  readonly emailGroupOptions = signal<readonly Record<string, unknown>[]>([]);
  readonly emailEventOptions = signal<readonly Record<string, unknown>[]>([]);
  readonly emailLookupError = signal('');
  readonly emailRecipientTypes = [
    { id: 'all', name: 'All Contacts' },
    { id: 'managed', name: 'Managed Group' },
    { id: 'segmented', name: 'Segmented Group' },
  ];
  private readonly resources = inject(ResourceCenterService);
  private readonly assets = inject(AssetDownloadService);
  readonly resourceOptions = signal<readonly ResourceCenterContentItem[]>([]);
  readonly resourceLoadError = signal('');
  readonly resourceFields = { text: 'title', value: 'id' };
  readonly emailTypes = [
    'marketing',
    'schedule',
    'trigger',
    'ad-hoc',
    'outreach-schedule',
    'platform',
    'selection',
  ];

  readonly editType = signal<CrmEditType>('contact');
  readonly emailMode = signal(0);
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error'>('info');
  readonly groupOptions = signal<readonly Record<string, unknown>[]>([]);
  readonly contactOptions = signal<readonly Record<string, unknown>[]>([]);
  readonly campaignOptions = signal<readonly Record<string, unknown>[]>([]);
  readonly fromEmailOptions = signal<readonly Record<string, unknown>[]>([]);
  readonly templateOptions = signal<readonly Record<string, unknown>[]>([]);
  readonly saving = signal(false);
  readonly recordLoading = signal(false);
  readonly recordLoadError = signal(false);
  readonly contactChoicesLoading = signal(false);
  readonly contactChoicesError = signal('');
  readonly groupMembersError = signal('');
  readonly templatePreviewVisible = signal(false);
  readonly templatePreviewLoading = signal(false);
  readonly templatePreviewHtml = signal('');
  readonly templatePreviewError = signal('');
  private previewRequest?: Subscription;
  private loadedTemplate: Record<string, unknown> = {};
  readonly flyerImageUrl = signal('');
  readonly flyerImageLoading = signal(false);
  readonly flyerImageError = signal('');
  private flyerImageData = '';
  private flyerReader?: FileReader;
  readonly templateActionOptions = signal<readonly Record<string, unknown>[]>([]);
  readonly templateActionsError = signal('');
  readonly templateActionFields = { text: 'name', value: 'action_id' };
  readonly callToActionForm = new FormGroup({
    title: new FormControl('', { nonNullable: true }),
    actions: new FormArray<ReturnType<typeof createTemplateAction>>([]),
  });
  private previousGroupIds: string[] = [];
  private previousContactIds: string[] = [];
  readonly groupMembersLoaded = signal(false);
  private groupRecordLoaded = false;
  private savedGroupId = '';
  private loadedGroup: Record<string, unknown> = {};
  private contactGroupsLoaded = false;
  private selectedDocument?: File;
  readonly selectedFileName = signal('');
  readonly optionFields = { text: 'name', value: 'id' };
  readonly contactTypes = ['Donor', 'Prospect', 'Volunteer', 'Sponsor', 'Other'];
  readonly groupTypes = ['Static', 'Dynamic', 'Imported', 'Segmentation'];
  readonly templateTypes = ['custom', 'marketing', 'flyer', 'outreach', 'default'];
  readonly inheritedTemplateFields = {
    text: 'name',
    value: 'id',
    groupBy: 'template_group',
  };
  readonly tokenDialogVisible = signal(false);
  readonly tokenLoading = signal(false);
  readonly tokenError = signal('');
  readonly tokenDefinitions = signal<readonly { token: string; definition: string }[]>([]);
  private tokenRequest?: Subscription;
  readonly contactFields = [
    { name: 'first_name', label: 'First Name' },
    { name: 'last_name', label: 'Last Name' },
    { name: 'email', label: 'Email' },
    { name: 'phone', label: 'Phone' },
    { name: 'social_handle', label: 'Social Handle' },
    { name: 'address', label: 'Address' },
    { name: 'address2', label: 'Address 2' },
    { name: 'city', label: 'City' },
    { name: 'state', label: 'State' },
    { name: 'country', label: 'Country' },
    { name: 'postalcode', label: 'Postal Code' },
    { name: 'gender', label: 'Gender' },
    { name: 'marritalstatus', label: 'Marital Status' },
    { name: 'contactowner', label: 'Contact Owner' },
    { name: 'preferredcontact', label: 'Preferred Contact Method' },
  ];
  readonly menu = [
    {
      id: 'contact',
      label: 'Contacts',
      route: this.crmPath('/crm/contacts'),
      icon: PLATFORM_ICONS.contacts,
    },
    {
      id: 'group',
      label: 'Contact Groups',
      route: this.crmPath('/crm/contact-groups'),
      icon: PLATFORM_ICONS.contactGroups,
    },
    {
      id: 'email',
      label: 'Email Marketing',
      route: this.crmPath('/crm/email-marketing'),
      icon: PLATFORM_ICONS.emailMarketing,
    },
    {
      id: 'template',
      label: 'Email Templates',
      route: this.crmPath('/crm/email-templates'),
      icon: PLATFORM_ICONS.emailTemplates,
    },
  ];

  readonly form = this.fb.group({
    first_name: [''],
    last_name: [''],
    email: [''],
    phone: [''],
    social_handle: ['', Validators.pattern(/^@\S+$/)],
    address: [''],
    address2: [''],
    city: [''],
    state: [''],
    country: [''],
    postalcode: [''],
    dob: [null as Date | null],
    gender: [''],
    marritalstatus: [''],
    contacttype: [''],
    contactowner: [''],
    contactgroup: [[] as string[]],
    preferredcontact: [''],
    emailoptin: [true],
    phoneoptin: [true],
    mailoptin: [true],
    name: [''],
    group_type: ['Static'],
    contacts: [[] as string[]],
    title: [''],
    description: [''],
    campaign_id: [''],
    due_date: [null as Date | null],
    pledge_amount: [0],
    donation_amount: [0],
    from_name: [''],
    from_email_address: [''],
    template_type: ['custom'],
    email_type: ['marketing'],
    resource_id: [''],
    template_type_id: [''],
    tokens: [''],
    subject: [''],
    body: [''],
    from_email_address_id: [''],
    email_template_id: [''],
    email_group_type: ['managed'],
    email_event_id: [''],
    email_trigger_template_ids: [[] as string[]],
    contact_group_ids: [[] as string[]],
    notify_date: [null as Date | null],
    notify_time: [null as Date | null],
  });

  ngOnInit(): void {
    this.destroyRef.onDestroy(() => {
      this.previewRequest?.unsubscribe();
      this.flyerReader?.abort();
      this.tokenRequest?.unsubscribe();
    });
    const type = this.route.snapshot.data['editType'];
    if (isCrmEditType(type)) this.editType.set(type);
    if (this.editType() === 'fromEmail') {
      this.form.controls.from_email_address.setValidators([Validators.required, Validators.email]);
      this.form.controls.from_email_address.updateValueAndValidity();
      this.form.controls.from_email_address.valueChanges
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          this.senderVerificationRequested.set(false);
          this.senderStatus.set('');
        });
      if (!this.isEdit()) {
        this.form.controls.from_email_address.setValue('no-reply@gogiveanywhere.com');
        const organizationId = this.organizationId();
        if (organizationId)
          this.outreach
            .getOrganizationProfile(organizationId)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
              next: (profile) => {
                if (organizationId !== this.organizationId()) return;
                const careOf = arrayFromApi<Record<string, unknown>>(profile, 'care_ofs')[0];
                if (!careOf) return;
                for (const key of ['first_name', 'last_name'] as const) {
                  if (!this.form.controls[key].dirty)
                    this.form.controls[key].setValue(stringValue(careOf[key]));
                }
              },
              error: () =>
                this.setStatus(
                  'error',
                  'Unable to load sender defaults. Enter the sender details below.',
                ),
            });
      }
    }
    if (this.editType() === 'group') {
      this.form.controls.name.setValidators([Validators.required, Validators.pattern(/\S/)]);
      this.form.controls.name.updateValueAndValidity();
      this.form.controls.group_type.setValue('managed');
      this.groupRecordLoaded = !this.isEdit();
      if (!this.isEdit()) this.groupMembersLoaded.set(true);
      else {
        const organizationId = this.organizationId();
        this.crm
          .getGroupContacts(organizationId, this.primaryId())
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (response) => {
              if (organizationId !== this.organizationId()) return;
              this.previousContactIds = [
                ...new Set(
                  arrayFromApi<Record<string, unknown>>(response, 'contacts', 'donor_contacts')
                    .map((contact) => crmId(contact, 'contact_id', 'donor_contact_id', 'id'))
                    .filter(Boolean),
                ),
              ];
              this.form.controls.contacts.setValue([...this.previousContactIds]);
              this.groupMembersLoaded.set(true);
            },
            error: () => {
              this.groupMembersError.set(
                'Group selection could not be loaded. Reload this page before saving.',
              );
              this.setStatus('error', 'Unable to load group members. Reload before saving.');
            },
          });
      }
    }
    if (this.editType() === 'contact') {
      for (const key of ['first_name', 'last_name'] as const) {
        this.form.controls[key].setValidators([Validators.required, Validators.pattern(/\S/)]);
        this.form.controls[key].updateValueAndValidity();
      }
      this.form.controls.email.setValidators([Validators.required, Validators.email]);
      this.form.controls.email.updateValueAndValidity();
    }
    if (this.editType() === 'email') {
      this.emailOrganizationId = this.organizationId();
      this.emailActorId = this.sessions.session()?.accountId || '';
      const emailType = this.route.snapshot.paramMap.get('type');
      this.emailMode.set(emailType === 'trigger' ? 2 : emailType === 'schedule' ? 1 : 0);
      this.form.controls.contact_group_ids.valueChanges
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => this.refreshEmailAudience());
      this.loadEmailGroups();
      this.crm
        .getEmailTriggers(this.emailOrganizationId)
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe({
          next: (response) => {
            if (this.organizationId() !== this.emailOrganizationId) return;
            this.savedTriggers = objectFromApi<Record<string, unknown>>(response);
            this.emailTriggersLoaded.set(true);
            this.restoreEmailTriggers();
          },
          error: () =>
            this.emailLookupError.set(
              'Unable to load email triggers. Reload before changing triggers.',
            ),
        });
    }
    if (this.editType() === 'template') {
      const organizationId = this.organizationId();
      if (organizationId)
        this.crm
          .getEmailTemplateActions(organizationId)
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe({
            next: (response) => {
              if (this.organizationId() === organizationId)
                this.templateActionOptions.set(
                  arrayFromApi<Record<string, unknown>>(response, 'actions'),
                );
            },
            error: () =>
              this.templateActionsError.set(
                'Unable to load trackable actions. Reload before adding one.',
              ),
          });
      for (const key of ['name', 'subject'] as const) {
        this.form.controls[key].setValidators([Validators.required, Validators.pattern(/\S/)]);
        this.form.controls[key].updateValueAndValidity();
      }
      this.form.controls.body.setValidators(templateBodyRequired);
      this.form.controls.body.updateValueAndValidity();
      for (const key of ['email_type', 'resource_id', 'template_type'] as const) {
        this.form.controls[key].valueChanges
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe(() => {
            for (const action of this.callToActionForm.controls.actions.controls) {
              action.controls.description.setValidators(
                this.form.controls.template_type.value === 'flyer'
                  ? []
                  : [Validators.required, Validators.pattern(/\S/)],
              );
              action.controls.description.updateValueAndValidity({
                emitEvent: false,
              });
            }
            this.form.controls.body.updateValueAndValidity({
              emitEvent: false,
            });
          });
      }
      this.resources.getContentItems().subscribe({
        next: (items) => this.resourceOptions.set(items.filter((item) => Boolean(item.htmlUrl))),
        error: () =>
          this.resourceLoadError.set(
            'Unable to load published resources. Reload this page to try again.',
          ),
      });
    }
    this.loadLookups();
    this.loadRecord();
    if (this.editType() === 'contact' && this.primaryId())
      this.crm.getContactGroups(this.organizationId(), this.primaryId()).subscribe({
        next: (r) => {
          this.previousGroupIds = arrayFromApi<Record<string, unknown>>(
            r,
            'groups',
            'contact_groups',
            'contactgroups',
          )
            .map((g) => crmId(g, 'contact_group_id', 'id'))
            .filter(Boolean);
          this.contactGroupsLoaded = true;
          this.form.controls.contactgroup.setValue([...this.previousGroupIds]);
        },
        error: () =>
          this.setStatus(
            'error',
            'Unable to load contact groups. Reload before changing membership.',
          ),
      });
  }

  canLeave(): boolean | Promise<boolean> {
    return !this.support || !this.form.dirty || confirmAction('Discard unsaved CRM changes?');
  }

  isEdit(): boolean {
    return Boolean(this.primaryId());
  }

  title(): string {
    return {
      contact: 'Contact',
      group: 'Contact Group',
      note: 'Contact Note',
      pledge: 'Contact Pledge',
      document: 'Contact Document',
      fromEmail: 'Sender Address',
      template: 'Email Template',
      email: 'Email',
      payment: 'Pledge Donation',
    }[this.editType()];
  }

  saveLabel(): string {
    if (this.editType() === 'fromEmail') return this.isEdit() ? 'Save Email' : 'Verify Email';
    return this.editType() === 'email' ? 'Send' : `Save ${this.title()}`;
  }

  backRoute(): unknown[] {
    if (this.route.snapshot.data['platformMarketingSender']) return ['/operations/marketing'];
    const contactId = this.contactId();
    if (this.editType() === 'note')
      return [this.crmPath('/crm/contacts'), contactId, 'contact-notes'];
    if (this.editType() === 'pledge')
      return [this.crmPath('/crm/contacts'), contactId, 'contact-pledges'];
    if (this.editType() === 'document')
      return [this.crmPath('/crm/contacts'), contactId, 'contact-documents'];
    if (this.editType() === 'payment')
      return [
        this.crmPath('/crm/contacts'),
        contactId,
        'contact-pledge',
        'donate',
        this.pledgeId(),
      ];
    if (this.editType() === 'group') return [this.crmPath('/crm/contact-groups')];
    if (this.editType() === 'fromEmail') return [this.crmPath('/crm/email-marketing/from-emails')];
    if (this.editType() === 'template') return [this.crmPath('/crm/email-templates')];
    if (this.editType() === 'email') return [this.crmPath('/crm/email-marketing')];
    return [this.crmPath('/crm/contacts')];
  }

  selectFile(file: File): void {
    if (!/\.(jpg|png|jpeg|docx|pdf)$/i.test(file.name)) {
      this.setStatus('error', 'Select a JPG, PNG, JPEG, DOCX, or PDF file.');
      return;
    }
    this.selectedDocument = file;
    this.selectedFileName.set(file?.name ?? '');
    this.form.patchValue({
      title: file?.name ?? this.form.controls.title.value ?? '',
    });
  }

  previewEmail(): void {
    const template = this.templateOptions().find(
      (item) => item['id'] === this.form.controls.email_template_id.value,
    );
    if (!template) {
      this.setStatus('error', 'Select a template before previewing.');
      return;
    }
    this.previewTemplate(template);
  }

  selectInheritedTemplate(event: { value?: unknown }): void {
    if (this.isEdit()) return;
    const template = this.templateOptions().find((item) => item['id'] === event.value);
    if (!template) return;
    const draftName = this.form.controls.name.value;
    this.flyerReader?.abort();
    this.patchRecord(template);
    this.form.patchValue({
      name: draftName,
      template_type_id: stringValue(template['id']),
    });
    // The create endpoint accepts image bytes, not another template's stored URL.
    if (template['template_type'] === 'flyer') {
      this.flyerImageUrl.set('');
      this.flyerImageError.set('Choose an image for the new flyer template.');
    }
  }

  viewTemplateTokens(): void {
    const organizationId = this.organizationId();
    if (!organizationId || this.tokenLoading()) return;
    const tokens = [
      ...new Set(
        (this.form.controls.tokens.value || '')
          .split(',')
          .map((token) => token.trim())
          .filter(Boolean),
      ),
    ];
    this.tokenDialogVisible.set(true);
    this.tokenError.set('');
    this.tokenDefinitions.set(tokens.map((token) => ({ token, definition: '' })));
    if (!tokens.length) return;
    this.tokenLoading.set(true);
    this.tokenRequest = this.crm
      .getTokenGlossary(organizationId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.tokenLoading.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (this.organizationId() !== organizationId) {
            this.closeTemplateTokens();
            return;
          }
          const glossary = arrayFromApi<Record<string, unknown>>(response, 'tokens');
          this.tokenDefinitions.set(
            tokens.map((token) => ({
              token,
              definition: stringValue(
                glossary.find((entry) => entry['token'] === token)?.['definition'],
              ),
            })),
          );
        },
        error: () =>
          this.tokenError.set(
            'Unable to load token definitions. Your template tokens are shown below.',
          ),
      });
  }

  closeTemplateTokens(): void {
    this.tokenRequest?.unsubscribe();
    this.tokenDefinitions.set([]);
    this.tokenDialogVisible.set(false);
  }

  selectFlyerImage(file: File): void {
    this.flyerReader?.abort();
    this.flyerImageLoading.set(false);
    this.flyerImageError.set('');
    if (
      !/\.(jpg|jpeg|bmp|gif|png)$/i.test(file.name) ||
      (file.type && !/^image\/(jpeg|bmp|x-ms-bmp|gif|png)$/i.test(file.type))
    ) {
      this.flyerImageError.set('Select a JPG, JPEG, BMP, GIF, or PNG image.');
      return;
    }
    if (!file.size) {
      this.flyerImageError.set('The selected image is empty. Choose another image.');
      return;
    }
    const organizationId = this.organizationId();
    const reader = new FileReader();
    this.flyerReader = reader;
    this.flyerImageLoading.set(true);
    reader.onload = () => {
      if (
        this.destroyRef.destroyed ||
        this.flyerReader !== reader ||
        this.organizationId() !== organizationId
      )
        return;
      this.flyerImageLoading.set(false);
      const result = typeof reader.result === 'string' ? reader.result : '';
      const comma = result.indexOf(',');
      if (comma < 0 || !result.slice(comma + 1)) {
        this.flyerImageError.set('Unable to read this image. Choose another image.');
        return;
      }
      this.flyerImageData = result.slice(comma + 1);
      this.flyerImageUrl.set(result);
    };
    reader.onerror = () => {
      if (this.flyerReader !== reader || this.destroyRef.destroyed) return;
      this.flyerImageLoading.set(false);
      this.flyerImageError.set('Unable to read this image. Your previous image has been retained.');
    };
    reader.readAsDataURL(file);
  }

  resetFlyerImage(): void {
    this.flyerReader?.abort();
    this.flyerReader = undefined;
    this.flyerImageData = '';
    this.flyerImageLoading.set(false);
    this.flyerImageError.set('');
    this.flyerImageUrl.set(
      this.isEdit() ? stringValue(this.loadedTemplate['flyer_image_url']) : '',
    );
  }

  previewTemplate(selectedTemplate?: Record<string, unknown>): void {
    if ((!selectedTemplate && this.editType() !== 'template') || this.templatePreviewLoading())
      return;
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    this.templatePreviewHtml.set('');
    this.templatePreviewError.set('');
    this.templatePreviewVisible.set(true);
    if (
      selectedTemplate
        ? selectedTemplate['email_type'] === 'marketing' && selectedTemplate['resource_id']
        : this.form.controls.email_type.value === 'marketing' &&
          this.form.controls.resource_id.value
    ) {
      this.previewPublishedResource(
        stringValue(
          selectedTemplate ? selectedTemplate['resource_id'] : this.form.controls.resource_id.value,
        ),
        organizationId,
      );
      return;
    }
    const actionSection = this.callToActionForm.getRawValue();
    actionSection.actions = this.callToActionForm.controls.actions.controls
      .filter((action) => action.valid)
      .map((action) => action.getRawValue());
    const request: Record<string, unknown> = {
      action_section: selectedTemplate
        ? selectedTemplate['action_section'] || { title: '', actions: [] }
        : actionSection,
    };
    if (this.sessions.session()?.accountType.toLowerCase() === 'staff')
      request['owner_account_id'] = organizationId;
    const body = sanitizeTemplateBody(
      selectedTemplate
        ? selectedTemplate['message']
        : (this.templateBodyEditor?.getHtml() ?? this.form.controls.body.value),
    );
    this.templatePreviewLoading.set(true);
    this.previewRequest = this.crm
      .previewEmailTemplateHtml(organizationId, request)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.templatePreviewLoading.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (this.organizationId() !== organizationId) {
            this.closeTemplatePreview();
            return;
          }
          const preview = objectFromApi<Record<string, unknown>>(response);
          if (typeof preview['template_html'] !== 'string' || !preview['template_html'].trim()) {
            this.templatePreviewError.set(
              'The preview service returned no email layout. Please try again.',
            );
            return;
          }
          let message = body;
          if (
            (selectedTemplate
              ? selectedTemplate['template_type']
              : this.form.controls.template_type.value) === 'flyer'
          ) {
            const image = document.createElement('img');
            image.alt = 'Flyer Image';
            const imageUrl = selectedTemplate
              ? stringValue(selectedTemplate['flyer_image_url'])
              : this.flyerImageUrl();
            if (/^https?:\/\//i.test(imageUrl) || /^data:image\//i.test(imageUrl))
              image.src = imageUrl;
            message = image.outerHTML;
          }
          const html = preview['template_html']
            .replaceAll('[MESSAGE]', message)
            .replaceAll('[ACTIONS]', stringValue(preview['action_html']));
          this.showInertTemplateHtml(html);
        },
        error: () =>
          this.templatePreviewError.set(
            'Unable to load the email preview. Your draft has been retained.',
          ),
      });
  }

  closeTemplatePreview(): void {
    this.previewRequest?.unsubscribe();
    this.templatePreviewHtml.set('');
    this.templatePreviewVisible.set(false);
  }

  private previewPublishedResource(resourceId: string, organizationId: string): void {
    this.templatePreviewLoading.set(true);
    this.previewRequest = this.resources
      .getContentItem(resourceId)
      .pipe(
        switchMap((resource) => {
          if (!resource?.htmlUrl) throw new Error('The published resource has no available HTML.');
          return this.assets.fetchBlob(resource.htmlUrl);
        }),
        switchMap((blob) => {
          if (blob.size > 3 * 1024 * 1024)
            throw new Error('Resource HTML exceeds the supported 3 MiB limit.');
          return from(blob.arrayBuffer());
        }),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.templatePreviewLoading.set(false)),
      )
      .subscribe({
        next: (bytes) => {
          if (this.organizationId() !== organizationId) {
            this.closeTemplatePreview();
            return;
          }
          try {
            const html = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
            if (!html.trim()) throw new Error('Empty HTML');
            this.showInertTemplateHtml(html);
          } catch {
            this.templatePreviewError.set('The resource must contain nonempty UTF-8 HTML.');
          }
        },
        error: () =>
          this.templatePreviewError.set(
            'Unable to preview the published Resource Center HTML. Check that it is published and its HTML asset is accessible.',
          ),
      });
  }

  private showInertTemplateHtml(html: string): void {
    const fragment = document.createElement('template');
    fragment.innerHTML = sanitizeTemplateBody(html);
    // Preview must never activate a transactional or tracked link.
    fragment.content.querySelectorAll('a').forEach((link) => {
      link.removeAttribute('href');
      link.removeAttribute('target');
    });
    fragment.content
      .querySelectorAll('form, iframe, object, embed, base, meta[http-equiv]')
      .forEach((element) => element.remove());
    this.templatePreviewHtml.set(fragment.innerHTML);
  }

  canAddTrackableAction(): boolean {
    return this.sessions.session()?.subscriptionInfo?.['subscription'] !== 'free';
  }

  addTemplateAction(trackable: boolean): void {
    const actions = this.callToActionForm.controls.actions;
    if (actions.length >= 3 || (trackable && !this.canAddTrackableAction())) return;
    actions.push(
      createTemplateAction({ trackable }, this.form.controls.template_type.value === 'flyer'),
    );
  }

  async removeTemplateAction(index: number): Promise<void> {
    const actions = this.callToActionForm.controls.actions;
    const action = actions.at(index);
    const organizationId = this.organizationId();
    if (!action || !(await confirmAction('Remove this call to action?'))) return;
    if (
      this.destroyRef.destroyed ||
      this.organizationId() !== organizationId ||
      actions.at(index) !== action
    )
      return;
    actions.removeAt(index);
  }

  selectTemplateAction(index: number, event: { value?: unknown }): void {
    const action = this.callToActionForm.controls.actions.at(index);
    const selected = this.templateActionOptions().find((item) => item['action_id'] === event.value);
    if (!action || !action.controls.trackable.value) return;
    action.patchValue({
      name: stringValue(selected?.['name']),
      description: stringValue(selected?.['description']),
      action_label: stringValue(selected?.['action_label']),
      action_url: stringValue(selected?.['action_url']),
      action_id: stringValue(selected?.['action_id']),
    });
  }

  selectEmailMode(event: SelectEventArgs): void {
    if (this.isEdit() && event.selectedIndex !== this.emailMode()) return;
    this.emailMode.set(event.selectedIndex ?? 0);
    if (this.emailMode() === 2) this.restoreEmailTriggers();
    this.closeTemplatePreview();
  }

  readonly sendableEmailTemplates = computed<readonly Record<string, unknown>[]>(() => {
    return this.templateOptions().filter((template) =>
      this.emailMode() === 2
        ? template['email_type'] === 'trigger'
        : (template['email_type'] === 'schedule' || template['email_type'] === 'marketing') &&
          template['sendable'] === true,
    );
  });

  verifiedEmailSenders(): readonly Record<string, unknown>[] {
    return this.fromEmailOptions().filter(
      (sender) => sender['status_state'] === 'verified' || sender['verified'] === true,
    );
  }

  readonly emailGroupsLoading = signal(false);
  readonly emailGroupsError = signal(false);

  loadEmailGroups(preserveSelection = false): void {
    this.emailGroupRequest?.unsubscribe();
    this.emailGroupsLoading.set(false);
    this.emailGroupsError.set(false);
    this.emailGroupOptions.set([]);
    if (!preserveSelection) this.form.controls.contact_group_ids.setValue([], { emitEvent: false });
    this.refreshEmailAudience();
    const groupType = this.form.controls.email_group_type.value;
    if (groupType !== 'managed' && groupType !== 'segmented') return;
    const organizationId = this.organizationId();
    this.emailGroupsLoading.set(true);
    this.emailGroupRequest = this.crm
      .getGroupsByType(organizationId, groupType)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.emailGroupsLoading.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (this.organizationId() === organizationId)
            this.emailGroupOptions.set(
              toOptions(
                response,
                ['contactgroups', 'contact_groups', 'groups'],
                ['contact_group_id', 'id'],
              ),
            );
        },
        error: () => {
          if (this.organizationId() === organizationId) this.emailGroupsError.set(true);
        },
      });
  }

  refreshEmailAudience(): void {
    this.emailAudienceRequest?.unsubscribe();
    this.emailAudienceSummary.set(null);
    this.emailAudienceError.set('');
    this.emailAudienceLoading.set(false);
    const organizationId = this.organizationId();
    const actorId = this.sessions.session()?.accountId;
    const groupType = this.form.controls.email_group_type.value || 'managed';
    const groupIds = this.form.controls.contact_group_ids.value || [];
    if (!organizationId || (groupType !== 'all' && !groupIds.length)) return;
    if (groupType === 'segmented') {
      this.emailAudienceError.set('Recipient estimates are not available for segmented groups.');
      return;
    }
    this.emailAudienceLoading.set(true);
    this.emailAudienceRequest = this.crm
      .getRecipientSummary(organizationId, groupType, groupType === 'all' ? [] : groupIds)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.emailAudienceLoading.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (
            this.organizationId() !== organizationId ||
            this.sessions.session()?.accountId !== actorId
          )
            return;
          const summary = objectFromApi<Record<string, unknown>>(response);
          const values = [
            'unique_contact_count',
            'eligible_recipient_count',
            'excluded_contact_count',
            'duplicate_destination_count',
          ].map((key) => summary[key]);
          // Older servers return contacts. Do not mistake that response for a zero count.
          if (
            !values.every(
              (value) => typeof value === 'number' && Number.isSafeInteger(value) && value >= 0,
            )
          ) {
            this.emailAudienceError.set(
              'Recipient counts are unavailable. Retry to refresh the estimate.',
            );
            return;
          }
          const [total, eligible, excluded, duplicateAddresses] = values as number[];
          if (total !== eligible + excluded + duplicateAddresses) {
            this.emailAudienceError.set(
              'Recipient counts are unavailable. Retry to refresh the estimate.',
            );
            return;
          }
          this.emailAudienceSummary.set({ total, eligible, excluded, duplicateAddresses });
        },
        error: () => {
          if (
            this.organizationId() === organizationId &&
            this.sessions.session()?.accountId === actorId
          )
            this.emailAudienceError.set('Unable to calculate recipients. Please retry.');
        },
      });
  }

  onEmailTemplateChange(event: {
    isInteracted?: boolean;
    value?: string | number | boolean | null;
  }): void {
    if (!event.isInteracted) return;
    this.form.controls.email_template_id.setValue(stringValue(event.value));
    this.selectEmailTemplate();
  }

  selectEmailTemplate(preserveEvent = false): void {
    this.emailEventRequest?.unsubscribe();
    this.emailEventOptions.set([]);
    if (!preserveEvent) this.form.controls.email_event_id.setValue('');
    this.closeTemplatePreview();
    const template = this.templateOptions().find(
      (item) => item['id'] === this.form.controls.email_template_id.value,
    );
    this.form.controls.body.setValue(stringValue(template?.['description']));
    if (this.emailMode() === 2) return;
    const organizationId = this.organizationId();
    const eventType = template?.['event_type'];
    const request =
      eventType === 'campaign'
        ? this.campaigns.getCampaigns(organizationId)
        : eventType === 'ticket'
          ? this.events.getOrganizationEvents(organizationId)
          : eventType === 'raffle'
            ? this.raffles.getOrganizationRaffles(organizationId)
            : eventType === 'store'
              ? this.stores.getOrganizationStores(organizationId)
              : eventType === 'auction'
                ? this.auctions.getOrganizationAuctions(organizationId)
                : eventType === 'class' || eventType === 'workshop'
                  ? this.classes.getOrganizationClasses(organizationId)
                  : undefined;
    if (!request) return;
    this.emailEventRequest = request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (response) => {
        if (this.organizationId() === organizationId) {
          this.emailEventOptions.set(
            toOptions(
              response,
              ['campaigns', 'events', 'raffles', 'storefronts', 'auctions', 'classes'],
              ['class_id', 'campaign_id', 'qrcode_id', 'id'],
            ).filter((event) => {
              if (eventType === 'class' || eventType === 'workshop') {
                // Class availability is controlled by Open/Display, independently of status.
                if (typeof event['open'] === 'boolean') return event['open'];
                if (typeof event['display'] === 'boolean') return event['display'];
                return ['active', 'running'].includes(stringValue(event['status_state']));
              }
              return event['status_state'] === 'running';
            }),
          );
          const savedId = this.savedEmailAssociation?.eventId;
          if (
            savedId &&
            this.preservesSavedEmailAssociation() &&
            !this.emailEventOptions().some((event) => event['id'] === savedId)
          ) {
            this.emailEventOptions.update((options) => [
              ...options,
              { id: savedId, name: 'Previously selected channel (not currently active)' },
            ]);
          }
        }
      },
      error: () =>
        this.emailLookupError.set(
          'Unable to load running channel events. Select the template again to retry.',
        ),
    });
  }

  private savedEmailAssociation?: { templateId: string; eventId: string };

  private preservesSavedEmailAssociation(): boolean {
    return (
      this.emailMode() === 1 &&
      !!this.primaryId() &&
      this.savedEmailAssociation?.templateId === this.form.controls.email_template_id.value &&
      this.savedEmailAssociation?.eventId === this.form.controls.email_event_id.value
    );
  }

  emailEventLabel(): string {
    const template = this.templateOptions().find(
      (item) => item['id'] === this.form.controls.email_template_id.value,
    );
    const id = stringValue(template?.['event_type']);
    const labels: Record<string, string> = {
      campaign: 'Campaign',
      ticket: 'Ticketed Event',
      raffle: 'Raffle',
      store: 'Store',
      auction: 'Auction',
      class: 'Class/Workshop',
      workshop: 'Class/Workshop',
    };
    return labels[id] ?? 'Channel Event';
  }

  emailHasEventSelection(): boolean {
    const template = this.templateOptions().find(
      (item) => item['id'] === this.form.controls.email_template_id.value,
    );
    return (
      this.emailMode() !== 2 &&
      ['campaign', 'ticket', 'raffle', 'store', 'auction', 'class', 'workshop'].includes(
        stringValue(template?.['event_type']),
      )
    );
  }

  private restoreEmailTriggers(): void {
    if (this.emailMode() !== 2 || !this.emailTriggersLoaded()) return;
    this.form.controls.email_trigger_template_ids.setValue(
      this.templateOptions()
        .filter((template) => this.savedTriggers[stringValue(template['trigger_type'])] === true)
        .map((template) => stringValue(template['id'])),
    );
    this.form.controls.from_email_address_id.setValue(
      stringValue(this.savedTriggers['sender_email_address_id']),
    );
  }

  private saveEmailWorkflow(): void {
    const organizationId = this.organizationId();
    const actorId = this.sessions.session()?.accountId || '';
    if (
      !organizationId ||
      organizationId !== this.emailOrganizationId ||
      actorId !== this.emailActorId
    ) {
      this.setStatus(
        'error',
        'Your account context changed. Reload before sending or scheduling email.',
      );
      return;
    }
    if (
      this.emailMode() !== 2 &&
      (this.emailAudienceLoading() || this.emailAudienceSummary()?.eligible === 0)
    ) {
      this.setStatus(
        'error',
        'Wait for the recipient estimate and select an audience with eligible contacts.',
      );
      return;
    }
    const value = this.form.getRawValue();
    const sender = this.verifiedEmailSenders().find(
      (sender) => sender['id'] === value.from_email_address_id,
    );
    const template = this.sendableEmailTemplates().find(
      (template) => template['id'] === value.email_template_id,
    );
    if (!sender || (this.emailMode() !== 2 && !template)) {
      this.setStatus('error', 'Choose a verified sender and an available template.');
      return;
    }
    let request;
    if (this.emailMode() === 2) {
      if (!this.emailTriggersLoaded()) {
        this.setStatus('error', 'Reload email triggers before saving.');
        return;
      }
      const selected = value.email_trigger_template_ids || [];
      const templates = this.sendableEmailTemplates();
      if (
        !selected.length ||
        selected.some((id) => !templates.some((template) => template['id'] === id))
      ) {
        this.setStatus('error', 'Select at least one available trigger.');
        return;
      }
      const triggers: Record<string, unknown> = {
        ...this.savedTriggers,
        sender_email_address_id: sender['id'],
      };
      for (const template of templates) {
        const triggerType = stringValue(template['trigger_type']);
        if (triggerType && template['template_type'] !== 'na')
          triggers[triggerType] = selected.includes(stringValue(template['id']));
      }
      request = this.crm.updateEmailTriggers(organizationId, {
        account_id: actorId,
        owner_account_id: organizationId,
        email_triggers: triggers,
      });
    } else {
      const groupType = value.email_group_type;
      const groups = groupType === 'all' ? [organizationId] : value.contact_group_ids || [];
      if (
        !['all', 'managed', 'segmented'].includes(groupType || '') ||
        !groups.length ||
        (groupType !== 'all' &&
          groups.some((id) => !this.emailGroupOptions().some((group) => group['id'] === id)))
      ) {
        this.setStatus('error', 'Choose an available recipient group or All Contacts.');
        return;
      }
      if (
        this.emailHasEventSelection() &&
        !this.preservesSavedEmailAssociation() &&
        !this.emailEventOptions().some((event) => event['id'] === value.email_event_id)
      ) {
        this.setStatus('error', 'Choose an active channel event for this template.');
        return;
      }
      if (this.emailMode() === 1) {
        const date = value.notify_date;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (!(date instanceof Date) || !Number.isFinite(date.getTime()) || date < today) {
          this.setStatus('error', 'Choose today or a future schedule date.');
          return;
        }
        const body = {
          schedule_notification: {
            group_type: groupType,
            group_ids: groups,
            contact_group_ids: groups,
            from_address:
              sender['email_address'] || sender['from_email_address'] || sender['email'],
            from_address_id: sender['id'],
            template_id: value.email_template_id,
            ...(this.emailHasEventSelection() && value.email_event_id
              ? {
                  event_id: value.email_event_id,
                  event_type: template?.['event_type'],
                }
              : {}),
            notify_date: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`,
          },
        };
        request = this.primaryId()
          ? this.crm.updateEmailSchedule(organizationId, this.primaryId(), body)
          : this.crm.saveEmailSchedule(organizationId, body);
      } else {
        request = this.crm.sendEmail(organizationId, {
          group_ids: groups,
          email_address_id: sender['id'],
          email_template_id: value.email_template_id,
          email_type: 'ad-hoc',
          group_type: groupType,
          event_id: value.email_event_id || undefined,
          event_type: template?.['event_type'],
        });
      }
    }
    this.saving.set(true);
    request
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: () => {
          if (
            this.organizationId() === organizationId &&
            this.sessions.session()?.accountId === actorId
          )
            this.form.markAsPristine();
          void this.router.navigate(this.backRoute());
        },
        error: (error: unknown) =>
          this.setStatus(
            'error',
            errorMessage(
              error,
              'Unable to save the email request. Your selections have been retained.',
            ),
          ),
      });
  }

  private saveSender(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.setStatus('error', 'Enter a valid email address.');
      return;
    }
    const organizationId = this.organizationId();
    if (!organizationId) return this.setStatus('error', 'No organization context is available.');
    const actorId = this.sessions.session()?.accountId;
    const email = stringValue(this.form.controls.from_email_address.value).trim();
    const request = this.isEdit()
      ? this.crm.updateFromEmail(organizationId, this.primaryId(), this.payload())
      : this.crm.saveFromEmail(organizationId, this.payload());
    this.saving.set(true);
    request
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (
            organizationId !== this.organizationId() ||
            actorId !== this.sessions.session()?.accountId
          )
            return;
          if (email !== stringValue(this.form.controls.from_email_address.value).trim()) return;
          if (this.isEdit()) {
            this.setStatus('info', 'Email updated successfully.');
            return;
          }
          this.verifiedSenderEmail = email;
          this.senderVerificationRequested.set(true);
          const result = objectFromApi<Record<string, unknown>>(response);
          const status = stringValue(result['status_state']).toLowerCase();
          this.senderStatus.set(status);
          this.setStatus(
            'info',
            status === 'verified'
              ? 'This email is already verified.'
              : 'Verification requested. Open the confirmation link in your inbox, then select Check Status.',
          );
        },
        error: (error) =>
          this.setStatus('error', errorMessage(error, 'Unable to save the sender address.')),
      });
  }

  checkSenderStatus(): void {
    if (this.saving() || this.checkingSenderStatus()) return;
    const organizationId = this.organizationId();
    const email = stringValue(this.form.controls.from_email_address.value).trim();
    if (
      !organizationId ||
      (!this.isEdit() &&
        (!this.senderVerificationRequested() || email !== this.verifiedSenderEmail))
    )
      return;
    this.checkingSenderStatus.set(true);
    this.crm
      .verifyEmailStatus(organizationId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.checkingSenderStatus.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (
            organizationId !== this.organizationId() ||
            email !== stringValue(this.form.controls.from_email_address.value).trim()
          )
            return;
          const statuses = arrayFromApi<Record<string, unknown>>(response, 'email_statuses');
          const match = statuses.find(
            (entry) => stringValue(entry['Key']).toLowerCase() === email.toLowerCase(),
          );
          const status = stringValue(match?.['Value']).toLowerCase();
          this.senderStatus.set(status);
          this.setStatus(
            status ? 'info' : 'error',
            status === 'verified'
              ? 'Email confirmed.'
              : status === 'pending'
                ? 'Email pending. Open the confirmation link in your inbox.'
                : status
                  ? 'Email not confirmed.'
                  : 'Email status could not be found. Please try again later.',
          );
        },
        error: (error) =>
          this.setStatus(
            'error',
            errorMessage(error, 'Unable to check email verification status.'),
          ),
      });
  }

  private async saveContactGroup(): Promise<void> {
    if (!this.groupMembersLoaded() || !this.groupRecordLoaded) {
      this.setStatus(
        'error',
        'Wait for the group and its members to load, or reload before saving.',
      );
      return;
    }
    const organizationId = this.organizationId();
    const actorId = this.sessions.session()?.accountId;
    const sameAccount = () =>
      organizationId === this.organizationId() && actorId === this.sessions.session()?.accountId;
    const value = this.form.getRawValue();
    const selected = [...new Set((value.contacts || []).filter(Boolean))];
    let id = this.savedGroupId || this.primaryId();
    const body = {
      account_id: organizationId,
      owner_account_id: organizationId,
      ...(id ? { group_id: id } : {}),
      contact_group: {
        organization_id: organizationId,
        ...(id ? { contact_group_id: id } : {}),
        name: stringValue(value.name).trim(),
        description: stringValue(value.description).trim(),
        group_type: stringValue(this.loadedGroup['group_type']) || 'managed',
        privacy_state: stringValue(this.loadedGroup['privacy_state']) || 'private',
        selection_criteria: stringValue(this.loadedGroup['selection_criteria']),
      },
    };
    this.saving.set(true);
    try {
      const response = await firstValueFrom(
        id
          ? this.crm.updateGroup(organizationId, id, body)
          : this.crm.saveGroup(organizationId, body),
      );
      if (!sameAccount()) return;
      if (!id) {
        const result = objectFromApi<Record<string, unknown>>(response, 'contact_group');
        id =
          typeof response === 'string'
            ? response
            : crmId(result, 'contact_group_id', 'group_id', 'id');
        if (!id)
          throw new Error(
            'Group saved without returning an ID. Reopen it from Contact Groups before adding contacts.',
          );
        this.savedGroupId = id;
      }
      const added = selected.filter((contact) => !this.previousContactIds.includes(contact));
      const removed = this.previousContactIds.filter((contact) => !selected.includes(contact));
      const membership = {
        account_id: organizationId,
        owner_account_id: organizationId,
        group_id: id,
      };
      if (added.length) {
        await firstValueFrom(
          this.crm.saveGroupContacts(organizationId, id, { ...membership, contact_ids: added }),
        );
        if (!sameAccount()) return;
        this.previousContactIds.push(...added);
      }
      if (removed.length) {
        await firstValueFrom(
          this.crm.deleteGroupContacts(organizationId, id, { ...membership, contact_ids: removed }),
        );
        if (!sameAccount()) return;
        this.previousContactIds = this.previousContactIds.filter(
          (contact) => !removed.includes(contact),
        );
      }
      this.setStatus('info', 'Contact group saved successfully.');
      this.form.markAsPristine();
      void this.router.navigate(this.backRoute());
    } catch (error) {
      if (sameAccount())
        this.setStatus(
          'error',
          errorMessage(
            error,
            'Unable to save the group and contacts. Your selections are retained; retry to finish saving.',
          ),
        );
    } finally {
      this.saving.set(false);
    }
  }

  save(): void {
    if (this.saving() || this.recordLoading() || this.recordLoadError()) return;
    if (
      this.editType() === 'group' &&
      (this.contactChoicesLoading() || this.contactChoicesError())
    ) {
      this.setStatus('error', 'Wait for available contacts to load before saving the group.');
      return;
    }
    if (this.editType() === 'fromEmail') {
      this.saveSender();
      return;
    }
    if (this.editType() === 'email') {
      this.saveEmailWorkflow();
      return;
    }
    if (this.editType() === 'template') {
      this.form.markAllAsTouched();
      this.callToActionForm.markAllAsTouched();
    }
    if (
      this.editType() === 'template' &&
      this.form.controls.template_type.value === 'flyer' &&
      (this.flyerImageLoading() || !this.flyerImageUrl())
    ) {
      this.setStatus(
        'error',
        this.flyerImageLoading()
          ? 'Wait for the flyer image to finish loading.'
          : 'Select a flyer image before saving.',
      );
      return;
    }
    if (this.editType() === 'template' && this.callToActionForm.invalid) {
      this.callToActionForm.markAllAsTouched();
      this.setStatus(
        'error',
        'Complete the name, tag line, button text and URL for each call to action.',
      );
      return;
    }
    if (this.editType() === 'template') {
      // Read the current HTML even if Save is invoked before the editor's blur event.
      const body = this.templateBodyEditor?.getHtml() ?? this.form.controls.body.value;
      this.form.controls.body.setValue(sanitizeTemplateBody(body));
    }
    if (this.editType() === 'contact')
      this.form.controls.social_handle.setValue(
        this.form.controls.social_handle.value?.trim() || '',
      );
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return this.setStatus(
        'error',
        this.editType() === 'template'
          ? 'Complete the required template fields shown above.'
          : 'Enter valid contact details. Social handles must start with @.',
      );
    }
    const orgId = this.organizationId();
    if (!orgId) return this.setStatus('error', 'No organization context is available.');
    const contactId = this.contactId();
    const id = this.primaryId();
    const payload = this.payload();
    const type = this.editType();
    if (type === 'group') {
      void this.saveContactGroup();
      return;
    }
    if (type === 'contact') {
      void this.saveContact();
      return;
    }
    if (type === 'document') {
      void this.saveDocument();
      return;
    }
    const request =
      type === 'note'
        ? id
          ? this.crm.updateNote(orgId, contactId, id, payload)
          : this.crm.saveNote(orgId, contactId, payload)
        : type === 'pledge'
          ? id
            ? this.crm.updatePledge(orgId, contactId, id, payload)
            : this.crm.savePledge(orgId, contactId, payload)
          : type === 'fromEmail'
            ? id
              ? this.crm.updateFromEmail(orgId, id, payload)
              : this.crm.saveFromEmail(orgId, payload)
            : type === 'template'
              ? id
                ? this.crm.updateEmailTemplate(orgId, id, payload)
                : this.crm.saveEmailTemplate(orgId, payload)
              : type === 'payment'
                ? this.crm.savePledgePayment(orgId, contactId, this.pledgeId(), payload)
                : this.emailMode() === 0
                  ? this.crm.sendEmail(orgId, payload)
                  : this.emailMode() === 2
                    ? this.crm.triggerEmail(orgId, payload)
                    : id
                      ? this.crm.updateEmailSchedule(orgId, id, payload)
                      : this.crm.saveEmailSchedule(orgId, payload);

    this.setStatus('info', 'Saving...');
    request.subscribe({
      next: () => {
        this.setStatus('info', 'Saved successfully.');
        this.form.markAsPristine();
        void this.router.navigate(this.backRoute());
      },
      error: (error: unknown) =>
        this.setStatus(
          'error',
          errorMessage(error, `Unable to save ${this.title().toLowerCase()}.`),
        ),
    });
  }

  private async saveContact(): Promise<void> {
    if (this.primaryId() && !this.contactGroupsLoaded) {
      this.setStatus(
        'error',
        'Wait for contact groups to load, or reload this page before saving.',
      );
      return;
    }
    this.saving.set(true);
    const org = this.organizationId();
    const id = this.primaryId();
    const v = this.form.getRawValue();
    const session = this.sessions.session();
    const actor = session?.accountId || org;
    try {
      const contacts = arrayFromApi<Record<string, unknown>>(
        await firstValueFrom(this.crm.getContacts(org)),
        'contacts',
        'crm_contacts',
      );
      if (
        contacts.some(
          (c) =>
            String(c['email'] || '').toLowerCase() === (v.email || '').trim().toLowerCase() &&
            crmId(c, 'contact_id', 'id') !== id,
        )
      ) {
        this.setStatus('error', 'Email already exists for this organization.');
        return;
      }
      const text = (value: string | null) => value?.trim() || '';
      const donor_contact = {
        contact_id: id || undefined,
        organization_id: org,
        first_name: text(v.first_name),
        last_name: text(v.last_name),
        email: text(v.email),
        phone: text(v.phone),
        social_handle: text(v.social_handle),
        address_line_1: text(v.address),
        address_line_2: text(v.address2),
        city: text(v.city),
        state: text(v.state),
        country: text(v.country),
        contact_type: text(v.contacttype),
        contact_owner: text(v.contactowner),
        postal_code: text(v.postalcode),
        dob: v.dob,
        gender: text(v.gender),
        marrital_status: text(v.marritalstatus),
        preferred_contact: text(v.preferredcontact),
        mail_optin: v.mailoptin,
        phone_optin: v.phoneoptin,
        email_optin: v.emailoptin,
      };
      const body = {
        account_id: actor,
        owner_account_id: org,
        ...(id ? { contact_id: id } : {}),
        donor_contact,
      };
      const response = await firstValueFrom(
        id ? this.crm.updateContact(org, id, body) : this.crm.saveContact(org, body),
      );
      const saved = objectFromApi<Record<string, unknown>>(response, 'donor_contact', 'contact');
      const savedId = id || crmId(saved, 'contact_id', 'donor_contact_id', 'id');
      const selected = v.contactgroup || [];
      if (!savedId && selected.length) {
        this.setStatus(
          'error',
          'Contact saved, but no contact ID was returned. Open it from Contacts to assign groups.',
        );
        return;
      }
      const added = selected.filter((g) => !this.previousGroupIds.includes(g));
      const removed = this.previousGroupIds.filter((g) => !selected.includes(g));
      if (added.length) {
        await firstValueFrom(
          this.crm.saveContactGroups(org, savedId, {
            account_id: actor,
            owner_account_id: org,
            contact_id: savedId,
            group_ids: added,
          }),
        );
        this.previousGroupIds.push(...added);
      }
      if (removed.length) {
        await firstValueFrom(
          this.crm.deleteContactGroups(org, savedId, {
            account_id: actor,
            owner_account_id: org,
            contact_id: savedId,
            group_ids: removed,
          }),
        );
        this.previousGroupIds = this.previousGroupIds.filter((g) => !removed.includes(g));
      }
      this.setStatus('info', 'Contact saved successfully.');
      this.form.markAsPristine();
      void this.router.navigate(this.backRoute());
    } catch (error) {
      this.setStatus(
        'error',
        errorMessage(error, 'Unable to save contact or groups. Please reload before retrying.'),
      );
    } finally {
      this.saving.set(false);
    }
  }

  private async saveDocument(): Promise<void> {
    const org = this.organizationId();
    const contactId = this.contactId();
    const id = this.primaryId();
    const v = this.form.getRawValue();
    if (!v.title?.trim() || (!id && !this.selectedDocument)) {
      this.setStatus('error', 'Enter a document name and select a file.');
      return;
    }
    this.saving.set(true);
    const contact_document = {
      organization_id: org,
      donor_contact_id: contactId,
      name: v.title.trim(),
      description: v.description,
      ...(id
        ? {
            donor_contact_document_id: id,
            last_update: new Date().toISOString(),
          }
        : {}),
    };
    try {
      const body = {
        account_id: org,
        owner_account_id: org,
        contact_id: contactId,
        contact_document,
        ...(id ? { document_id: id } : { filename: this.selectedDocument?.name }),
      };
      const response = await firstValueFrom(
        id
          ? this.crm.updateDocument(org, contactId, id, body)
          : this.crm.saveDocument(org, contactId, body),
      );
      if (!id && this.selectedDocument) {
        const data = objectFromApi<Record<string, unknown>>(response);
        const url = data['presigned_url'];
        if (typeof url !== 'string' || !url) throw new Error('The upload URL was not returned.');
        // Signed storage URLs must not receive the application's authorization headers.
        const upload = await fetch(url, {
          method: 'PUT',
          body: this.selectedDocument,
          headers: {
            'Content-Type': this.selectedDocument.type || 'application/octet-stream',
          },
        });
        if (!upload.ok) throw new Error('Document upload failed. Please reload before retrying.');
      }
      this.setStatus('info', 'Document saved successfully.');
      this.form.markAsPristine();
      void this.router.navigate(this.backRoute());
    } catch (error) {
      this.setStatus('error', errorMessage(error, 'Unable to save document.'));
    } finally {
      this.saving.set(false);
    }
  }

  private loadRecord(): void {
    const orgId = this.organizationId();
    const contactId = this.contactId();
    const id = this.primaryId();
    if (!orgId || !id) return;
    const type = this.editType();
    if (type === 'email' && this.emailMode() === 2) return;
    const request =
      type === 'contact'
        ? this.crm.getContact(orgId, id)
        : type === 'group'
          ? this.crm.getGroup(orgId, id)
          : type === 'note'
            ? this.crm.getNote(orgId, contactId, id)
            : type === 'pledge'
              ? this.crm.getPledge(orgId, contactId, id)
              : type === 'document'
                ? this.crm.getDocument(orgId, contactId, id)
                : type === 'fromEmail'
                  ? this.crm.getFromEmail(orgId, id)
                  : type === 'template'
                    ? this.crm.getEmailTemplate(orgId, id)
                    : this.crm.getEmailSchedule(orgId, id);

    this.recordLoading.set(true);
    this.recordLoadError.set(false);
    request
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.recordLoading.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (orgId === this.organizationId()) this.patchRecord(response);
        },
        error: (error: unknown) => {
          if (orgId !== this.organizationId()) return;
          this.recordLoadError.set(true);
          this.setStatus(
            'error',
            errorMessage(
              error,
              `Unable to load ${this.title().toLowerCase()}. Reload before saving.`,
            ),
          );
        },
      });
  }

  reloadContactChoices(): void {
    if (this.contactChoicesLoading()) return;
    const organizationId = this.organizationId();
    if (!organizationId) return;
    this.contactChoicesLoading.set(true);
    this.contactChoicesError.set('');
    this.crm
      .getContacts(organizationId)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.contactChoicesLoading.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (organizationId !== this.organizationId()) return;
          this.contactOptions.set(
            toOptions(
              response,
              ['contacts', 'crm_contacts'],
              ['contact_id', 'donor_contact_id', 'id'],
            ),
          );
        },
        error: () => {
          if (organizationId === this.organizationId())
            this.contactChoicesError.set(
              'Available contacts could not be loaded. Retry loading contacts. Your group selection is preserved.',
            );
        },
      });
  }

  private loadLookups(): void {
    const orgId = this.organizationId();
    if (!orgId) return;
    this.crm.getGroups(orgId).subscribe({
      next: (response) =>
        this.groupOptions.set(
          toOptions(
            response,
            ['contactgroups', 'contact_groups', 'groups'],
            ['contact_group_id', 'id'],
          ),
        ),
    });
    this.reloadContactChoices();
    this.campaigns.getCampaigns(orgId).subscribe({
      next: (response) =>
        this.campaignOptions.set(
          toOptions(response, ['campaigns'], ['qrcode_id', 'campaign_id', 'id']),
        ),
    });
    this.crm.getFromEmails(orgId).subscribe({
      next: (response) =>
        this.fromEmailOptions.set(
          toOptions(
            response,
            ['email_addresses', 'addresses', 'emails'],
            ['email_address_id', 'address_id', 'id'],
          ),
        ),
    });
    this.crm.getEmailTemplates(orgId).subscribe({
      next: (response) => {
        this.templateOptions.set(
          toOptions(
            response,
            ['email_templates', 'templates'],
            ['email_template_id', 'emailtemplateid', 'id'],
          ).map((template) => ({
            ...template,
            template_group:
              template['organization_id'] === '00000000-0000-0000-0000-000000000000'
                ? 'Default'
                : 'Customized',
          })),
        );
        this.restoreEmailTriggers();
        if (this.editType() === 'email' && this.form.controls.email_template_id.value)
          this.selectEmailTemplate(true);
      },
    });
  }

  private patchRecord(response: unknown): void {
    const record = objectFromApi<Record<string, unknown>>(
      response,
      'donor_contact',
      'contact',
      'contact_group',
      'note',
      'pledge',
      'document',
      'email',
      'email_template',
      'template',
      'schedule',
      'schedule_notification',
    );
    if (this.editType() === 'template') {
      this.loadedTemplate = record;
      this.flyerImageData = '';
      this.flyerImageUrl.set(stringValue(record['flyer_image_url']));
      const section = record['action_section'] as Record<string, unknown> | undefined;
      this.callToActionForm.controls.title.setValue(stringValue(section?.['title']));
      this.callToActionForm.controls.actions.clear();
      if (Array.isArray(section?.['actions'])) {
        for (const action of section['actions']) {
          if (action && typeof action === 'object')
            this.callToActionForm.controls.actions.push(
              createTemplateAction(action, record['template_type'] === 'flyer'),
            );
        }
      }
    }
    if (this.editType() === 'group') {
      this.loadedGroup = record;
      this.groupRecordLoaded = true;
    }
    if (this.editType() === 'fromEmail') {
      this.form.controls.from_email_address.setValue(stringValue(record['email_address']));
      this.senderStatus.set(stringValue(record['status_state']).toLowerCase());
    }
    this.form.patchValue({
      ...record,
      address: stringValue(record['address_line_1'] ?? record['address']),
      address2: stringValue(record['address_line_2'] ?? record['address2']),
      postalcode: stringValue(record['postal_code'] ?? record['postalcode']),
      contacttype: stringValue(record['contact_type'] ?? record['contacttype']),
      contactowner: stringValue(record['contact_owner'] ?? record['contactowner']),
      marritalstatus: stringValue(record['marrital_status'] ?? record['marritalstatus']),
      preferredcontact: stringValue(record['preferred_contact'] ?? record['preferredcontact']),
      body:
        this.editType() === 'template'
          ? sanitizeTemplateBody(record['message'] ?? record['body'])
          : stringValue(record['message'] ?? record['body']),
      resource_id: stringValue(record['resource_id']).trim(),
      email_type: stringValue(record['email_type'] || 'schedule').toLowerCase(),
      template_type: stringValue(record['template_type'] || 'custom').toLowerCase(),
      title: stringValue(record['title'] ?? record['name']),
      description: stringValue(record['description'] ?? record['note']),
      contactgroup: this.contactGroupsLoaded
        ? [...this.previousGroupIds]
        : valueArray(record['contactgroup'] ?? record['contact_group_ids'] ?? record['groups']),
      contacts:
        this.editType() === 'group'
          ? this.form.controls.contacts.value
          : valueArray(record['contacts'] ?? record['contact_ids']),
      contact_group_ids: valueArray(record['contact_group_ids'] ?? record['groups']),
      emailoptin: boolValue(
        record['emailoptin'] ?? record['email_optin'] ?? record['email_opt_in'],
        true,
      ),
      phoneoptin: boolValue(
        record['phoneoptin'] ?? record['phone_optin'] ?? record['phone_opt_in'],
        true,
      ),
      mailoptin: boolValue(
        record['mailoptin'] ?? record['mail_optin'] ?? record['mail_opt_in'],
        true,
      ),
      due_date: dateValue(record['due_date'] ?? record['date']),
      dob: dateValue(record['dob']),
      notify_date: dateValue(record['notify_date']),
    });
    if (this.editType() === 'email') {
      this.savedEmailAssociation = {
        templateId: stringValue(record['template_id']),
        eventId: stringValue(record['event_id']),
      };
      this.form.patchValue({
        email_template_id: stringValue(record['template_id']),
        email_event_id: stringValue(record['event_id']),
        from_email_address_id: stringValue(record['from_address_id']),
        email_group_type: stringValue(record['group_type'] || 'managed'),
      });
      this.loadEmailGroups(true);
      if (this.templateOptions().length) this.selectEmailTemplate(true);
    }
  }

  private payload(): Record<string, unknown> {
    const value = this.form.getRawValue();
    if (this.editType() === 'fromEmail') {
      return {
        organization_id: this.organizationId(),
        ...(this.isEdit()
          ? { account_id: this.organizationId(), address_id: this.primaryId() }
          : {}),
        email_info: {
          organization_id: this.organizationId(),
          email_address: stringValue(value.from_email_address).trim(),
          first_name: stringValue(value.first_name).trim(),
          last_name: stringValue(value.last_name).trim(),
          title: stringValue(value.title).trim(),
        },
      };
    }
    if (this.editType() === 'template')
      return {
        ...marketingTemplatePayload(value),
        ...(!this.isEdit() && this.loadedTemplate['event_type']
          ? { event_type: this.loadedTemplate['event_type'] }
          : {}),
        ...(value.template_type === 'flyer'
          ? {
              message: '',
              flyer_image: this.flyerImageData,
              flyer_image_url: '',
            }
          : {}),
        action_section: this.callToActionForm.getRawValue(),
      };
    if (this.editType() === 'note') return { title: value.title, note: value.description };
    if (this.editType() === 'document')
      return {
        name: value.title,
        description: value.description,
        doc: this.selectedFileName(),
      };
    if (this.editType() === 'payment')
      return {
        campaign_id: value.campaign_id,
        date: value.due_date,
        amount: value.pledge_amount,
        donation_amount: value.donation_amount,
      };
    return value;
  }

  onTemplateEditorAction(event: ActionBeginEventArgs & { type?: string }): void {
    const type = event.originalEvent?.type ?? event.type;
    if (type === 'drop' || type === 'dragstart') event.cancel = true;
  }

  private primaryId(): string {
    return (
      this.route.snapshot.paramMap.get('contactid') ??
      this.route.snapshot.paramMap.get('contact_group_id') ??
      this.route.snapshot.paramMap.get('donor_contact_note_id') ??
      this.route.snapshot.paramMap.get('donor_pledge_id') ??
      this.route.snapshot.paramMap.get('donor_contact_document_id') ??
      this.route.snapshot.paramMap.get('address_id') ??
      this.route.snapshot.paramMap.get('emailtemplateid') ??
      this.route.snapshot.paramMap.get('id') ??
      ''
    );
  }

  contactId(): string {
    return (
      this.route.snapshot.paramMap.get('contact_id') ??
      this.route.snapshot.paramMap.get('contactid') ??
      ''
    );
  }

  private pledgeId(): string {
    return this.route.snapshot.paramMap.get('donor_pledge_id') ?? '';
  }

  organizationHomeUrl(): string {
    return `${appEnvironment.campaignSiteUrl}/campaign?organizationid=${encodeURIComponent(this.organizationId())}`;
  }
  private organizationId(): string {
    if (this.route.snapshot.data['platformMarketingSender']) {
      return stringValue(this.route.snapshot.data['platformCrmOrganizationId']);
    }
    const session = this.sessions.session();
    return stringValue(this.support ? this.support.organizationId : organizationIdFor(session));
  }

  private setStatus(type: 'info' | 'error', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}

function isCrmEditType(value: unknown): value is CrmEditType {
  return (
    value === 'contact' ||
    value === 'group' ||
    value === 'note' ||
    value === 'pledge' ||
    value === 'document' ||
    value === 'fromEmail' ||
    value === 'template' ||
    value === 'email' ||
    value === 'payment'
  );
}

function createTemplateAction(value: Record<string, unknown> = {}, flyer = false) {
  const required = [Validators.required, Validators.pattern(/\S/)];
  const trackable = value['trackable'] === true;
  return new FormGroup({
    name: new FormControl(stringValue(value['name']), {
      nonNullable: true,
      validators: required,
    }),
    description: new FormControl(stringValue(value['description']), {
      nonNullable: true,
      validators: flyer ? [] : required,
    }),
    action_label: new FormControl(stringValue(value['action_label']), {
      nonNullable: true,
      validators: required,
    }),
    action_url: new FormControl(stringValue(value['action_url']), {
      nonNullable: true,
      validators: required,
    }),
    action_id: new FormControl(stringValue(value['action_id']), {
      nonNullable: true,
      validators: trackable ? required : [],
    }),
    trackable: new FormControl(trackable, { nonNullable: true }),
  });
}

function toOptions(
  response: unknown,
  keys: string[],
  idKeys: string[],
): readonly Record<string, unknown>[] {
  return arrayFromApi<Record<string, unknown>>(response, ...keys).map((row) => ({
    ...row,
    id: crmId(row, ...idKeys),
    name: optionName(row),
  }));
}

function optionName(row: Record<string, unknown>): string {
  const explicitName = stringValue(row['name']);
  if (explicitName) return explicitName;
  const personName = `${stringValue(row['first_name'])} ${stringValue(row['last_name'])}`.trim();
  if (personName) return personName;
  return stringValue(
    row['email_address'] ?? row['email'] ?? row['subject'] ?? row['from_email_address'],
  );
}

function valueArray(value: unknown): string[] {
  if (Array.isArray(value))
    return value
      .map((item) =>
        typeof item === 'object' && item !== null
          ? crmId(item as Record<string, unknown>, 'id', 'contact_group_id', 'contact_id')
          : stringValue(item),
      )
      .filter(Boolean);
  if (value === undefined || value === null || value === '') return [];
  return [stringValue(value)];
}

function dateValue(value: unknown): Date | null {
  if (!value) return null;
  const calendarDate = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(stringValue(value));
  if (calendarDate)
    return new Date(Number(calendarDate[1]), Number(calendarDate[2]) - 1, Number(calendarDate[3]));
  const date = new Date(stringValue(value));
  return Number.isNaN(date.getTime()) ? null : date;
}

function boolValue(value: unknown, fallback: boolean): boolean {
  if (typeof value === 'boolean') return value;
  if (value === 1 || value === '1' || value === 'true') return true;
  if (value === 0 || value === '0' || value === 'false') return false;
  return fallback;
}
