import { EmailContentPreviewComponent } from '../../shared/email-builder/email-content-preview.component';
import { EmailFormatSelectorComponent } from '../../shared/email-builder/email-format-selector.component';
import { EmailMessageDetailsComponent } from '../../shared/email-builder/email-message-details.component';
import { EmailReviewSummaryComponent } from '../../shared/email-builder/email-review-summary.component';
import { EmailWorkflowActionsComponent } from '../../shared/email-builder/email-workflow-actions.component';
import { contactBirthDate, contactBirthDatePayload } from './contact-birth-date';
import { EmailRecipientPanelComponent } from '../../shared/email-builder/email-recipient-panel.component';
import { EmailStartingPointsComponent, EMAIL_CREATION_OPTIONS } from '../../shared/email-builder/email-starting-points.component';
import { EmailWorkflowProgressComponent, EMAIL_WORKFLOW_STEPS } from '../../shared/email-builder/email-workflow-progress.component';
import { revealCrmError } from '../../shared/ui/crm-error-experience.directive';
import { CrmFieldErrorDirective } from '../../shared/forms/crm-field-error.directive';
import { EmailFundraiserSummaryComponent } from '../../shared/email-builder/email-fundraiser-summary.component';
import { FeaturedResourceConfiguration, restoreFeaturedConfiguration, applyFeaturedResource, reconcileFeaturedResources, campaignSections, fundraiserSectionLabels, fundraiserMismatch } from '../../shared/email-builder/email-featured-resource';
import { organizationScheduleError } from '../../shared/ui/organization-schedule';
import { EmailAiAssistantComponent, EmailProposalApplication } from '../../shared/email-builder/email-ai-assistant.component';
import { EmailTemplateLibraryComponent } from '../../shared/email-builder/email-template-library.component';
import { ImportedEmailEditorComponent } from '../../shared/email-builder/imported-email-editor.component';
import { EmailHtmlImportComponent, AcceptedEmailImport } from '../../shared/email-builder/email-html-import.component';
import { assertApiSuccess, isApiRejection } from '../../core/api/api-response';
import { OperationsAccessService } from '../../core/auth/operations-access.service';
import { legacyEmailDocument } from '../../shared/email-builder/legacy-email';
import { EmailPreviewPipe } from '../../shared/ui/email-preview.pipe';
import { RichTextThemeDirective } from '../../shared/ui/rich-text-theme.directive';
import { createTemplateAction, selectTemplateAction } from './crm-template-action';
import { CrmTemplateActionFieldsComponent } from './crm-template-action-fields.component';
import { EmailDraftRecovery, RecoveredEmailDraft } from '../../shared/email-builder/email-draft-recovery';
import { EmailResourceCatalogService } from '../../shared/email-builder/email-resource-catalog.service';
import { EmailLibraryDesign, EMAIL_DESIGN_CATEGORIES, EMAIL_DESIGN_STYLES, libraryDesigns } from '../../shared/email-builder/email-design-library';
import { EmailDraftAutosave, EmailSaveState } from '../../shared/email-builder/email-draft-autosave';
import { EmailBuilderComponent } from '../../shared/email-builder/email-builder.component';
import { allEmailBlocks, emailBlockLabel, EMAIL_RESOURCE_KINDS, EmailDocument, EmailBlock, EmailResourceOption, blankEmail, validateEmail } from '../../shared/email-builder/email-document';
import { appEnvironment, emailBuilderEnabledForOrganization } from '../../core/config/app-environment';
import { CRM_SUPPORT_CONTEXT } from '../../core/auth/crm-support-context';
import { CrmFeedbackComponent } from './crm-feedback.component';
import { DecimalPipe } from '@angular/common';
import { CrmOutreachService } from './crm-outreach.service';
import { BulkContactPickerComponent } from '../../shared/contacts/bulk-contact-picker.component';
import { stringValue } from '../../shared/forms/value-conversion';
import { topLevelErrorMessage as errorMessage, validationErrorMessage } from '../../core/api/api-error';
import { CrmGuideComponent } from './crm-guide.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { firstValueFrom, Subscription, finalize, from, switchMap, timeout, map } from 'rxjs';
import { AssetDownloadService } from '../../shared/downloads/asset-download.service';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';

import { Component, DestroyRef, HostListener, OnInit, ViewChild, computed, effect, inject, signal } from '@angular/core';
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
import { ButtonModule, CheckBoxModule, RadioButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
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
import {
  CRM_SIDEBAR_SECTIONS,
  CrmSidebarSection,
  crmSidebarItemOrder,
  crmSidebarSectionLabel,
} from './crm-sidebar-sections';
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

interface CrmEditMenuItem {
  readonly id: 'contact' | 'group' | 'email' | 'template';
  readonly label: string;
  readonly route: string;
  readonly icon: string;
  readonly section: CrmSidebarSection;
}

@Component({
  host: { 'data-crm-error-scope': '' },
  selector: 'app-crm-edit-page',
  imports: [EmailContentPreviewComponent, EmailFormatSelectorComponent, EmailRecipientPanelComponent, EmailMessageDetailsComponent, EmailReviewSummaryComponent, EmailWorkflowActionsComponent, EmailStartingPointsComponent, EmailWorkflowProgressComponent, CrmFieldErrorDirective, EmailFundraiserSummaryComponent, EmailAiAssistantComponent,
    EmailPreviewPipe, EmailTemplateLibraryComponent,
    RichTextThemeDirective,
    EmailBuilderComponent, EmailHtmlImportComponent, ImportedEmailEditorComponent,
    CrmTemplateActionFieldsComponent,
    DecimalPipe,
    CrmFeedbackComponent,
    BulkContactPickerComponent,
    CrmGuideComponent,
    DialogModule,
    AccountWorkspaceHeaderComponent,
    FilePickerComponent,
    ButtonModule, CheckBoxModule, RadioButtonModule,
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
  ],
  templateUrl: './crm-edit.page.html',
  styleUrl: './crm-edit.page.css',
  providers: [ToolbarService, LinkService, ImageService, HtmlEditorService],
})
export class CrmEditPage implements OnInit {
  readonly emailDeliverability = signal<Record<string, unknown> | null>(null);
  readonly emailSuppressionReason = computed(() => String(this.emailDeliverability()?.['SuppressionReason'] ?? this.emailDeliverability()?.['suppressionReason'] ?? ''));
  readonly emailDeliveryLabel = computed(() => {
    const result = this.emailDeliverability();
    if (!result) return 'Not available';
    const reason = this.emailSuppressionReason();
    if (reason === 'spam_complaint' || reason === 'complaint') return 'Spam Complaint';
    if (reason === 'hard_bounce') return 'Hard Bounced';
    if (reason === 'unsubscribe' || reason === 'unsubscribed') return 'Unsubscribed';
    return (result['IsAllowed'] ?? result['isAllowed']) === true ? 'No active suppression' : 'Suppressed';
  });

  private readonly operationsAccess = inject(OperationsAccessService);
  readonly support = inject(CRM_SUPPORT_CONTEXT, { optional: true });
  readonly nonprofitEditor = computed(() => !this.support
    && ['organization', 'staff'].includes(this.sessions.session()?.accountType || '')
    && !(this.operationsAccess.allowed()
      && (this.operationsAccess.canDelegate() || this.operationsAccess.access().is_platform_operator)));

  readonly crmPath = (path: string): string => this.support?.path(path) ?? path;

  private readonly destroyRef = inject(DestroyRef);
  @ViewChild(EmailWorkflowProgressComponent) private sendWorkflowHeading?: EmailWorkflowProgressComponent;
  @ViewChild('sendEmailBuilder') private sendEmailBuilder?: EmailBuilderComponent;
  @ViewChild('templateBodyEditor')
  private templateBodyEditor?: RichTextEditorComponent;
  readonly templateColors = {
    mode: 'Palette' as const,
    modeSwitcher: true,
    columns: 8,
    colorCode: {
      Custom: [
        '', '#000000', '#434343', '#666666', '#999999', '#cccccc', '#eeeeee', '#ffffff',
        '#ff0000', '#ff8000', '#ffff00', '#008000', '#008080', '#0000ff', '#542488', '#c2185b',
        '#ffcdd2', '#ffe0b2', '#fff9c4', '#c8e6c9', '#b2dfdb', '#bbdefb', '#e1bee7', '#f8bbd0',
        '#c62828', '#e65100', '#f9a825', '#2e7d32', '#00695c', '#1565c0', '#7b1fa2', '#880e4f',
      ],
    },
  };

  readonly templateToolbar: ToolbarSettingsModel = {
    items: [
      'Undo',
      'Redo',
      '|',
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
  private readonly emailResourceCatalog = inject(EmailResourceCatalogService);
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
    { id: 'all', name: 'All contacts' },
    { id: 'managed', name: 'Specific contact groups' },
    { id: 'individual', name: 'Individual Contacts' },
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
  readonly startWithAi = signal(false);
  readonly visualWorkspaceOpen = signal(true);
  readonly editorDocument = signal<EmailDocument | null>(null);
  readonly emailResources = signal<EmailResourceOption[]>([]);
  readonly emailResourcesLoading = signal(false);
  readonly emailResourcesError = signal('');
  private readonly emailResourceRequests = new Set<string>();
  private readonly emailResourceLoaded = new Set<string>();
  async loadEmailResources(kind: string): Promise<void> {
    const organizationId = this.organizationId();
    const key = organizationId + ':' + kind;
    if (!organizationId || this.emailResourceRequests.has(key) || this.emailResourceLoaded.has(key)) return;
    if (kind === 'campaign' && this.editType() === 'email') {
      await this.searchFundraisers();
      if (!this.fundraiserError()) this.emailResourceLoaded.add(key);
      return;
    }
    const request = this.emailResourceCatalog.load(organizationId, kind);
    this.emailResourceRequests.add(key);
    this.emailResourcesLoading.set(true);
    this.emailResourcesError.set('');
    try {
      const response = await firstValueFrom(request.pipe(timeout(30000), takeUntilDestroyed(this.destroyRef)));
      if (this.organizationId() !== organizationId) return;
      const options = response;
      this.emailResources.update(rows => [...rows.filter(row => row.kind !== kind), ...options]);
      this.emailResourceLoaded.add(key);
    } catch {
      if (this.organizationId() === organizationId) this.emailResourcesError.set('Resources could not be loaded. Select the block again to retry.');
    } finally {
      this.emailResourceRequests.delete(key);
      this.emailResourcesLoading.set(this.emailResourceRequests.size > 0);
    }
  }
  readonly editorLoadError = signal('');
  readonly emailSaveState = signal<EmailSaveState | null>(null);
  private emailAutosave: EmailDraftAutosave<Record<string, unknown>> | null = null;

  readonly recoveredEmailDraft = signal<RecoveredEmailDraft | null>(null);
  readonly emailRecoveryError = signal('');
  private emailRecovery: EmailDraftRecovery | null = null;
  private emailRecoveryContext = '';

  private currentEmailRecoveryContext(): string {
    return JSON.stringify([this.sessions.session()?.accountId, this.organizationId(), this.primaryId()]);
  }

  get canRestoreEmailDraft(): boolean {
    return !!this.recoveredEmailDraft() && this.recoveredEmailDraft()!.revision === Number(this.loadedTemplate['editor_revision'] || 0)
      && this.emailRecoveryContext === this.currentEmailRecoveryContext() && this.builderEnabled();
  }

  discardRecoveredEmailDraft(): void {
    if (this.emailRecoveryContext !== this.currentEmailRecoveryContext()) return;
    try {
      this.emailRecovery?.clear();
      this.recoveredEmailDraft.set(null);
      this.emailRecoveryError.set('');
    } catch { this.emailRecoveryError.set('The browser could not remove this recovery copy.'); }
  }

  restoreEmailDraft(): void {
    const recovered = this.recoveredEmailDraft();
    if (!recovered || !this.canRestoreEmailDraft) return;
    try {
      const document = JSON.parse(String(recovered.payload['editor_json'])) as EmailDocument;
      const error = validateEmail(document, { allowUnboundResources: this.nonprofitEditor() });
      if (error) throw new Error(error);
      const value = recovered.payload;
      const section = value['action_section'] as Record<string, unknown> | undefined;
      const actions = Array.isArray(section?.['actions']) ? section['actions'] : [];
      if (actions.length > 30) throw new Error('Too many recovered actions.');
      const restoredActions = actions.map(action => createTemplateAction(action, false));
      this.form.patchValue({
        name: stringValue(value['name']), subject: stringValue(value['subject']), description: stringValue(value['description']),
        show_organization_header: value['hide_top_banner'] !== true,
        email_type: stringValue(value['email_type']), template_type_id: stringValue(value['template_type_id']), tokens: stringValue(value['tokens']),
      }, { emitEvent: false });
      this.callToActionForm.controls.title.setValue(stringValue(section?.['title']), { emitEvent: false });
      this.callToActionForm.controls.actions.clear({ emitEvent: false });
      for (const action of restoredActions) this.callToActionForm.controls.actions.push(action, { emitEvent: false });
      this.editorCategory.set(stringValue(value['editor_category']) || 'general-outreach');
      this.editorCreationSource = stringValue(value['editor_source']) || 'manual';
      this.recoveredEmailDraft.set(null);
      this.emailRecoveryError.set('');
      this.changeEmailDocument(document);
      this.updateEmailAutosave();
    } catch (error) { this.emailRecoveryError.set(errorMessage(error, 'Download the recovery copy to preserve it before discarding.')); }
  }

  downloadRecoveredEmailDraft(): void {
    const draft = this.recoveredEmailDraft();
    if (!draft || this.emailRecoveryContext !== this.currentEmailRecoveryContext()) return;
    const url = URL.createObjectURL(new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'email-draft-recovery.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private emailDraftPayload(): Record<string, unknown> {
    const payload = this.payload();
    delete payload['editor_revision'];
    return payload;
  }

  private initializeEmailAutosave(): void {
    this.emailAutosave?.dispose();
    this.emailAutosave = null;
    this.emailSaveState.set(null);
    this.emailRecovery = null;
    this.recoveredEmailDraft.set(null);
    this.emailRecoveryError.set('');
    if (!this.editorDocument() || !this.isEdit() || !this.builderEnabled() || this.loadedTemplate['editor_status'] === 'archived') return;
    const organization = this.organizationId();
    const actor = this.sessions.session()?.accountId;
    const id = this.primaryId();
    this.emailRecoveryContext = this.currentEmailRecoveryContext();
    try {
      this.emailRecovery = new EmailDraftRecovery(sessionStorage, actor || '', organization, id);
      this.recoveredEmailDraft.set(this.emailRecovery.read());
    } catch { this.emailRecoveryError.set('Browser recovery is unavailable. Keep this page open until saving is confirmed.'); }
    this.emailAutosave = new EmailDraftAutosave(this.emailDraftPayload(), Number(this.loadedTemplate['editor_revision'] || 0),
      async (payload, revision) => {
        if (organization !== this.organizationId() || actor !== this.sessions.session()?.accountId || id !== this.primaryId())
          throw new Error('The editing context changed. Reopen this template before saving.');
        try { assertApiSuccess(await firstValueFrom(this.crm.updateEmailTemplate(organization, id, { ...payload, editor_revision: revision }))); }
        catch (error) { throw new Error(errorMessage(error, 'Unable to save. Your local changes are retained. Reload and compare if another editor saved this template.')); }
      },
      state => {
        this.emailSaveState.set(state);
        this.loadedTemplate['editor_revision'] = state.revision;
        if (this.emailRecoveryContext === this.currentEmailRecoveryContext() && !this.recoveredEmailDraft()) {
          try {
            if (state.dirty) this.emailRecovery?.write(this.emailDraftPayload(), state.revision);
            else this.emailRecovery?.clear();
          } catch { this.emailRecoveryError.set('Browser recovery failed. Keep this page open until saving is confirmed.'); }
        }
        if (!state.dirty && !state.error) this.form.markAsPristine();
      },
      payload => {
        if (this.form.invalid || (!this.editorDocument() && this.callToActionForm.invalid)) return 'Complete the required fields before saving.';
        if (this.form.controls.template_type.value !== 'custom' || this.form.controls.resource_id.value)
          return 'Structured emails must remain custom templates without a linked newsletter.';
        try {
          const document = JSON.parse(String(payload['editor_json'])) as EmailDocument;
          return validateEmail(document, { allowUnboundResources: this.nonprofitEditor() }) || (!document.blocks.length ? 'Add at least one block.' : null);
        } catch { return 'Invalid structured email document.'; }
      });
  }

  private updateEmailAutosave(): void {
    if (!this.recoveredEmailDraft() && this.editorDocument() && this.emailAutosave) this.emailAutosave.change(this.emailDraftPayload());
  }

  saveFromVisualWorkspace(): void {
    if (this.saving()) return;
    if (this.recordLoading()) return this.setStatus('error', 'Wait for the template to finish loading before saving.');
    if (this.recordLoadError()) return this.setStatus('error', 'The template could not be loaded. Reload it before saving.');
    if (!this.nonprofitEditor()) this.visualWorkspaceOpen.set(false);
    this.setStatus('info', '');
    this.save();
  }

  private async saveStructuredDraft(): Promise<void> {
    if (!this.emailAutosave) return;
    if (this.recoveredEmailDraft()) {
      this.emailRecoveryError.set('Restore or discard the recovery copy before saving.');
      return;
    }
    this.saving.set(true);
    this.updateEmailAutosave();
    try {
      if (this.nonprofitEditor()) {
        const name = (this.form.controls.name.value || '').trim();
        if (!name) throw new Error('Enter a name for your template before saving.');
        const response = assertApiSuccess(await firstValueFrom(this.crm.getEmailTemplates(this.organizationId())));
        const templates = arrayFromApi<Record<string, unknown>>(response, 'templates', 'email_templates');
        const reservedName = templates.some(template =>
          template['organization_id'] === '00000000-0000-0000-0000-000000000000' &&
          String(template['template_kind'] || (template['editor_json'] ? 'composed' : 'content')) !== 'content' &&
          String(template['name'] || '').trim().toLowerCase() === name.toLowerCase());
        if (reservedName) throw new Error('This name belongs to a platform designed template. Please enter a different name for your copy.');
        this.form.controls.name.setValue(name);
        this.updateEmailAutosave();
      }
      await this.emailAutosave.flush();
      this.form.markAsPristine();
      void this.router.navigate(this.backRoute());
    } catch (error) { this.setStatus('error', errorMessage(error, 'Unable to finish saving this template. Your changes remain in the editor.')); }
    finally { this.saving.set(false); }
  }

  canLeaveEmailBuilder(): boolean | Promise<boolean> {
    if (this.editType() === 'email' && (this.form.dirty || this.sendContent.dirty)) return confirmAction('Leave with unsaved email changes? Save Draft to keep this email.', { cssClass: 'platform-dialog-accent-header' });
    if (!this.editorDocument() || (!this.form.dirty && !this.emailAutosave?.dirty)) return true;
    return confirmAction('Leave with unsaved email changes? Keep this page open to save or copy your draft.', { cssClass: 'platform-dialog-accent-header' });
  }

  @HostListener('window:beforeunload', ['$event'])
  protectEmailDraft(event: BeforeUnloadEvent): void {
    if (this.editType() === 'email' && (this.form.dirty || this.sendContent.dirty) || this.editorDocument() && (this.form.dirty || this.emailAutosave?.dirty)) {
      event.preventDefault();
      event.returnValue = '';
    }
  }
  readonly mediaEnabled = computed(() => appEnvironment.emailMediaOrganizations?.includes(this.organizationId()) === true);
  readonly builderEnabled = computed(() => this.support?.canCreateTemplates === true || emailBuilderEnabledForOrganization(this.organizationId()));

  readonly templateStartOpen = signal(false);
  readonly templatePresets = signal<readonly EmailLibraryDesign[]>([]);
  readonly presetCategories = ['All categories', ...Object.values(EMAIL_DESIGN_CATEGORIES)];
  readonly presetStyles = ['All styles', ...EMAIL_DESIGN_STYLES];
  readonly galleryLoading = signal(false);
  readonly galleryError = signal('');
  readonly presetThumbnails = signal<Record<string, string>>({});
  presetCategory = 'All categories';
  presetStyle = 'All styles';
  presetSearch = '';
  private galleryOrganization = '';

  presetCategoryFor(preset: EmailLibraryDesign): string {
    return EMAIL_DESIGN_CATEGORIES[preset.category] || preset.category;
  }

  get visiblePresets(): readonly EmailLibraryDesign[] {
    const search = this.presetSearch.trim().toLowerCase();
    return this.templatePresets().filter(preset =>
      (this.presetCategory === 'All categories' || this.presetCategoryFor(preset) === this.presetCategory) &&
      (this.presetStyle === 'All styles' || preset.style === this.presetStyle) &&
      (!search || [preset.name, preset.description, preset.style, this.presetCategoryFor(preset)].join(' ').toLowerCase().includes(search)));
  }

  async openTemplateGallery(): Promise<void> {
    this.templateStartOpen.set(true);
    const organization = this.organizationId();
    if (!organization || (this.galleryLoading() && this.galleryOrganization === organization)) return;
    if (this.galleryOrganization === organization && this.templatePresets().length) return;
    this.galleryOrganization = organization;
    this.templatePresets.set([]);
    this.presetThumbnails.set({});
    this.galleryLoading.set(true);
    this.galleryError.set('');
    try {
      const response = await firstValueFrom(this.crm.getEmailTemplates(organization));
      if (organization !== this.organizationId()) return;
      const designs = libraryDesigns(arrayFromApi<Record<string, unknown>>(response, 'templates', 'email_templates'));
      this.templatePresets.set(designs);
      if (!designs.length) this.galleryError.set('No system designs are available. Check that the design catalog backend has been deployed.');
      // Bound concurrency keeps the existing preview API responsive. Samples never enter the editor document.
      const pending = [...designs];
      const renderNext = async (): Promise<void> => {
        while (pending.length && organization === this.organizationId()) {
          const design = pending.shift()!;
          try {
            const result = await firstValueFrom(this.crm.previewEmailTemplateHtml(organization, { design_preview_id: design.id, owner_account_id: organization }));
            const preview = objectFromApi<Record<string, unknown>>(result);
            if (organization === this.organizationId() && typeof preview['template_html'] === 'string') {
              const html = preview['template_html'].replaceAll('[ACTIONS]', '');
              this.presetThumbnails.update(current => ({ ...current, [design.id]: html }));
            }
          } catch { /* The Preview action can retry a failed thumbnail independently. */ }
        }
      };
      await Promise.all([renderNext(), renderNext(), renderNext()]);
    } catch {
      this.galleryError.set('Unable to load the design library. Please try again.');
    } finally {
      if (this.galleryOrganization === organization) this.galleryLoading.set(false);
    }
  }

  previewPreset(preset: EmailLibraryDesign): void {
    this.previewTemplate({ design_preview_id: preset.id, hide_top_banner: false, template_type: 'custom', message: '' });
  }
  readonly htmlImportOpen = signal(false);
  readonly sendHtmlImportOpen = signal(false);
  readonly saveTemplateFieldsOpen = signal(false);
  readonly sendUsesDesignedEditor = computed(() => !!this.sendDocument() || !!this.sendTemplate()?.['import_source']);
  readonly canStartSendImport = computed(() => {
    const capabilities = this.sendDraftCapabilities();
    return this.sendCreationChoice() === 'template' && this.choosingSendTemplate()
      && !this.sendTemplate() && !this.sendDraftId() && this.builderEnabled()
      && capabilities.includes('html-import') && capabilities.includes('blank') && capabilities.includes('blank-designed');
  });

  openSendHtmlImport(): void {
    if (this.composeBusy() || this.savingSendDraft() || !this.sendDraftCapabilities().includes('html-import')) return;
    if (!this.sendUsesDesignedEditor() && !this.canStartSendImport()) return;
    this.sendHtmlImportOpen.set(true);
  }
  readonly acceptSendHtmlImport = async (value: AcceptedEmailImport): Promise<boolean> => {
    if (this.composeBusy() || this.savingSendDraft()) return false;
    // Wait for acceptance before allocating the designed draft required by import-html.
    const starting = this.canStartSendImport();
    if (starting) {
      await this.createBlankSendEmail(false, 'designed');
      if (this.composeError() || !this.sendDraftId() || !this.sendDocument()) {
        throw new Error(this.composeError() || 'Unable to start the designed email. Please retry.');
      }
    }
    if (!this.sendUsesDesignedEditor()) return false;
    this.composeBusy.set(true);
    try {
      if (!starting && (this.sendContent.controls.message.value.trim() || this.sendDocument()?.blocks.length) && !await confirmAction(
        'Importing this design will replace the current email content. Your other email settings will be preserved.',
        { title: 'Replace existing email content?', confirm: 'Replace Content', cssClass: 'platform-dialog-accent-header' })) return false;
      if (!starting && !await this.saveSendDraft({ background: true })) throw new Error(this.composeError() || 'Save your draft before importing.');
      const result = await this.composeRequest({ action: 'import-html', draft_id: this.sendDraftId(), revision: this.sendDraftRevision, session_id: value.sessionId, category: value.category });
      const template = result['template'] as Record<string, unknown>;
      if (!template || !result['revision']) throw new Error('The import result was incomplete. Reopen the draft to check its saved content.');
      this.sendDraftRevision = stringValue(result['revision']);
      this.sendTemplate.set(template); this.sendDocument.set(null);
      this.featuredConfiguration.set({ featuredId: '', assignments: {} });
      this.sendContent.controls.message.setValue(stringValue(template['message']), { emitEvent: false });
      this.sendPreview.set('');
      this.sendLastSavedPayload = JSON.stringify(this.sendDraftPayload());
      this.composeStatus.set('HTML imported. Your email settings have been preserved.');
      return true;
    } finally { this.composeBusy.set(false); }
  };
  readonly importedHtml = signal(false);
  readonly originalImportHtml = signal('');
  readonly originalImportOpen = signal(false);
  async viewOriginalImport(): Promise<void> {
    const organization = this.organizationId();
    try {
      const response = await firstValueFrom(this.crm.previewEmailTemplateHtml(organization, { import: {
        action: 'original', session_id: this.importSessionId, template_id: this.primaryId(),
      } }));
      if (organization !== this.organizationId()) return;
      const original = objectFromApi<Record<string, unknown>>(response);
      this.originalImportHtml.set(String(original['original_html'] || ''));
      this.originalImportOpen.set(true);
    } catch (error) { this.setStatus('error', errorMessage(error, 'The original import snapshot is unavailable.')); }
  }
  importPreviewAssets: Record<string, string> = {};
  private importSessionId = '';
  protected withImportPreviewAssets(html: string): string {
    for (const [placeholder, dataUrl] of Object.entries(this.importPreviewAssets)) html = html.replaceAll(placeholder, dataUrl);
    return html;
  }
  acceptHtmlImport(value: AcceptedEmailImport): void {
    this.importSessionId = value.sessionId;
    this.importPreviewAssets = value.previewAssets;
    this.importedHtml.set(true);
    this.htmlImportOpen.set(false);
    this.editorCategory.set(value.category);
    this.form.patchValue({ name: value.name, body: value.html, template_type: 'custom', resource_id: '', show_organization_header: false });
    this.form.controls.body.setValidators(Validators.required);
    this.form.controls.body.updateValueAndValidity();
    this.editorDocument.set(value.document);
    if (value.document) this.visualWorkspaceOpen.set(true);
    this.form.markAsDirty();
  }
  readonly editorCategory = signal('general-outreach');
  readonly emailCategories = ['general-outreach', 'campaign-appeal', 'donation-thank-you', 'event-invitation', 'event-reminder', 'class-workshop-announcement', 'sponsorship-invitation', 'newsletter', 'welcome-email', 'recurring-donor-engagement'];
  private editorCreationSource = 'manual';
  private convertedFromId = '';
  private async loadVisualCopy(sourceId: string): Promise<void> {
    const organization = this.organizationId();
    try {
      const response = await firstValueFrom(this.crm.getEmailTemplate(organization, sourceId));
      if (organization !== this.organizationId()) return;
      const source = objectFromApi<Record<string, unknown>>(response, 'email_template', 'template');
      const document = legacyEmailDocument(source);
      this.patchRecord({ ...source, email_template_id: '', editor_json: JSON.stringify(document), editor_revision: 0 });
      this.convertedFromId = sourceId;
      this.form.controls.name.setValue(String(source['name'] || 'Email') + ' (visual copy)');
      this.form.controls.template_type.setValue('custom');
      this.changeEmailDocument(document);
      this.visualWorkspaceOpen.set(true);
      this.setStatus('info', 'Review this visual copy before saving. Legacy formatting is simplified; your original template is unchanged.');
    } catch (error) {
      this.setStatus('error', error instanceof Error ? error.message : 'Unable to convert this template.');
    }
  }
  readonly designCopyLoading = signal(false);
  async startPreset(preset: EmailLibraryDesign): Promise<void> {
    if (!this.builderEnabled() || this.isEdit() || this.designCopyLoading()) return;
    const organization = this.organizationId();
    this.designCopyLoading.set(true);
    try {
      const response = await firstValueFrom(this.crm.saveEmailTemplate(organization, { duplicate_from_id: preset.id, name: preset.name + ' (copy)' }));
      if (organization !== this.organizationId()) return;
      const record = objectFromApi<Record<string, unknown>>(response);
      const id = typeof response === 'string' ? response : String(record['email_template_id'] || record['id'] || record['data'] || '');
      if (!/^[a-zA-Z0-9_-]+$/.test(id)) throw new Error('The copy was created but no template ID was returned. Reload the template list.');
      this.templateStartOpen.set(false);
      await this.router.navigate([this.crmPath('/crm/email-templates/edit'), id]);
    } catch (error) {
      this.setStatus('error', error instanceof Error ? error.message : 'Unable to create an organization copy.');
    } finally { this.designCopyLoading.set(false); }
  }
  async publishEmailDesign(): Promise<void> {
    if (!this.isEdit() || !this.editorDocument() || this.form.dirty) {
      this.setStatus('error', 'Save your changes before publishing this template.');
      return;
    }
    try {
      await firstValueFrom(this.crm.updateEmailTemplate(this.organizationId(), this.primaryId(), {
        editor_operation: 'publish', editor_revision: this.loadedTemplate['editor_revision'],
      }));
      this.setStatus('info', 'Published. This template is available to the existing email send workflow.');
      await this.router.navigate(this.backRoute());
    } catch (error) {
      this.setStatus('error', errorMessage(error, 'Unable to publish. Choose real resources and check your content.'));
    }
  }

  startVisualEmail(): void {
    if (!this.builderEnabled() || this.form.controls.body.value?.trim() || this.isEdit() || this.callToActionForm.controls.actions.length) return;
    this.form.controls.template_type.setValue('custom');
    this.editorCreationSource = 'manual';
    this.visualWorkspaceOpen.set(true);
    this.editorDocument.set(blankEmail());
    this.form.controls.body.updateValueAndValidity();
    this.form.markAsDirty();
  }

  changeEmailDocument(document: EmailDocument): void {
    this.editorDocument.set(document);
    // This value supports the existing required-body validation only. The backend renders JSON.
    this.form.controls.body.setValue(allEmailBlocks(document).filter(block => block.type !== 'columns').map(block => block.text || block.alt).join('\n'));
    this.form.markAsDirty();
  }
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
  readonly groupMembersLoading = signal(false);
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
  readonly sidebarSections = CRM_SIDEBAR_SECTIONS;
  readonly sidebarSectionLabel = crmSidebarSectionLabel;
  readonly menu: readonly CrmEditMenuItem[] = [
    {
      id: 'contact',
      label: 'Contacts',
      route: this.crmPath('/crm/contacts'),
      icon: PLATFORM_ICONS.contacts,
      section: 'contacts',
    },
    {
      id: 'group',
      label: 'Contact Groups',
      route: this.crmPath('/crm/contact-groups'),
      icon: PLATFORM_ICONS.contactGroups,
      section: 'contacts',
    },
    {
      id: 'email',
      label: 'Email Marketing',
      route: this.crmPath('/crm/email-marketing'),
      icon: PLATFORM_ICONS.emailMarketing,
      section: 'communications',
    },
    {
      id: 'template',
      label: 'Email Templates',
      route: this.crmPath('/crm/email-templates'),
      icon: PLATFORM_ICONS.emailTemplates,
      section: 'communications',
    },
  ];

  sidebarItems(section: CrmSidebarSection): readonly CrmEditMenuItem[] {
    return this.menu
      .filter((item) => item.section === section)
      .filter((item) => item.id !== 'email' || this.editType() !== 'template' || !this.isEdit()
        || !this.nonprofitEditor())
      .sort((first, second) =>
        crmSidebarItemOrder(section, first.id) - crmSidebarItemOrder(section, second.id),
      );
  }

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
    show_organization_header: [true],
    from_email_address_id: [''],
    email_template_id: [''],
    email_group_type: ['managed'],
    email_event_id: [''],
    email_trigger_template_ids: [[] as string[]],
    contact_group_ids: [[] as string[]], email_contact_ids: [[] as string[]],
    notify_date: [null as Date | null],
    notify_time: [null as Date | null],
  });

  ngOnInit(): void {
    if (!this.support) void this.operationsAccess.refresh();
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.updateEmailAutosave());
    this.callToActionForm.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.updateEmailAutosave());
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.scheduleSendAutosave());
    Object.entries(this.sendContent.controls).filter(([key]) => key !== 'test_address').forEach(([, control]) =>
      control.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.scheduleSendAutosave()));
    this.destroyRef.onDestroy(() => {
      clearTimeout(this.sendAutosaveTimer);
      this.emailAutosave?.dispose();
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
      else this.reloadGroupMembers();
    }
    if (this.editType() === 'contact') {
      for (const key of ['first_name', 'last_name'] as const) {
        // Imported and existing contacts can legitimately have incomplete names.
        this.form.controls[key].setValidators(
          this.isEdit() ? [] : [Validators.required, Validators.pattern(/\S/)],
        );
        this.form.controls[key].updateValueAndValidity();
      }
      this.form.controls.email.setValidators([Validators.required, Validators.email]);
      this.form.controls.email.updateValueAndValidity();
    }
    if (this.editType() === 'email') {
      this.emailOrganizationId = this.organizationId();
      this.emailActorId = this.sessions.session()?.accountId || '';
      const emailType = this.route.snapshot.paramMap.get('type') || this.route.snapshot.queryParamMap.get('type');
      this.emailMode.set(emailType === 'trigger' ? 2 : emailType === 'schedule' ? 1 : 0);
      this.form.controls.email_contact_ids.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.refreshEmailAudience());
      this.form.controls.contact_group_ids.valueChanges
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => this.refreshEmailAudience());
      this.loadEmailGroups();
      void this.initializeSendComposer();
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
    if (this.editType() === 'template' || this.editType() === 'email') {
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
    }
    if (this.editType() === 'template') {
      for (const key of ['name', 'subject'] as const) {
        this.form.controls[key].setValidators([Validators.required, Validators.pattern(/\S/)]);
        this.form.controls[key].updateValueAndValidity();
      }
      this.form.controls.body.setValidators(control => this.editorDocument() ? null : templateBodyRequired(control));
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
    if (this.editType() === 'template' && !this.isEdit() && this.route.snapshot.queryParamMap?.get('editor') === 'import')
      this.htmlImportOpen.set(true);
    this.loadLookups();
    this.loadRecord();
    if (this.editType() === 'template' && !this.isEdit() && this.builderEnabled()) {
      const sourceId = this.route.snapshot.queryParamMap?.get('visual_from_id');
      if (sourceId) void this.loadVisualCopy(sourceId);
      const mode = this.route.snapshot.queryParamMap?.get('editor');
      if (mode === 'gallery') void this.openTemplateGallery();
      if (mode === 'visual' || mode === 'ai') {
        this.startWithAi.set(mode === 'ai');
        this.startVisualEmail();
      }
    }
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
    if (this.editType() === 'email') return this.canLeaveEmailBuilder();
    return !this.support || !this.form.dirty || confirmAction('Discard unsaved CRM changes?', { cssClass: 'platform-dialog-accent-header' });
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
    const template = this.sendTemplate() || this.templateOptions().find(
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
    if ((selectedTemplate?.['import_source'] && !selectedTemplate['editor_json']) || (!selectedTemplate && this.importedHtml() && !this.editorDocument())) {
      this.templatePreviewHtml.set(this.withImportPreviewAssets(String(selectedTemplate ? selectedTemplate['message'] : this.form.controls.body.value)));
      return;
    }
    const actionSection = this.callToActionForm.getRawValue();
    actionSection.actions = this.callToActionForm.controls.actions.controls
      .filter((action) => action.valid)
      .map((action) => action.getRawValue());
    const request: Record<string, unknown> = {
      ...(selectedTemplate?.['design_preview_id'] ? { design_preview_id: selectedTemplate['design_preview_id'] } : {}),
      ...(selectedTemplate?.['editor_json'] ? { editor_json: selectedTemplate['editor_json'] } : !selectedTemplate && this.editorDocument() ? { editor_json: JSON.stringify(this.editorDocument()) } : {}),
      hide_top_banner: selectedTemplate
        ? selectedTemplate['hide_top_banner'] === true
        : !this.form.controls.show_organization_header.value,
      action_section: selectedTemplate
        ? selectedTemplate['action_section'] || { title: '', actions: [] }
        : this.editorDocument()
          ? { title: '', actions: allEmailBlocks(this.editorDocument()!).flatMap(block => block.callToAction ? [block.callToAction] : []) }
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
          // Generic template previews have no sender signature; delivery resolves it separately.
          const html = preview['template_html']
            .replaceAll('[SIGNATURE]', '')
            .replaceAll('[MESSAGE]', message)
            .replaceAll('[ACTIONS]', stringValue(preview['action_html']));
          if (this.importedHtml()) this.templatePreviewHtml.set(this.withImportPreviewAssets(html));
          else this.showInertTemplateHtml(html);
        },
        error: (error) =>
          this.templatePreviewError.set(validationErrorMessage(error,
            'Unable to load the email preview. Your draft has been retained.',
          )),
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
    if (!action || !(await confirmAction('Remove this call to action?', { cssClass: 'platform-dialog-accent-header' }))) return;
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
    if (action) selectTemplateAction(action, this.templateActionOptions(), event.value);
  }

  readonly deliveryChoices = [
    { id: 0, title: 'Send now', description: 'Send immediately after you review and confirm.', icon: 'bi bi-send' },
    { id: 1, title: 'Send later', description: 'Choose a specific date and time.', icon: 'bi bi-calendar-event' },
    { id: 2, title: 'Automatic emails', description: 'Send automatically based on configured rules.', icon: 'bi bi-arrow-repeat' },
  ];
  deliveryReviewLabel(): string { return this.emailMode() === 1 ? 'Review & schedule' : this.emailMode() === 2 ? 'Review automation' : 'Review & send'; }
  deliveryChoiceDisabled(index: number): boolean {
    return this.composeBusy() || this.saving() || this.savingSendDraft() ||
      (this.isEdit() && index !== this.emailMode()) ||
      (index === 1 && !this.deliveryAllowed('scheduling')) ||
      (index === 2 && !this.deliveryAllowed('automation'));
  }
  chooseDeliveryMode(index: number): void {
    if (![0, 1, 2].includes(index) || this.deliveryChoiceDisabled(index) || index === this.emailMode()) return;
    this.selectEmailMode({ selectedIndex: index } as SelectEventArgs);
  }
  selectEmailMode(event: SelectEventArgs): void {
    if (this.composeBusy() || this.saving() || this.isEdit() && event.selectedIndex !== this.emailMode()) return;
    if (event.selectedIndex === 1 && !this.deliveryAllowed('scheduling') || event.selectedIndex === 2 && !this.deliveryAllowed('automation')) return;
    this.emailMode.set(event.selectedIndex ?? 0);
    if (this.emailMode() === 2 && !this.sendDraftId() && !this.sendTemplate()) this.restoreEmailTriggers();
    this.form.markAsDirty();
    this.closeTemplatePreview();
  }

  readonly sendableEmailTemplates = computed<readonly Record<string, unknown>[]>(() => {
    return this.templateOptions().filter((template) =>
      this.emailMode() === 2
        ? template['email_type'] === 'trigger' && this.supportedSendTriggers().includes(stringValue(template['trigger_type']))
        : (template['email_type'] === 'schedule' || template['email_type'] === 'marketing') &&
          template['sendable'] === true,
    );
  });

  readonly verifiedEmailSenders = computed(() =>
    this.fromEmailOptions().filter(
      (sender) => sender['status_state'] === 'verified' || sender['verified'] === true,
    ),
  );

  readonly emailGroupsLoading = signal(false);
  readonly emailGroupsError = signal(false);

  selectEmailAudienceMode(value: unknown): void {
    this.form.controls.email_group_type.setValue(stringValue(value), { emitEvent: false });
    this.loadEmailGroups();
    this.form.markAsDirty();
    this.scheduleSendAutosave();
  }

  loadEmailGroups(preserveSelection = false): void {
    this.emailGroupRequest?.unsubscribe();
    this.emailGroupsLoading.set(false);
    this.emailGroupsError.set(false);
    this.emailGroupOptions.set([]);
    if (!preserveSelection) this.form.controls.contact_group_ids.setValue([], { emitEvent: false });
    this.refreshEmailAudience();
    const groupType = this.form.controls.email_group_type.value;
    if (groupType === 'individual') { void this.loadEmailContacts(); return; }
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

  readonly recipientInspectionView = signal<'eligible' | 'excluded'>('eligible');
  readonly deliveryCapabilities = signal<Record<string, boolean> | null>(null);
  readonly emailAllowanceRemaining = signal<number | null>(null);
  readonly submissionOutcome = signal<'idle' | 'unknown' | 'accepted'>('idle');
  readonly submissionReceipt = signal('');
  private acceptedSentEmailId = '';
  deliveryAllowed(feature: string): boolean { return this.deliveryCapabilities()?.[feature] !== false; }
  exclusionReason(value: unknown): string {
    const labels: Record<string, string> = { missing_email: 'Missing email address', invalid_email: 'Invalid email address', not_subscribed: 'Not subscribed to email', unsubscribe: 'Unsubscribed', unsubscribed: 'Unsubscribed', inactive: 'Inactive or archived contact', duplicate_address: 'Duplicate email address', hard_bounce: 'Permanent delivery failure', spam_complaint: 'Reported as spam', organization_paused: 'Organization email paused', delivery_restriction: 'Email delivery restriction', unavailable: 'Contact unavailable' };
    return labels[String(value)] || 'Suppressed email address';
  }
  async viewUpgradeOptions(): Promise<void> {
    if (this.sendTemplate() && !await this.saveSendDraft()) return;
    await this.router.navigate(['/account/subscription']);
  }
  async inspectAudience(view: 'eligible' | 'excluded'): Promise<void> {
    if (this.recipientInspectionLoading()) return;
    this.recipientInspectionView.set(view);
    this.recipientInspectionCursor.set('');
    await this.inspectRecipients();
  }
  readonly inspectedRecipients = signal<Record<string, unknown>[]>([]);
  readonly recipientInspectionOpen = signal(false);
  readonly recipientInspectionCursor = signal('');
  readonly recipientInspectionError = signal('');
  readonly recipientInspectionLoading = signal(false);
  private recipientInspectionGeneration = 0;
  selectEmailContacts(clear = false): void {
    this.form.controls.email_contact_ids.setValue(clear ? [] : [...new Set([...(this.form.controls.email_contact_ids.value || []), ...this.emailContactOptions().map(row => String(row['id']))])]);
    this.form.markAsDirty(); this.scheduleSendAutosave();
  }
  selectEmailGroups(clear = false): void {
    this.form.controls.contact_group_ids.setValue(clear ? [] : this.emailGroupOptions().map(row => String(row['id'])));
    this.form.markAsDirty(); this.scheduleSendAutosave();
  }
  async inspectRecipients(more = false): Promise<void> {
    if (this.recipientInspectionLoading()) return;
    const generation = ++this.recipientInspectionGeneration;
    this.recipientInspectionLoading.set(true); this.recipientInspectionError.set('');
    try {
      if (!more && !await this.saveSendDraft()) return;
      const result = await this.composeRequest({ action: 'audience-page', draft_id: this.sendDraftId(), revision: this.sendDraftRevision,
        cursor: more ? this.recipientInspectionCursor() : undefined, view: this.recipientInspectionView() });
      if (generation !== this.recipientInspectionGeneration) return;
      this.inspectedRecipients.set((result['recipients'] || []) as Record<string, unknown>[]);
      this.recipientInspectionCursor.set(stringValue(result['next_cursor'])); this.recipientInspectionOpen.set(true);
    } catch (error) { if (generation === this.recipientInspectionGeneration) this.recipientInspectionError.set(validationErrorMessage(error, 'Unable to load recipients. Refresh the list.')); }
    finally { this.recipientInspectionLoading.set(false); }
  }
  readonly emailContactOptions = signal<Record<string, unknown>[]>([]);
  readonly emailContactsLoading = signal(false);
  readonly emailContactsError = signal('');
  readonly emailContactsCursor = signal('');
  readonly emailContactSearch = new FormControl('', { nonNullable: true });
  private emailContactGeneration = 0;
  availableEmailRecipientTypes(): Record<string, string>[] {
    return this.emailRecipientTypes.filter(row => row.id !== 'individual' || this.sendDraftCapabilities().includes('individual-contacts'));
  }
  async loadEmailContacts(more = false): Promise<void> {
    const generation = ++this.emailContactGeneration;
    this.emailContactsLoading.set(true); this.emailContactsError.set('');
    try {
      const result = await this.composeRequest({ action: 'contact-options', search: this.emailContactSearch.value, selected_ids: this.form.controls.email_contact_ids.value || [],
        cursor: more ? this.emailContactsCursor() || undefined : undefined });
      if (generation !== this.emailContactGeneration) return;
      const selected = new Set(this.form.controls.email_contact_ids.value);
      const retained = this.emailContactOptions().filter(row => more || selected.has(String(row['id'])));
      const rows = [...retained, ...(Array.isArray(result['selected_contacts']) ? result['selected_contacts'] : []), ...(Array.isArray(result['contacts']) ? result['contacts'] : [])] as Record<string, unknown>[];
      this.emailContactOptions.set([...new Map(rows.map(row => [String(row['id']), row])).values()]);
      this.emailContactsCursor.set(stringValue(result['next_cursor']));
    } catch (error) {
      if (generation === this.emailContactGeneration) this.emailContactsError.set(validationErrorMessage(error, 'Unable to load contacts. Retry your search.'));
    } finally { if (generation === this.emailContactGeneration) this.emailContactsLoading.set(false); }
  }
  refreshEmailAudience(): void {
    this.recipientInspectionGeneration++; this.recipientInspectionOpen.set(false); this.inspectedRecipients.set([]); this.recipientInspectionCursor.set('');
    this.emailAudienceRequest?.unsubscribe();
    this.emailAudienceSummary.set(null);
    this.emailAudienceError.set('');
    this.emailAudienceLoading.set(false);
    const organizationId = this.organizationId();
    const actorId = this.sessions.session()?.accountId;
    const groupType = this.form.controls.email_group_type.value || 'managed';
    const groupIds = this.form.controls.contact_group_ids.value || [];
    const contacts = this.form.controls.email_contact_ids.value || [];
    if (!organizationId || (groupType === 'individual' ? !contacts.length : groupType !== 'all' && !groupIds.length)) return;
    if (groupType === 'segmented') {
      this.emailAudienceError.set('Segmented audiences are not supported by the current delivery service. Choose All Contacts or a managed group.');
      return;
    }

    this.emailAudienceLoading.set(true);
    this.emailAudienceRequest = (groupType === 'individual'
      ? this.crm.sendEmail(organizationId, { compose: { action: 'audience-summary', contact_ids: contacts } })
      : this.crm.getRecipientSummary(organizationId, groupType, groupType === 'all' ? [] : groupIds))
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
    if (this.emailMode() !== 2 || !this.emailTriggersLoaded() || this.sendDraftId() || this.form.dirty) return;
    this.form.controls.email_trigger_template_ids.setValue(
      this.sendableEmailTemplates()
        .filter((template) => this.savedTriggers[stringValue(template['trigger_type'])] === true)
        .map((template) => stringValue(template['id'])),
    );
    this.form.controls.from_email_address_id.setValue(
      stringValue(this.savedTriggers['sender_email_address_id']),
    );
  }

  private validateSelectedSendTriggers(): boolean {
    if (this.emailMode() !== 2) return true;
    if (!this.emailTriggersLoaded() || this.sendTemplatesLoading() || !this.supportedSendTriggers().length) {
      this.composeError.set('Wait for the available trigger events to load, then try again.');
      return false;
    }
    const selected = this.form.controls.email_trigger_template_ids.value || [];
    const available = new Set(this.sendableEmailTemplates().map(template => stringValue(template['id'])));
    const supported = [...new Set(selected.filter(id => available.has(id)))];
    if (supported.length !== selected.length) {
      this.form.controls.email_trigger_template_ids.setValue(supported);
      this.form.markAsDirty();
      if (this.sendStep() !== 'review') this.sendStep.set('recipients');
      this.composeError.set('This draft included unavailable trigger selections. They have been removed from this draft. Review the remaining selected events below, then continue. Existing active triggers have not been changed.');
      return false;
    }
    if (!supported.length) {
      if (this.sendStep() !== 'review') this.sendStep.set('recipients');
      this.composeError.set('Select at least one available trigger event below before continuing.');
      return false;
    }
    return true;
  }

  deliveryAudienceReady(): boolean {
    if (this.emailMode() === 2) return true;
    const { email_group_type, email_contact_ids, contact_group_ids } = this.form.controls;
    const type = email_group_type.value;
    const selected = type === 'all' || (type === 'individual'
      ? !!email_contact_ids.value?.length
      : type === 'managed' && !!contact_group_ids.value?.length);
    return selected && !this.emailAudienceLoading() && !this.emailAudienceError()
      && (this.emailAudienceSummary()?.eligible ?? 0) > 0;
  }

  private saveEmailWorkflow(): void {
    if (!this.deliveryTemplateId || this.sendStep() !== 'review' || this.saving()) return;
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
    if (!this.deliveryAudienceReady()) return;
    const value = this.form.getRawValue();
    const sender = this.verifiedEmailSenders().find(
      (sender) => sender['id'] === value.from_email_address_id,
    );
    const template = this.sendTemplate();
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
        template_overrides: { ...(this.savedTriggers['template_overrides'] as Record<string, string> || {}) },
        sender_email_address_id: sender['id'],
      };
      for (const template of templates) {
        const triggerType = stringValue(template['trigger_type']);
        if (triggerType && template['template_type'] !== 'na')
          {
          triggers[triggerType] = selected.includes(stringValue(template['id']));
          if (triggers[triggerType]) (triggers['template_overrides'] as Record<string, string>)[triggerType] = this.deliveryTemplateId;
        }
      }
      request = this.crm.updateEmailTriggers(organizationId, {
        account_id: actorId,
        owner_account_id: organizationId,
        email_triggers: triggers,
      });
    } else {
      const individual = value.email_group_type === 'individual';
      const groupType = individual ? 'managed' : value.email_group_type;
      const groups = individual ? [] : groupType === 'all' ? [organizationId] : value.contact_group_ids || [];
      if (
        !['all', 'managed', 'segmented'].includes(groupType || '') ||
        (individual ? !(value.email_contact_ids || []).length : !groups.length) ||
        (!individual && groupType !== 'all' &&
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
        if (!(date instanceof Date) || !Number.isFinite(date.getTime()) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(this.sendContent.controls.schedule_time.value) || !this.organizationTimeZone()) {
          this.setStatus('error', 'Choose a valid date and time in the organization time zone.');
          return;
        }
        const body = {
          audience_fingerprint: this.reviewedAudienceFingerprint || undefined,
          schedule_notification: {
            lifecycle_revision: this.loadedScheduleRevision || undefined,
            group_type: groupType,
            group_ids: groups,
            contact_group_ids: groups,
            from_address:
              sender['email_address'] || sender['from_email_address'] || sender['email'],
            from_address_id: sender['id'],
            template_id: this.deliveryTemplateId,
            schedule_local: `${this.localScheduleDate(date)}T${this.sendContent.controls.schedule_time.value}`,
            notification_id: this.sendDraftId(),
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
          email_template_id: this.deliveryTemplateId,
          idempotency_key: this.sendDraftId(),
          audience_fingerprint: this.reviewedAudienceFingerprint || undefined,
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
        map(assertApiSuccess),
        timeout(120000),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.saving.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (
            this.organizationId() !== organizationId ||
            this.sessions.session()?.accountId !== actorId
          ) return;
          this.form.markAsPristine(); this.sendContent.markAsPristine();
          if (this.emailMode() === 2) {
            const selected = this.form.controls.email_trigger_template_ids.value || [];
            const events = this.sendableEmailTemplates()
              .filter(template => selected.includes(stringValue(template['id'])))
              .map(template => stringValue(template['name']) || stringValue(template['trigger_type']))
              .join(', ');
            this.triggerSaveConfirmation.set(`Triggers saved successfully: ${events}. They are active and will run when their conditions are met. No immediate bulk email was sent.`);
            this.submissionOutcome.set('accepted');
            this.submissionReceipt.set('Your automation is active. It will send emails when its configured conditions are met.');
            this.composeStatus.set('Trigger settings saved successfully');
            this.composeError.set('');
            this.setStatus('info', '');
          } else {
            this.returnAfterEmailRequest(response);
          }
        },
        error: (error: unknown) => {
          this.submissionOutcome.set(isApiRejection(error) ? 'idle' : 'unknown');
          this.setStatus(
            'error',
            errorMessage(
              error,
              'We could not confirm the submission status. Your draft is retained. Check Email Communications before trying again.',
            ),
          );
        },
      });
  }

  private returnAfterEmailRequest(response: unknown): void {
    if (this.editType() !== 'email') { void this.router.navigate(this.backRoute()); return; }
    const result = objectFromApi<Record<string, unknown>>(response);
    this.acceptedSentEmailId = stringValue(result['sent_email_id']);
    this.submissionOutcome.set('accepted');
    this.submissionReceipt.set(this.emailMode() === 1
      ? 'Your email is scheduled for ' + this.sendScheduleLabel() + '.'
      : 'Your email has been accepted for sending. Delivery will continue in the background.');
    this.composeError.set('');
  }
  viewSubmittedCommunication(): void {
    void this.router.navigate(this.backRoute(), this.acceptedSentEmailId
      ? { queryParams: { pending_sent_email: this.acceptedSentEmailId } } : {});
  }
  async reconcileSubmission(): Promise<void> {
    if (this.composeBusy() || this.saving() || this.submissionOutcome() !== 'unknown') return;
    this.composeBusy.set(true); this.composeError.set('');
    try {
      if (this.emailMode() === 2) {
        const response = await firstValueFrom(this.crm.getEmailTriggers(this.organizationId()).pipe(timeout(120000), takeUntilDestroyed(this.destroyRef)));
        if (this.organizationId() !== this.emailOrganizationId || this.sessions.session()?.accountId !== this.emailActorId) throw new Error('Your account context changed. Reopen this draft.');
        const settings = objectFromApi<Record<string, unknown>>(assertApiSuccess(response));
        const overrides = settings['template_overrides'] as Record<string, string> || {};
        const selected = this.form.controls.email_trigger_template_ids.value || [];
        const triggers = this.sendableEmailTemplates().filter(row => selected.includes(stringValue(row['id'])));
        if (triggers.length && triggers.every(row => settings[stringValue(row['trigger_type'])] === true && overrides[stringValue(row['trigger_type'])] === this.deliveryTemplateId)) {
          this.submissionOutcome.set('accepted'); this.submissionReceipt.set('Your automation is active. It will send emails when its configured conditions are met.');
        } else {
          this.submissionOutcome.set('idle'); this.composeError.set('The requested automation configuration was not found. Review it before confirming again.');
        }
      } else {
        const result = await this.composeRequest({ action: this.sendDraftCapabilities().includes('submission-status') ? 'submission-status' : 'read', draft_id: this.sendDraftId() });
        const state = stringValue(result['lifecycle_status']);
        if (!state) throw new Error('The submission status is unavailable. Check again before retrying.');
        if (state === 'draft') {
          this.submissionOutcome.set('idle'); this.composeError.set('No accepted submission was found. Review your email before trying again.');
        } else {
          this.submissionOutcome.set('accepted'); this.submissionReceipt.set('This email already has a delivery record (' + state.replaceAll('_', ' ') + '). View it in Email Communications.');
        }
      }
    } catch (error) { this.composeError.set(errorMessage(error, 'Unable to check submission status. Try checking again; no new email was submitted.')); }
    finally { this.composeBusy.set(false); }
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
    const savedPayload = this.payload();
    const request = this.isEdit()
      ? this.crm.updateFromEmail(organizationId, this.primaryId(), savedPayload)
      : this.crm.saveFromEmail(organizationId, savedPayload);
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
          if (JSON.stringify(this.payload()) === JSON.stringify(savedPayload)) {
            this.form.markAsPristine();
          }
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
    if (this.editType() === 'template' && this.emailAutosave) {
      void this.saveStructuredDraft();
      return;
    }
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
      if (this.sendStep() === 'review' && !this.sendReviewChanged()) void this.submitReviewedEmail();
      else void this.continueSendComposer();
      return;
    }
    if (this.editType() === 'template') {
      this.form.markAllAsTouched();
      this.callToActionForm.markAllAsTouched();
      if (this.form.controls.name.invalid) return this.setStatus('error', 'Enter a template name before saving.');
      if (this.form.controls.subject.invalid) return this.setStatus('error', 'Enter an email subject before saving.');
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
    if (this.editType() === 'template' && !this.editorDocument() && this.callToActionForm.invalid) {
      this.callToActionForm.markAllAsTouched();
      this.setStatus(
        'error',
        'Complete the name, tag line, button text and URL for each call to action.',
      );
      return;
    }
    if (this.editType() === 'template') {
      if (this.editorLoadError()) return this.setStatus('error', this.editorLoadError());
      const document = this.editorDocument();
      if (document) {
        if (!this.builderEnabled()) return this.setStatus('error', 'Visual email editing is not enabled for this organization. Original content was preserved.');
        const error = validateEmail(document, { allowUnboundResources: this.nonprofitEditor() });
        if (error) return this.setStatus('error', error);
        if (!document.blocks.length) return this.setStatus('error', 'Add at least one content block.');
        if (this.form.controls.template_type.value !== 'custom' || this.form.controls.resource_id.value)
          return this.setStatus('error', 'Structured emails must remain custom templates without a linked newsletter.');
      }
      // Read the current HTML even if Save is invoked before the editor's blur event.
      const body = this.templateBodyEditor?.getHtml() ?? this.form.controls.body.value;
      this.form.controls.body.setValue(this.importedHtml() ? body : sanitizeTemplateBody(body));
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

    this.saving.set(true);
    this.setStatus('info', 'Saving...');
    request.pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.saving.set(false))).subscribe({
      next: (response) => {
        this.setStatus('info', 'Saved successfully.');
        this.form.markAsPristine();
        this.returnAfterEmailRequest(response);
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
        dob: contactBirthDatePayload(v.dob),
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
      const selected = v.contactgroup || [];
      let savedId = id || contactIdFromResponse(response);
      if (!savedId && selected.length) {
        const savedContacts = arrayFromApi<Record<string, unknown>>(
          await firstValueFrom(this.crm.getContacts(org)),
          'contacts',
          'crm_contacts',
        );
        const savedContact = savedContacts.find(
          (contact) =>
            stringValue(contact['email']).trim().toLowerCase() ===
            text(v.email).toLowerCase(),
        );
        savedId = savedContact
          ? crmId(savedContact, 'contact_id', 'donor_contact_id', 'id')
          : '';
      }
      if (!savedId && selected.length) {
        this.setStatus(
          'error',
          'Contact saved, but its ID could not be confirmed. Reload Contacts before assigning groups.',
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

  reloadGroupMembers(): void {
    if (this.groupMembersLoading() || this.groupMembersLoaded() || !this.isEdit()) return;
    const organizationId = this.organizationId();
    const groupId = this.primaryId();
    this.groupMembersLoading.set(true);
    this.groupMembersError.set('');
    this.crm.getGroupContacts(organizationId, groupId)
      .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.groupMembersLoading.set(false)))
      .subscribe({
        next: response => {
          if (organizationId !== this.organizationId() || groupId !== this.primaryId()) return;
          this.previousContactIds = [...new Set(
            arrayFromApi<Record<string, unknown>>(response, 'contacts', 'donor_contacts')
              .map(contact => crmId(contact, 'contact_id', 'donor_contact_id', 'id')).filter(Boolean),
          )];
          this.form.controls.contacts.setValue([...this.previousContactIds]);
          this.groupMembersLoaded.set(true);
        },
        error: () => {
          if (organizationId !== this.organizationId() || groupId !== this.primaryId()) return;
          this.groupMembersError.set('Unable to load group members. Retry loading group members before saving.');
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

  readonly sendStep = signal<'setup' | 'customize' | 'recipients' | 'review'>('setup');
  readonly sendRecipientsExpanded = signal(true);
  readonly sendDetailsExpanded = signal(true);
  readonly toggleSection = (expanded: boolean): boolean => !expanded;
  private focusSendDetail(id: string): void {
    this.sendDetailsExpanded.set(true);
    setTimeout(() => {
      if (this.destroyRef.destroyed) return;
      const host = document.getElementById(id);
      const input = host instanceof HTMLInputElement ? host : host?.querySelector<HTMLInputElement>('input');
      input?.focus({ preventScroll: true });
      if (input) revealCrmError(input);
    });
  }
  sendAudienceLabel(): string {
    if (this.emailMode() === 2) return 'Recipients are determined by the events configured in Review & send.';
    const type = this.form.controls.email_group_type.value;
    const ids = this.form.controls.contact_group_ids.value || [];
    const names = new Map(this.emailGroupOptions().map(group => [String(group['id']), String(group['name'])]));
    const audience = type === 'all' ? 'All contacts' : type === 'individual'
      ? `${this.form.controls.email_contact_ids.value?.length || 0} selected contacts`
      : ids.length ? `${ids.length} contact groups · ${ids.slice(0, 3).map(id => names.get(id) || 'Unavailable group').join(', ')}${ids.length > 3 ? ` +${ids.length - 3} more` : ''}` : 'No recipients selected';
    const estimate = this.emailAudienceLoading() ? 'Calculating recipients…' : this.emailAudienceError()
      ? 'Recipient estimate unavailable' : this.emailAudienceSummary() ? `${this.emailAudienceSummary()!.eligible.toLocaleString()} eligible recipients` : 'Choose recipients before delivery';
    return `${audience} · ${estimate}`;
  }
  readonly selectedSendCreation = signal('');
  readonly sendWorkflowSteps = EMAIL_WORKFLOW_STEPS;
  readonly sendWorkflowIndex = computed(() => this.sendStep() === 'setup'
    ? this.sendCreationChoice() === 'choose' ? 0 : 1
    : this.sendStep() === 'recipients' ? 1 : this.sendWorkflowSteps.findIndex(step => step.key === this.sendStep()));
  readonly sendCreationOptions = EMAIL_CREATION_OPTIONS;
  get availableSendCreationModes(): string[] {
    return this.sendCreationOptions.filter(choice => this.sendCreationAvailable(choice.id)).map(choice => choice.id);
  }

  readonly sendDraftPickerOpen = signal(false);
  readonly draftLinkNotice = signal("");
  readonly sendDraftSearch = signal('');
  readonly filteredSendDrafts = computed(() => {
    const search = this.sendDraftSearch().trim().toLowerCase();
    return [...this.sendDrafts()].filter(draft => [draft['name'], draft['subject']].join(' ').toLowerCase().includes(search))
      .sort((a, b) => (Date.parse(String(b['updated_at'] || '')) || 0) - (Date.parse(String(a['updated_at'] || '')) || 0));
  });

  sendDraftEditedLabel(value: unknown): string {
    const date = new Date(String(value));
    if (!Number.isFinite(date.getTime())) return 'Date unavailable';
    const options: Intl.DateTimeFormatOptions = { dateStyle: 'medium', timeStyle: 'short', timeZone: this.organizationTimeZone() || 'UTC' };
    try { return new Intl.DateTimeFormat(undefined, options).format(date); }
    catch { return new Intl.DateTimeFormat(undefined, { ...options, timeZone: 'UTC' }).format(date) + ' UTC'; }
  }

  sendCreationAvailable(method: string): boolean {
    return method === 'template' || (method === 'reuse' ? this.sendDraftCapabilities().includes('reuse-sent')
      : this.sendDraftCapabilities().includes('blank') && (method !== 'ai' || this.builderEnabled()));
  }

  async startSelectedSendCreation(): Promise<void> {
    if (this.composeBusy() || this.savingSendDraft()) return;
    const method = this.selectedSendCreation();
    if (this.sendTemplate()) { this.sendStep.set('customize'); return; }
    if (!method || !this.sendCreationAvailable(method)) { this.composeError.set('Choose a creation method to continue.'); return; }
    if (method === 'template') { this.sendCreationChoice.set('template'); this.choosingSendTemplate.set(true); }
    else if (method === 'reuse') await this.choosePreviousSendEmail();
    else if (method === 'blank') await this.createBlankSendEmail();
    else await this.createBlankSendEmail(true);
  }

  returnToSendStep(step: 'setup' | 'customize' | 'recipients' | 'review'): void {
    if (this.composeBusy() || this.saving() || this.savingSendDraft()) return;
    if (step === 'setup') { ++this.reuseRequest; clearTimeout(this.reuseSearchTimer); this.sendCreationChoice.set('choose'); this.selectedSendCreation.set(''); }
    if (step !== 'setup' && !this.sendTemplate()) return;
    if (step === 'review' && this.sendStep() !== 'review') return;
    if (step === 'recipients') this.sendRecipientsExpanded.set(true);
    this.sendStep.set(step === 'recipients' ? 'customize' : step);
    this.composeError.set('');
    this.scheduleSendAutosave();
  }

  backSendWorkflow(): void {
    if (this.sendStep() === 'review') this.returnToSendStep('customize');
    else if (this.sendStep() === 'recipients') this.returnToSendStep('customize');
    else this.returnToSendStep('setup');
  }

  readonly pendingDeleteSendDraft = signal<Record<string, unknown> | null>(null);
  readonly deletingSendDraft = signal(false);
  readonly deleteSendDraftError = signal('');
  requestDeleteSendDraft(draft: Record<string, unknown>): void {
    if (this.composeBusy() || this.deletingSendDraft() || !this.sendDraftCapabilities().includes('delete-draft')) return;
    this.deleteSendDraftError.set(''); this.pendingDeleteSendDraft.set(draft);
  }
  cancelDeleteSendDraft(): void {
    if (!this.deletingSendDraft()) { this.pendingDeleteSendDraft.set(null); this.deleteSendDraftError.set(''); }
  }
  async confirmDeleteSendDraft(): Promise<void> {
    const draft = this.pendingDeleteSendDraft();
    if (!draft || this.deletingSendDraft() || this.composeBusy()) return;
    this.deletingSendDraft.set(true); this.deleteSendDraftError.set('');
    const id = stringValue(draft['draft_id']);
    try {
      await this.composeRequest({ action: 'delete-draft', draft_id: id, revision: draft['revision'] });
      this.sendDrafts.update(rows => rows.filter(row => row['draft_id'] !== id));
      if (this.sendDraftId() === id) {
        clearTimeout(this.sendAutosaveTimer);
        this.sendDraftId.set(''); this.sendDraftRevision = ''; this.sendTemplate.set(null); this.sendDocument.set(null);
        this.sendStep.set('setup'); this.selectedSendCreation.set(''); this.sendCreationChoice.set('choose');
        void this.router.navigate([], { queryParams: { draft: null, draftOrg: null }, queryParamsHandling: 'merge', replaceUrl: true });
      }
      this.pendingDeleteSendDraft.set(null); this.composeStatus.set('Draft deleted.');
    } catch (error) { this.deleteSendDraftError.set(errorMessage(error, 'Unable to delete this draft. Please try again.')); }
    finally { this.deletingSendDraft.set(false); }
  }

  async resumeSelectedSendDraft(id: unknown): Promise<void> {
    await this.openSendDraft(String(id));
    if (!this.composeError() && this.sendDraftId() === id) this.sendDraftPickerOpen.set(false);
  }

  private sendReviewedPayload = '';

  sendReviewChanged(): boolean {
    return (!!this.sendReviewedPayload && this.sendReviewedPayload !== JSON.stringify(this.sendDraftPayload())) || this.form.dirty || this.sendContent.controls.message.dirty || this.sendContent.controls.preview_text.dirty
      || this.sendContent.controls.schedule_time.dirty || this.sendContent.controls.audience_policy.dirty
      || this.sendContent.controls.fundraising_policy.dirty;
  }
  readonly sendCreationChoice = signal<'choose' | 'template' | 'reuse' | 'editor'>('choose');
  private readonly focusSendWorkflowStep = effect(onCleanup => {
    this.sendStep();
    this.sendCreationChoice();
    // Return keyboard users to the beginning of the newly displayed step.
    const timer = setTimeout(() => this.sendWorkflowHeading?.focusHeading(), 0);
    onCleanup(() => clearTimeout(timer));
  });
  readonly sendDraftCapabilities = signal<readonly string[]>([]);
  readonly reuseLibrary = signal({ phase: 'idle', rows: [] as Record<string, unknown>[], selected: null as Record<string, unknown> | null,
    html: '', format: '', warning: '', error: '', search: '', sort: 'recent', formatFilter: '', from: '', through: '', cursor: '', next: '', previous: [] as string[], total: 0, complete: true });
  readonly previousSendEmails = computed(() => this.reuseLibrary().rows);
  readonly reuseFormatOptions = [{ id: '', name: 'All formats' }, { id: 'classic', name: 'Classic' }, { id: 'designed', name: 'Designed' }, { id: 'html', name: 'Imported HTML' }];
  readonly reuseSortOptions = [{ id: 'recent', name: 'Most recent first' }, { id: 'oldest', name: 'Oldest first' },
    { id: 'az', name: 'Email name A–Z' }, { id: 'za', name: 'Email name Z–A' }];
  private reuseRequest = 0;
  private reuseSearchTimer?: ReturnType<typeof setTimeout>;
  private readonly reuseCleanup = this.destroyRef.onDestroy(() => { ++this.reuseRequest; clearTimeout(this.reuseSearchTimer); });

  previousEmailTitle(row: Record<string, unknown>): string {
    const name = stringValue(row['name']);
    return !name || /^(new|untitled) email$/i.test(name) ? stringValue(row['subject']) || 'Untitled email' : name;
  }
  searchPreviousEmails(value: string): void {
    if (this.reuseLibrary().phase === 'copy') return;
    clearTimeout(this.reuseSearchTimer); ++this.reuseRequest;
    this.reuseLibrary.update(state => ({ ...state, search: value, selected: null, html: '', error: '', phase: 'list' }));
    this.reuseSearchTimer = setTimeout(() => void this.loadPreviousEmails(), 300);
  }
  filterPreviousEmails(field: 'from' | 'through', date: Date | null): void {
    const value = date instanceof Date && Number.isFinite(date.getTime()) ? [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-') : '';
    this.reuseLibrary.update(state => ({ ...state, [field]: value }));
    void this.loadPreviousEmails();
  }
  formatPreviousEmails(value: string): void {
    this.reuseLibrary.update(state => ({ ...state, formatFilter: value }));
    void this.loadPreviousEmails();
  }
  sortPreviousEmails(value: string): void {
    this.reuseLibrary.update(state => ({ ...state, sort: value }));
    void this.loadPreviousEmails();
  }
  leavePreviousEmails(): void {
    if (this.reuseLibrary().phase === 'copy') return;
    ++this.reuseRequest; clearTimeout(this.reuseSearchTimer);
    this.sendCreationChoice.set('choose');
    this.reuseLibrary.update(state => ({ ...state, phase: 'idle', selected: null, html: '' }));
  }
  async loadPreviousEmails(direction: 'first' | 'next' | 'previous' = 'first'): Promise<void> {
    if (this.reuseLibrary().phase === 'copy') return;
    clearTimeout(this.reuseSearchTimer);
    const request = ++this.reuseRequest;
    const old = this.reuseLibrary();
    const previous = direction === 'next' ? [...old.previous, old.cursor] : direction === 'previous' ? old.previous.slice(0, -1) : [];
    const cursor = direction === 'next' ? old.next : direction === 'previous' ? old.previous.at(-1) || '' : '';
    this.reuseLibrary.set({ ...old, phase: 'list', rows: [], selected: null, html: '', error: '', cursor, previous });
    try {
      if (!this.sendDraftCapabilities().includes('reuse-library')) throw new Error('The email library needs a backend update. You can use a template or resume a draft meanwhile.');
      const result = await this.composeRequest({ action: 'communications-list', reusable_only: true, status: 'sent,needs_review',
        search: old.search, format: old.formatFilter, date_from: old.from, date_to: old.through, sort: old.sort === 'az' || old.sort === 'za' ? 'name' : 'delivery_at',
        direction: old.sort === 'az' || old.sort === 'oldest' ? 'ascending' : 'descending', cursor: cursor || undefined, limit: 12 });
      if (request !== this.reuseRequest || this.destroyRef.destroyed || this.sendCreationChoice() !== 'reuse') return;
      this.reuseLibrary.update(state => ({ ...state, phase: 'idle', rows: Array.isArray(result['communications']) ? result['communications'] : [],
        next: stringValue(result['next_cursor']), total: Number(result['total']) || 0, complete: result['counts_complete'] === true }));
    } catch (error) {
      if (request === this.reuseRequest && !this.destroyRef.destroyed) this.reuseLibrary.update(state => ({ ...state, phase: 'error', error: validationErrorMessage(error, 'Unable to load previous emails. Please retry.') }));
    }
  }
  async loadPreviousEmailHistory(): Promise<void> {
    if (this.reuseLibrary().phase !== 'idle') return;
    const request = ++this.reuseRequest;
    this.reuseLibrary.update(state => ({ ...state, phase: 'list', error: '' }));
    try {
      let complete = false;
      while (!complete && request === this.reuseRequest && !this.destroyRef.destroyed) {
        const result = await this.composeRequest({ action: 'communications-sync' });
        if (typeof result['complete'] !== 'boolean') throw new Error('Email history could not be confirmed. Please retry.');
        complete = result['complete'];
      }
      if (request === this.reuseRequest && !this.destroyRef.destroyed) await this.loadPreviousEmails();
    } catch (error) {
      if (request === this.reuseRequest && !this.destroyRef.destroyed) this.reuseLibrary.update(state => ({ ...state, phase: 'error', error: validationErrorMessage(error, 'Unable to load older history. Please retry.') }));
    }
  }
  async selectPreviousEmail(row: Record<string, unknown>): Promise<void> {
    if (this.reuseLibrary().phase === 'copy' || !this.previousSendEmails().includes(row)) return;
    const request = ++this.reuseRequest;
    this.reuseLibrary.update(state => ({ ...state, phase: 'preview', selected: row, html: '', error: '', format: '' }));
    try {
      const result = await this.composeRequest({ action: 'reuse-preview', sent_email_id: row['sent_email_id'] });
      if (request !== this.reuseRequest || this.destroyRef.destroyed || this.sendCreationChoice() !== 'reuse') return;
      if (!stringValue(result['html'])) throw new Error('This email preview is unavailable. Choose another email.');
      this.reuseLibrary.update(state => ({ ...state, phase: 'idle', html: stringValue(result['html']), format: stringValue(result['format']), warning: stringValue(result['warning']) }));
    } catch (error) {
      if (request === this.reuseRequest && !this.destroyRef.destroyed) this.reuseLibrary.update(state => ({ ...state, phase: 'error', error: validationErrorMessage(error, 'Unable to preview this email. Please retry.') }));
    }
  }
  showPreviousEmailPreview(): void {
    this.templatePreviewHtml.set(this.reuseLibrary().html);
    this.templatePreviewError.set(''); this.templatePreviewLoading.set(false); this.templatePreviewVisible.set(true);
  }
  readonly sendDraftCursor = signal('');
  readonly sendAiOpen = signal(false);
  readonly sendAiDocument = computed(() => this.sendDocument() || blankEmail());
  readonly sendAiUndo = signal<{ document: EmailDocument | null; subject: string; preheader: string } | null>(null);
  private readonly sendCreationKeys = new Map<string, string>();
  private sendAiAppliedState = '';

  private sendAiState(): string {
    return JSON.stringify([this.sendDocument(), this.form.controls.subject.value, this.sendContent.controls.preview_text.value]);
  }

  private creationKey(action: string, source = ''): string {
    const key = action + ':' + source;
    if (!this.sendCreationKeys.has(key)) this.sendCreationKeys.set(key, crypto.randomUUID().replaceAll('-', ''));
    return this.sendCreationKeys.get(key)!;
  }

  readonly selectedBlankEditor = signal<'classic' | 'designed' | null>(null);
  readonly sendEditorLabel = computed(() => this.sendDocument() ? 'Designed Editor' : this.sendTemplate()?.['import_source'] ? 'HTML Editor' : 'Classic Editor');
  canChangeEmptySendEditor(): boolean {
    if (!this.sendTemplate() || this.composeBusy() || this.savingSendDraft() || this.sendTemplate()?.['import_source']) return false;
    const document = this.sendDocument();
    if (document) return document.blocks.length === 0;
    const body = this.sendContent.controls.message.value;
    const parsed = new DOMParser().parseFromString(body, 'text/html');
    return !(parsed.body.textContent || '').trim() && !parsed.querySelector('img, video, audio, iframe, table, hr, input, a[href]');
  }
  canSelectSendFormat(format: 'classic' | 'designed'): boolean {
    if (this.sendTemplate()?.['import_source'] || this.composeBusy() || this.saving() || this.savingSendDraft()) return false;
    if ((this.sendDocument() ? 'designed' : 'classic') === format) return true;
    if (format === 'designed' && (!this.builderEnabled() || !this.sendDraftCapabilities().includes('blank-designed'))) return false;
    return this.canChangeEmptySendEditor() || format === 'designed' && !this.sendDocument() && this.sendDraftCapabilities().includes('duplicate-draft');
  }
  async selectSendFormat(format: 'classic' | 'designed'): Promise<void> {
    if (!this.canSelectSendFormat(format) || (this.sendDocument() ? 'designed' : 'classic') === format) return;
    if (this.canChangeEmptySendEditor()) { await this.changeEmptySendEditor(); return; }
    // Reuse the existing one-way converter; arbitrary imported HTML and native
    // designs cannot safely be flattened through the personalized preview API.
    this.composeBusy.set(true);
    try {
      const converted = legacyEmailDocument({ ...this.sendTemplate(), message: this.sendContent.controls.message.value,
        preheader: this.sendContent.controls.preview_text.value });
      if (!await confirmAction('Switch to Designed? Existing text, links, images, and personalization will be converted where supported. Formatting and layouts may be simplified. A separate backup of your original Classic draft will be saved first.', { cssClass: 'platform-dialog-accent-header',
        title: 'Switch to Designed email?', confirm: 'Switch to Designed',
      })) return;
      if (!await this.saveSendDraft({ background: true })) return;
      const backup = await this.composeRequest({ action: 'duplicate-draft', draft_id: this.sendDraftId(),
        creation_id: this.creationKey('format-backup', this.sendDraftRevision) });
      if (!stringValue(backup['draft_id'])) throw new Error('The original draft backup could not be confirmed. Your current editor has been kept.');
      this.sendDocument.set(converted); this.form.markAsDirty();
      if (!await this.saveSendDraft({ background: true })) { this.sendDocument.set(null); this.form.markAsDirty(); return; }
      this.sendPreview.set(''); this.closeTemplatePreview();
      this.composeStatus.set('Designed copy saved. Your original Classic email is preserved in a separate draft. Review the converted layout before sending.');
    } catch (error) { this.composeError.set(errorMessage(error, 'Unable to convert this email. Your original content has been kept.')); }
    finally { this.composeBusy.set(false); }
  }
  async changeEmptySendEditor(): Promise<void> {
    if (!this.canChangeEmptySendEditor()) return;
    if (!this.sendDocument() && (!this.builderEnabled() || !this.sendDraftCapabilities().includes('blank-designed'))) return;
    const previous = this.sendDocument();
    this.sendDocument.set(previous ? null : blankEmail());
    this.form.markAsDirty(); this.sendPreview.set(''); this.closeTemplatePreview();
    if (!await this.saveSendDraft()) this.sendDocument.set(previous);
  }
  async startBlankEditor(): Promise<void> {
    const format = this.selectedBlankEditor();
    if (!format || this.composeBusy()) return;
    await this.createBlankSendEmail(false, format);
  }
  async createBlankSendEmail(withAi = false, format: 'classic' | 'designed' = 'classic'): Promise<void> {
    if (this.composeBusy() || this.sendTemplate() || !this.sendDraftCapabilities().includes('blank')) return;
    if (format === 'designed' && (!this.builderEnabled() || !this.sendDraftCapabilities().includes('blank-designed'))) return;
    this.composeBusy.set(true);
    this.composeError.set('');
    try {
      const created = await this.composeRequest({ action: 'initialize-blank', ...(withAi ? { creation_method: 'ai_assisted' } : {}), ...(format === 'designed' ? { editor_format: format } : {}), creation_id: this.creationKey('initialize-blank', format === 'designed' ? format : '') });
      await this.openSendDraft(stringValue(created['draft_id']));
      if (!this.composeError() && this.sendDraftId() === stringValue(created['draft_id'])) {
        this.sendCreationKeys.delete('initialize-blank:' + (format === 'designed' ? format : ''));
        this.sendStep.set('customize');
        if (withAi) this.sendAiOpen.set(true);
        else { this.sendStep.set('customize'); }
      }
    } catch (error) { this.composeError.set(validationErrorMessage(error, 'Unable to create your email. Please retry.')); }
    finally { this.composeBusy.set(false); }
  }

  async choosePreviousSendEmail(): Promise<void> {
    if (this.composeBusy() || !this.sendDraftCapabilities().includes('reuse-sent')) return;
    this.composeError.set(''); this.sendCreationChoice.set('reuse');
    await this.loadPreviousEmails();
  }

  async reuseSendEmail(row: Record<string, unknown>): Promise<void> {
    const state = this.reuseLibrary();
    if (this.composeBusy() || this.sendTemplate() || state.phase !== 'idle' || !state.html || state.selected !== row) return;
    const id = crmId(row, 'sent_email_id', 'id');
    this.reuseLibrary.update(value => ({ ...value, phase: 'copy', error: '' }));
    this.composeBusy.set(true); this.composeError.set('');
    try {
      const created = await this.composeRequest({ action: 'reuse-sent', sent_email_id: id, creation_id: this.creationKey('reuse-sent', id) });
      if (this.destroyRef.destroyed) return;
      await this.openSendDraft(stringValue(created['draft_id']));
      if (!this.composeError() && this.sendDraftId() === stringValue(created['draft_id'])) {
        this.sendCreationKeys.delete('reuse-sent:' + id);
        this.composeStatus.set('Your email has been copied. You can now personalize your new email.');
      }
    } catch (error) { this.composeError.set(validationErrorMessage(error, 'Unable to copy this email. Your original is unchanged. Please retry.')); }
    finally { this.composeBusy.set(false); this.reuseLibrary.update(value => ({ ...value, phase: 'idle' })); }
  }

  async loadMoreSendDrafts(): Promise<void> {
    if (this.composeBusy() || !this.sendDraftCursor()) return;
    this.composeBusy.set(true);
    try {
      const listing = await this.composeRequest({ action: 'list-page', cursor: this.sendDraftCursor() });
      const added = Array.isArray(listing['drafts']) ? listing['drafts'] : [];
      this.sendDrafts.update(rows => [...new Map([...rows, ...added].map(row => [row['draft_id'], row])).values()]);
      this.sendDraftCursor.set(stringValue(listing['next_cursor']));
    } catch (error) { this.composeError.set(validationErrorMessage(error, 'Unable to load more drafts. Please retry.')); }
    finally { this.composeBusy.set(false); }
  }

  applySendAiProposal(application: EmailProposalApplication): void {
    if (this.composeBusy() || application.base !== JSON.stringify(this.sendAiDocument())
        || application.baseSubject !== undefined && application.baseSubject !== this.form.controls.subject.value) {
      this.composeError.set('Your email changed. Request a new suggestion before applying it.'); return;
    }
    const proposal = application.proposal;
    const error = validateEmail(proposal.document);
    if (error) { this.composeError.set(error); return; }
    const next = structuredClone(this.sendAiDocument());
    if (proposal.mode === 'generate' || proposal.mode === 'refine') {
      next.blocks = structuredClone(proposal.document.blocks);
      next.previewText = proposal.document.previewText;
    } else if (proposal.mode !== 'subject') {
      const section = allEmailBlocks(next).find(block => block.id === application.blockId);
      if (!section) { this.composeError.set('Select a section before applying this suggestion.'); return; }
      if (section.callToAction) section.callToAction.action_label = proposal.text;
      else section.text = proposal.text;
    }
    this.sendAiUndo.set({ document: structuredClone(this.sendDocument()), subject: this.form.controls.subject.value || '', preheader: this.sendContent.controls.preview_text.value });
    this.updateSendDocument(next);
    if (application.subject !== undefined) this.form.controls.subject.setValue(application.subject);
    this.sendAiAcceptance = crypto.randomUUID();
    this.sendAiAppliedState = this.sendAiState();
    this.sendAiOpen.set(false);
    this.sendStep.set('customize');
    this.composeStatus.set('AI suggestion applied. Review your email and select your audience before sending.');
  }

  undoSendAiProposal(): void {
    const previous = this.sendAiUndo();
    if (!previous || this.composeBusy()) return;
    if (this.sendAiState() !== this.sendAiAppliedState) {
      this.composeError.set('Your email changed after the AI suggestion. Those later edits have been kept.');
      return;
    }
    this.sendDocument.set(structuredClone(previous.document));
    this.restoreFundraiserConfiguration();
    this.form.controls.subject.setValue(previous.subject);
    this.sendContent.controls.preview_text.setValue(previous.preheader);
    this.form.markAsDirty();
    this.sendAiUndo.set(null);
    this.scheduleSendAutosave();
  }

  readonly simpleSendSections = computed(() => allEmailBlocks(this.sendDocument() || blankEmail())
    .filter(block => ['heading', 'text', 'button', 'image'].includes(block.type) && !block.callToAction));
  readonly sendFundraisingSections = computed(() => allEmailBlocks(this.sendDocument() || blankEmail())
    .filter(block => !!EMAIL_RESOURCE_KINDS[block.type] && (!block.callToAction || block.resourceAction)));
  readonly sendSectionLabel = (type: EmailBlock['type']) => fundraiserSectionLabels[type] || emailBlockLabel(type);
  readonly featuredConfiguration = signal<FeaturedResourceConfiguration>({ featuredId: '', assignments: {} });
  readonly fundraiserCustomization = signal(false);
  readonly fundraiserSearch = signal('');
  readonly fundraiserStatus = signal('');
  readonly fundraiserPage = signal<EmailResourceOption[]>([]);
  readonly fundraiserCursor = signal('');
  readonly fundraiserChoices = computed(() => {
    const selected = this.emailResources().filter(row => row.kind === 'campaign' && row.id === this.featuredConfiguration().featuredId);
    return [...selected, ...this.fundraiserPage().filter(row => !selected.some(item => item.id === row.id))];
  });
  readonly fundraiserLoading = signal(false);
  readonly fundraiserError = signal('');
  private fundraiserRequestGeneration = 0;
  readonly fundraiserStatuses = [{ id: '', name: 'All statuses' }, { id: 'active', name: 'Active' }, { id: 'created', name: 'Created' }, { id: 'completed', name: 'Completed' }];
  readonly sendCampaignSections = computed(() => campaignSections(this.sendDocument()));
  readonly featuredFundraiser = computed(() => this.emailResources().find(row => row.kind === 'campaign' && row.id === this.featuredConfiguration().featuredId));
  readonly fundraiserWarning = computed(() => {
    const fingerprint = fundraiserMismatch(this.sendDocument(), this.featuredConfiguration());
    return fingerprint && fingerprint !== this.featuredConfiguration().acknowledgedMismatch;
  });
  readonly fundraiserOverrides = computed(() => Object.values(this.featuredConfiguration().assignments).filter(mode => mode === 'override').length);
  readonly featuredSectionsSummary = computed(() => {
    const groups = new Map<string, { label: string; count: number; ready: boolean }>();
    for (const block of this.sendCampaignSections()) {
      const label = this.sendSectionLabel(block.type);
      const entry = groups.get(label) || { label, count: 0, ready: true };
      entry.count++;
      entry.ready = entry.ready && !!block.resourceId && this.emailResources().some(resource => resource.kind === 'campaign' && resource.id === block.resourceId);
      groups.set(label, entry);
    }
    return [...groups.values()];
  });
  private restoreFundraiserConfiguration(saved?: FeaturedResourceConfiguration): void {
    this.featuredConfiguration.set(restoreFeaturedConfiguration(this.sendDocument(), saved));
    // Populate labels immediately for restored event IDs, not only after opening the selector.
    if (this.sendEventSections().some(block => !!block.resourceId)) void this.loadEmailResources('event');
    this.fundraiserCustomization.set(this.sendCampaignSections().some(block => !block.resourceId) || new Set(this.sendCampaignSections().map(block => block.resourceId).filter(Boolean)).size > 1);
    if (this.sendDraftCapabilities().includes('fundraiser-catalog')) void this.loadAssignedFundraisers();
  }
  private async loadAssignedFundraisers(): Promise<void> {
    const organization = this.organizationId();
    const ids = [...new Set(this.sendCampaignSections().map(block => block.resourceId).filter(Boolean))].slice(0, 30);
    try {
      for (const id of ids) {
        const result = await this.composeRequest({ action: 'fundraiser-page', resource_id: id });
        if (organization !== this.organizationId()) return;
        const rows = (result['resources'] || []) as EmailResourceOption[];
        this.emailResources.update(existing => [...existing.filter(row => !rows.some(next => next.id === row.id && next.kind === row.kind)), ...rows]);
      }
    } catch (error) { this.fundraiserError.set(errorMessage(error, 'A selected fundraiser is unavailable. Search for another fundraiser.')); }
  }
  async searchFundraisers(more = false): Promise<void> {
    const generation = ++this.fundraiserRequestGeneration;
    this.fundraiserLoading.set(true); this.fundraiserError.set('');
    try {
      if (!this.sendDraftCapabilities().includes('fundraiser-catalog')) {
        throw new Error('Fundraiser search is temporarily unavailable. Please try again later. Your existing selections are preserved.');
      }
      const result = await this.composeRequest({ action: 'fundraiser-page', search: this.fundraiserSearch(), status: this.fundraiserStatus(), cursor: more ? this.fundraiserCursor() : '' });
      if (generation !== this.fundraiserRequestGeneration) return;
      const rows = (result['resources'] || []) as EmailResourceOption[];
      this.fundraiserPage.set(rows);
      this.fundraiserCursor.set(stringValue(result['next_cursor']));
      this.emailResources.update(existing => [...existing.filter(row => row.kind !== 'campaign' || this.sendCampaignSections().some(block => block.resourceId === row.id) || this.featuredConfiguration().featuredId === row.id).filter(row => !rows.some(next => next.id === row.id && next.kind === row.kind)), ...rows]);
    } catch (error) {
      if (generation === this.fundraiserRequestGeneration) this.fundraiserError.set(errorMessage(error, "We couldn't load your fundraisers. Please try again."));
    } finally { if (generation === this.fundraiserRequestGeneration) this.fundraiserLoading.set(false); }
  }
  async selectFeaturedFundraiser(id: string): Promise<void> {
    if (this.composeBusy() || this.saving() || this.fundraiserLoading()) return;
    if (id && !this.emailResources().some(row => row.kind === 'campaign' && row.id === id)) return;
    const document = this.sendDocument();
    if (!document) return;
    const config = restoreFeaturedConfiguration(document, this.featuredConfiguration());
    config.featuredId = id;
    if (campaignSections(document).length === 1) config.assignments[campaignSections(document)[0].id] = 'inherit';
    config.acknowledgedMismatch = '';
    this.featuredConfiguration.set(config);
    this.commitFundraiserDocument(applyFeaturedResource(document, config));
  }
  private commitFundraiserDocument(document: EmailDocument): void {
    this.sendDocument.set(document);
    this.sendPreview.set(''); this.closeTemplatePreview();
    this.form.markAsDirty(); this.scheduleSendAutosave();
  }
  inheritFundraiser(sectionId: string): void {
    const document = this.sendDocument();
    if (!document || this.composeBusy() || this.saving()) return;
    const config = structuredClone(this.featuredConfiguration());
    config.assignments[sectionId] = 'inherit'; config.acknowledgedMismatch = '';
    this.featuredConfiguration.set(config);
    this.commitFundraiserDocument(applyFeaturedResource(document, config));
  }
  async resetFundraiserSections(): Promise<void> {
    if (!this.sendDocument() || this.composeBusy() || this.saving()) return;
    if (this.fundraiserOverrides() && !await confirmAction('Reset custom fundraiser selections? All compatible sections will use the featured fundraiser.', { cssClass: 'platform-dialog-accent-header' })) return;
    const config = structuredClone(this.featuredConfiguration());
    config.assignments = Object.fromEntries(this.sendCampaignSections().map(block => [block.id, 'inherit']));
    config.acknowledgedMismatch = '';
    this.featuredConfiguration.set(config);
    this.commitFundraiserDocument(applyFeaturedResource(this.sendDocument()!, config));
  }
  acknowledgeFundraiserMismatch(): void {
    this.featuredConfiguration.update(config => ({ ...config, acknowledgedMismatch: fundraiserMismatch(this.sendDocument(), config) }));
    this.form.markAsDirty(); this.scheduleSendAutosave();
  }
  fundraiserSectionOptions(): EmailResourceOption[] {
    return [{ id: '__featured__', name: 'Use featured fundraiser', kind: 'campaign' }, ...this.emailResources().filter(resource => resource.kind === 'campaign')];
  }
  changeFundraiserSection(sectionId: string, value: string): void {
    if (value === '__featured__') this.inheritFundraiser(sectionId);
    else this.updateSendResource(sectionId, value);
  }
  fundraiserSectionName(section: EmailBlock): string {
    const sections = this.sendCampaignSections();
    const similar = sections.filter(block => block.type === section.type);
    return this.sendSectionLabel(section.type) + (similar.length > 1 ? ' — section ' + (sections.findIndex(block => block.id === section.id) + 1) : '');
  }
  fundraiserName(id: string | undefined): string {
    return this.emailResources().find(row => row.kind === 'campaign' && row.id === id)?.name || (id ? 'Previously selected fundraiser' : 'Choose a fundraiser');
  }
  fundraiserProgress(resource: EmailResourceOption): number | null {
    return resource.goal && resource.goal > 0 && typeof resource.raised === 'number' ? Math.min(100, Math.max(0, resource.raised / resource.goal * 100)) : null;
  }


  editSendEmail(): void {
    if (this.composeBusy() || this.saving() || !this.sendTemplate()) return;

    this.sendStep.set('customize');
  }

  async finishSendEditing(): Promise<void> {
    if (this.composeBusy() || this.saving()) return;
    const missing = this.sendFundraisingSections().find(block => !block.resourceId);
    if (missing) {
      this.fundraiserCustomization.set(true);
      this.composeError.set(this.sendSectionLabel(missing.type) + ' needs a resource. Choose a compatible resource before continuing.');
      return;
    }
    await this.continueSendComposer();
  }

  updateSimpleSendSection(id: string, field: 'text' | 'url' | 'alt', value: string): void {
    if (this.composeBusy() || this.saving()) return;
    const document = structuredClone(this.sendDocument());
    if (!document) return;
    const block = allEmailBlocks(document).find(item => item.id === id);
    if (!block || block.callToAction || !['heading', 'text', 'button', 'image'].includes(block.type)) return;
    block[field] = value;
    this.updateSendDocument(document);
  }

  readonly sendEventSections = computed(() => this.sendFundraisingSections().filter(block => this.sendResourceKind(block) === 'event'));
  readonly sendOtherResourceSections = computed(() => this.sendFundraisingSections().filter(block => !['event', 'campaign'].includes(this.sendResourceKind(block))));
  readonly sendEventOptions = computed(() => this.emailResources().filter(resource => resource.kind === 'event'));
  readonly selectedSendEvent = computed(() => {
    const sections = this.sendEventSections();
    const id = sections[0]?.resourceId;
    return id && sections.every(section => section.resourceId === id) ? id : null;
  });

  updateSendEvent(resourceId: string): void {
    if (this.composeBusy() || this.saving() || !this.sendEventOptions().some(event => event.id === resourceId)) return;
    const document = structuredClone(this.sendDocument());
    if (!document) return;
    for (const block of allEmailBlocks(document)) {
      if ((!block.callToAction || block.resourceAction) && this.sendResourceKind(block) === 'event') {
        block.resourceType = 'event';
        block.resourceId = resourceId;
      }
    }
    this.updateSendDocument(document);
  }

  sendResourceKind(block: EmailBlock): string { return EMAIL_RESOURCE_KINDS[block.type] || ''; }
  sendResourceOptions(block: EmailBlock): EmailResourceOption[] {
    return this.emailResources().filter(resource => resource.kind === this.sendResourceKind(block));
  }
  updateSendResource(id: string, resourceId: string): void {
    if (this.composeBusy() || this.saving()) return;
    const document = structuredClone(this.sendDocument());
    if (!document) return;
    const block = allEmailBlocks(document).find(item => item.id === id);
    if (!block || (block.callToAction && !block.resourceAction)) return;
    const kind = this.sendResourceKind(block);
    if (!kind || !this.emailResources().some(resource => resource.id === resourceId && resource.kind === kind)) return;
    if (kind === 'campaign') this.featuredConfiguration.update(config => ({ ...config, assignments: { ...config.assignments, [id]: 'override' }, acknowledgedMismatch: '' }));
    block.resourceType = kind;
    block.resourceId = resourceId;
    this.updateSendDocument(document);
  }

  readonly sendTemplate = signal<Record<string, unknown> | null>(null);
  readonly sendDocument = signal<EmailDocument | null>(null);
  readonly choosingSendTemplate = signal(true);
  readonly composeBusy = signal(false);
  readonly sendTemplatesLoading = signal(false);
  readonly sendTemplatesError = signal('');
  private scheduleTimeText: string | undefined;
  private scheduleTimeValue: Date | null = null;

  sendScheduleTime(): Date | null {
    const text = this.sendContent.controls.schedule_time.value;
    if (text !== this.scheduleTimeText) {
      this.scheduleTimeText = text;
      const [hour, minute] = text.split(':').map(Number);
      this.scheduleTimeValue = /^([01]\d|2[0-3]):[0-5]\d$/.test(text)
        ? new Date(2000, 0, 1, hour, minute)
        : null;
    }
    return this.scheduleTimeValue;
  }
  changeSendScheduleTime(value: Date | null): void {
    this.sendContent.controls.schedule_time.setValue(value instanceof Date && Number.isFinite(value.getTime()) ? String(value.getHours()).padStart(2, '0') + ':' + String(value.getMinutes()).padStart(2, '0') : '');
    this.sendContent.controls.schedule_time.markAsDirty();
  }
  readonly composeError = signal('');
  readonly composeStatus = signal('');
  readonly triggerSaveConfirmation = signal('');
  readonly sendPreview = signal('');
  private reviewedAudienceFingerprint = '';
  private loadedScheduleRevision = '';
  private sendAiAcceptance = '';
  readonly organizationTimeZone = signal('');
  readonly supportedSendTriggers = signal<readonly string[]>([]);
  readonly savingSendDraft = signal(false);
  readonly sendDrafts = signal<readonly Record<string, unknown>[]>([]);
  readonly sendDraftId = signal('');
  private sendDraftRevision = '';
  private deliveryTemplateId = '';
  private sendSelectionRequest = 0;
  private sendAutosaveTimer?: ReturnType<typeof setTimeout>;
  private sendLastSavedPayload = "";
  private scheduleSendAutosave(): void {
    this.triggerSaveConfirmation.set('');
    clearTimeout(this.sendAutosaveTimer);
    if (this.editType() !== "email" || !this.sendDraftId() || this.sendStep() === "review") return;
    this.sendAutosaveTimer = setTimeout(() => {
      if (this.composeBusy() || this.saving() || this.savingSendDraft()) return;
      if (JSON.stringify(this.sendDraftPayload()) !== this.sendLastSavedPayload) void this.saveSendDraft({ background: true });
    }, 1500);
  }
  readonly sendContent = this.fb.nonNullable.group({
    message: [''], preview_text: [''], schedule_time: ['09:00'], audience_policy: ['fixed'], fundraising_policy: ['refresh'], test_address: [''], template_name: [''], template_category: ['general-outreach'],
  });
  readonly sendGalleryTemplates = computed(() => this.templateOptions().filter(template =>
    template['is_deleted'] !== true && template['editor_status'] !== 'archived' && template['editor_source'] !== 'send-snapshot'));

  private async composeRequest(command: Record<string, unknown>): Promise<Record<string, unknown>> {
    const organization = this.organizationId();
    const actor = this.sessions.session()?.accountId || '';
    if (organization !== this.emailOrganizationId || actor !== this.emailActorId)
      throw new Error('Your organization changed. Reload before editing this email.');
    const response = await firstValueFrom(this.crm.sendEmail(organization, { compose: command }).pipe(timeout(120000), takeUntilDestroyed(this.destroyRef)));
    if (organization !== this.organizationId() || actor !== this.sessions.session()?.accountId)
      throw new Error('Your account context changed. Reopen the draft.');
    return objectFromApi<Record<string, unknown>>(assertApiSuccess(response));
  }
  async initializeSendComposer(): Promise<void> {
    if (this.composeBusy()) return;
    this.composeBusy.set(true); this.composeError.set('');
    try {
      const context = await this.composeRequest({ action: 'context' });
      this.organizationTimeZone.set(stringValue(context['time_zone']));
      this.deliveryCapabilities.set(context['delivery_capabilities'] && typeof context['delivery_capabilities'] === 'object' ? context['delivery_capabilities'] as Record<string, boolean> : null);
      this.emailAllowanceRemaining.set(typeof context['email_allowance_remaining'] === 'number' ? context['email_allowance_remaining'] : null);
      this.supportedSendTriggers.set(Array.isArray(context['supported_triggers']) ? context['supported_triggers'] : []);
      this.restoreEmailTriggers();
      this.sendDraftCapabilities.set(Array.isArray(context['draft_capabilities']) ? context['draft_capabilities'] : []);
      const listing = await this.composeRequest({ action: this.sendDraftCapabilities().includes('list-page') ? 'list-page' : 'list' });
      this.sendDraftCursor.set(stringValue(listing['next_cursor']));
      this.sendDrafts.set(Array.isArray(listing['drafts']) ? listing['drafts'] : []);
      const id = this.route.snapshot.queryParamMap.get('draft');
      if (id) await this.openSendDraft(id, true);
    } catch { this.composeError.set('Unable to load email drafts. Retry before saving or continuing.'); }
    finally { this.composeBusy.set(false); }
    const templateId = this.route.snapshot.queryParamMap.get('template');
    if (!this.sendDraftId() && !this.sendTemplate() && templateId && !this.composeError())
      await this.selectSendTemplate({ email_template_id: templateId });
  }
  async selectSendTemplate(row: Record<string, unknown>): Promise<void> {
    if (this.composeBusy()) return;
    if (this.sendTemplate() && (this.form.dirty || this.sendContent.dirty) && !await confirmAction('Change template? Customized content will be replaced. Your edited subject, sender, recipients, and delivery settings will be kept.', { cssClass: 'platform-dialog-accent-header' })) return;
    const previous = this.sendTemplate();
    const subject = this.form.controls.subject.value || '';
    const preheader = this.sendContent.controls.preview_text.value;
    const keepSubject = !!subject.trim() && (!previous || subject !== stringValue(previous['subject']));
    const keepPreheader = !!preheader.trim() && (!previous || preheader !== (stringValue(previous['preview_text']) || this.sendDocument()?.previewText || ''));
    const description = this.form.controls.body.value;
    const generation = ++this.sendSelectionRequest;
    this.composeBusy.set(true); this.composeError.set('');
    try {
      const sourceId = crmId(row, 'email_template_id', 'id');
      const initialized = await this.composeRequest({ action: 'initialize', template_id: sourceId,
        ...(this.sendDraftCapabilities().includes('idempotent-initialize') ? { creation_id: this.creationKey('initialize', sourceId) } : {}) });
      this.sendCreationKeys.delete('initialize:' + sourceId);
      const source = initialized['template'] as Record<string, unknown>;
      if (generation !== this.sendSelectionRequest) return;

      if (initialized['draft_id']) {
        this.sendDraftId.set(stringValue(initialized['draft_id']));
        this.sendDraftRevision = stringValue(initialized['revision']);
      }
      this.sendTemplate.set({ ...row, ...source });
      if (this.isEdit()) this.sendContent.controls.audience_policy.setValue(sourceId.startsWith('send-snapshot-fixed-') ? 'fixed' : 'dynamic');
      this.sendDocument.set(source['editor_json'] ? JSON.parse(String(source['editor_json'])) : null);
      this.restoreFundraiserConfiguration();
      this.form.controls.email_template_id.setValue(crmId(source, 'email_template_id', 'id'));
      this.selectEmailTemplate();
      this.form.controls.subject.setValue(keepSubject ? subject : stringValue(source['subject']));
      if (description) this.form.controls.body.setValue(description);
      this.sendContent.controls.message.setValue(stringValue(source['message']));
      this.sendContent.controls.preview_text.setValue(keepPreheader ? preheader : stringValue(source['preview_text']) || this.sendDocument()?.previewText || '');
      this.choosingSendTemplate.set(false);
      if (!this.form.controls.name.value?.trim())
        this.form.controls.name.setValue(stringValue(source['name']) || stringValue(source['subject']) || 'New email');
      this.sendStep.set('customize');
      this.form.markAsDirty();
      if (this.sendDraftId())
        await this.router.navigate([], { relativeTo: this.route, queryParams: { draftOrg: this.organizationId(), draft: this.sendDraftId(), template: null }, queryParamsHandling: 'merge', replaceUrl: true });
    } catch (error) { this.composeError.set(errorMessage(error, 'Unable to load this template. Your current email is retained.')); }
    finally { this.composeBusy.set(false); }
  }
  updateSendDocument(document: EmailDocument): void {
    const resources = reconcileFeaturedResources(this.sendDocument(), document, this.featuredConfiguration());
    this.featuredConfiguration.set(resources.config);
    this.sendDocument.set(resources.document); this.sendPreview.set(''); this.closeTemplatePreview(); this.sendContent.controls.preview_text.setValue(document.previewText); this.form.markAsDirty(); this.scheduleSendAutosave();
  }
  private sendDraftPayload(): Record<string, unknown> {
    const value = this.form.getRawValue();
    const content = this.sendContent.getRawValue();
    return {
      featured_resource_configuration: this.featuredConfiguration(),
      source_template_id: value.email_template_id, name: value.name, subject: value.subject,
      description: value.body, preview_text: content.preview_text, message: content.message,
      editor_json: this.sendDocument() ? JSON.stringify({ ...this.sendDocument(), previewText: content.preview_text }) : null,
      sender_id: value.from_email_address_id, mode: this.emailMode(), step: this.sendStep(),
      group_type: value.email_group_type, group_ids: value.email_group_type === 'individual' ? [] : value.contact_group_ids, contact_ids: value.email_contact_ids, event_id: value.email_event_id,
      trigger_ids: value.email_trigger_template_ids, schedule_time: content.schedule_time, audience_policy: content.audience_policy, fundraising_policy: content.fundraising_policy, ai_acceptance: this.sendAiAcceptance,
      schedule_date: value.notify_date instanceof Date ? this.localScheduleDate(value.notify_date) : '',
    };
  }
  scheduledAudienceLabel(): string {
    return this.form.controls.email_group_type.value === 'individual' || this.sendContent.controls.audience_policy.value === 'fixed'
      ? 'Your email will only be sent to the selected supporters who can still receive emails.'
      : 'Your email will include eligible supporters who join the selected groups before it is sent.';
  }
  selectedSenderLabel(): string {
    const sender = this.verifiedEmailSenders().find(row => row['id'] === this.form.controls.from_email_address_id.value);
    return stringValue(sender?.['name'] || sender?.['email_address'] || sender?.['email']);
  }
  selectedTriggerLabels(): string {
    return this.sendableEmailTemplates().filter(row => this.form.controls.email_trigger_template_ids.value?.includes(stringValue(row['id']))).map(row => stringValue(row['name'])).join(', ');
  }
  sendOperationLabel(): string {
    if (this.testEmailSending()) return 'Sending test email...';
    if (this.savingSendDraft()) return 'Saving draft...';
    if (this.saving()) return this.emailMode() === 1 ? 'Scheduling email...' : this.emailMode() === 2 ? 'Activating automation...' : 'Submitting email...';
    return this.sendStep() === 'recipients' ? 'Checking recipients...' : 'Preparing review...';
  }
  sendDraftStatusLabel(): string {
    if (this.savingSendDraft()) return 'Saving...';
    if (this.composeStatus() === 'Unable to save') return 'Unable to save';
    if (this.form.dirty || this.sendContent.dirty || !this.sendDraftId()) return 'Unsaved changes';
    return ['Draft saved', 'Draft restored'].includes(this.composeStatus()) ? 'Draft saved' : this.composeStatus();
  }
  selectedSenderAddress(): string {
    const sender = this.verifiedEmailSenders().find(row => row['id'] === this.form.controls.from_email_address_id.value);
    return stringValue(sender?.['email_address'] || sender?.['from_email_address'] || sender?.['email']);
  }
  isDynamicScheduledAudience(): boolean {
    return this.emailMode() === 1 && this.form.controls.email_group_type.value !== 'individual'
      && this.sendContent.controls.audience_policy.value !== 'fixed';
  }
  hasDynamicFundraising(): boolean {
    const document = this.sendDocument();
    return !!document && allEmailBlocks(document).some(block => block.type === 'campaign-progress');
  }
  setFundraisingRefresh(checked: boolean | undefined): void {
    this.sendContent.controls.fundraising_policy.setValue(checked ? 'refresh' : 'frozen');
    this.sendContent.controls.fundraising_policy.markAsDirty();
  }
  scheduleTimeFormat(): string {
    return new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions().hour12 ? 'h:mm a' : 'HH:mm';
  }
  earliestScheduleDate(): Date | undefined {
    try {
      if (!this.organizationTimeZone()) return undefined;
      const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: this.organizationTimeZone(), year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).map(part => [part.type, part.value]));
      return new Date(+parts['year'], +parts['month'] - 1, +parts['day']);
    } catch { return undefined; }
  }
  organizationTimeZoneLabel(): string {
    const zone = this.organizationTimeZone();
    try {
      const name = new Intl.DateTimeFormat(undefined, { timeZone: zone, timeZoneName: 'longGeneric' })
        .formatToParts(new Date()).find(part => part.type === 'timeZoneName')?.value;
      return zone ? name + ' (' + zone.split('/').pop()!.replaceAll('_', ' ') + ')' : 'Configure your organization time zone before scheduling.';
    } catch { return 'Configure a valid organization time zone before scheduling.'; }
  }
  scheduleValidationError(): string {
    return this.emailMode() === 1 ? organizationScheduleError(this.form.controls.notify_date.value,
      this.sendContent.controls.schedule_time.value, this.organizationTimeZone()) : '';
  }
  sendScheduleLabel(): string {
    const date = this.form.controls.notify_date.value;
    if (!(date instanceof Date) || !Number.isFinite(date.getTime())) return 'Choose a schedule date';
    const time = this.sendScheduleTime();
    return new Intl.DateTimeFormat(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(date)
      + (time ? ' at ' + new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' }).format(time) : '')
      + ' · ' + this.organizationTimeZoneLabel();
  }
  refreshSendTemplates(): void { this.loadSendTemplates(); }
  private async restoreScheduledSendTemplate(): Promise<void> {
    if (this.sendTemplate() || this.sendDraftId()) return;
    const value = this.form.getRawValue();
    await this.selectSendTemplate({ id: value.email_template_id });
    this.form.controls.email_event_id.setValue(value.email_event_id);
    if (value.name) this.form.controls.name.setValue(value.name);
    this.form.markAsPristine();
  }
  async saveSendAsTemplate(): Promise<void> {
    const name = this.sendContent.controls.template_name.value.trim();
    if (!name || this.composeBusy()) return;
    this.composeBusy.set(true);
    try {
      if (!await this.saveSendDraft()) return;
      await this.composeRequest({ action: 'save-template', name, category: this.sendContent.controls.template_category.value, draft_id: this.sendDraftId(), revision: this.sendDraftRevision });
      this.composeStatus.set('A separate reusable template was saved. Your email draft is unchanged.');
    } catch (error) { this.composeError.set(validationErrorMessage(error, 'Unable to save a reusable template. Your draft is retained.')); }
    finally { this.composeBusy.set(false); }
  }
  async previewSelectedSendTemplate(): Promise<void> {
    if (this.composeBusy() || !this.sendTemplate()) return;
    this.previewTemplate({ ...this.sendTemplate(), resource_id: '', template_type: 'custom',
      subject: this.form.controls.subject.value,
      preview_text: this.sendContent.controls.preview_text.value,
      message: this.sendContent.controls.message.value,
      editor_json: this.sendDocument() ? JSON.stringify({ ...this.sendDocument(), previewText: this.sendContent.controls.preview_text.value }) : null });
  }
  private localScheduleDate(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
  async saveSendDraft(options: { background?: boolean } = {}): Promise<boolean> {
    if (this.savingSendDraft()) return false;
    if (!this.sendTemplate()) { this.composeError.set('Choose a template before saving your email draft.'); return false; }
    this.savingSendDraft.set(true);
    this.composeError.set(''); this.composeStatus.set('Saving draft…');
    try {
      const payload = this.sendDraftPayload();
      const result = await this.composeRequest({ action: 'save', draft_id: this.sendDraftId(), revision: this.sendDraftRevision, draft: payload });
      this.sendDraftId.set(stringValue(result['draft_id'])); this.sendDraftRevision = stringValue(result['revision']);
      this.sendLastSavedPayload = JSON.stringify(payload);
      const unchanged = JSON.stringify(payload) === JSON.stringify(this.sendDraftPayload());
      if (unchanged) { this.form.markAsPristine(); this.sendContent.markAsPristine(); }
      this.composeStatus.set(unchanged ? 'Draft saved' : 'New changes are not saved yet');
      // Background persistence must not navigate: router scrolling can move the
      // viewport and disrupt the active editor. Creation/opening owns the draft URL.
      if (!options.background && this.route.snapshot.queryParamMap.get('draft') !== this.sendDraftId()) {
        await this.router.navigate([], { relativeTo: this.route, queryParams: { draftOrg: this.organizationId(), draft: this.sendDraftId() }, queryParamsHandling: 'merge', replaceUrl: true });
      }
      return unchanged;
    } catch (error) { this.composeError.set(errorMessage(error, 'Unable to save the draft. Your changes remain on this page.')); this.composeStatus.set('Unable to save'); return false; }
    finally { this.savingSendDraft.set(false); }
  }
  private async dismissUnavailableDraftLink(): Promise<void> {
    await this.router.navigate([], { relativeTo: this.route, queryParams: { draft: null, draftOrg: null }, queryParamsHandling: 'merge', replaceUrl: true });
    this.draftLinkNotice.set('This draft is unavailable in the current organization. Check your organization or choose another draft.');
    this.sendDraftPickerOpen.set(!!this.sendDrafts().length || !!this.sendDraftCursor());
  }
  async openSendDraft(id: string, fromLink = false): Promise<void> {
    if ((this.form.dirty || this.sendContent.dirty) && !await confirmAction('Open another draft and discard unsaved changes?', { cssClass: 'platform-dialog-accent-header' })) return;
    this.composeBusy.set(true); this.composeError.set('');
    try {
      this.draftLinkNotice.set('');
      const linkOrg = fromLink && this.route.snapshot.queryParamMap.get('draftOrg');
      if (linkOrg && linkOrg !== this.organizationId()) return await this.dismissUnavailableDraftLink();
      // Older links have no organization hint. The API remains authoritative,
      // including for shared drafts outside the first page of personal drafts.
      let result: Record<string, unknown>;
      try {
        result = await this.composeRequest({ action: 'read', draft_id: id });
      } catch (error) {
        if (fromLink && (error as { status?: number })?.status === 400 &&
            this.organizationId() === this.emailOrganizationId && this.route.snapshot.queryParamMap.get('draft') === id)
          return await this.dismissUnavailableDraftLink();
        throw error;
      }
      if (result['lifecycle_status'] && result['lifecycle_status'] !== 'draft') {
        this.composeError.set('This email has already been submitted. Open Email Communications to review its status or create a new copy.');
        return;
      }
      const draft = result['draft'] as Record<string, unknown>;
      const template = draft['template'] as Record<string, unknown>;
      this.submissionOutcome.set('idle'); this.submissionReceipt.set(''); this.acceptedSentEmailId = '';
      this.sendDraftId.set(id); this.sendDraftRevision = stringValue(result['revision']);
      this.sendTemplate.set({ ...template, email_template_id: draft['source_template_id'] });
      this.sendDocument.set(draft['editor_json'] ? JSON.parse(String(draft['editor_json'])) : null);
      this.restoreFundraiserConfiguration(draft['featured_resource_configuration'] as FeaturedResourceConfiguration | undefined);
      this.emailMode.set(Number(draft['mode']) || 0);
      this.form.patchValue({ name: stringValue(draft['name']), subject: stringValue(draft['subject']), body: stringValue(draft['description']),
        email_template_id: stringValue(draft['source_template_id']), from_email_address_id: stringValue(draft['sender_id']),
        email_group_type: stringValue(draft['group_type']), email_contact_ids: (draft['contact_ids'] || []) as string[], contact_group_ids: (draft['group_ids'] || []) as string[],
        email_event_id: stringValue(draft['event_id']), email_trigger_template_ids: (draft['trigger_ids'] || []) as string[],
        notify_date: draft['schedule_date'] ? new Date(String(draft['schedule_date']) + 'T12:00:00') : null });
      this.sendAiAcceptance = stringValue(draft['ai_acceptance']);
      this.sendContent.patchValue({ message: stringValue(draft['message']), preview_text: stringValue(draft['preview_text']), schedule_time: stringValue(draft['schedule_time']) || '09:00', audience_policy: stringValue(draft['audience_policy']) || 'dynamic', fundraising_policy: stringValue(draft['fundraising_policy']) || 'refresh' });
      this.selectEmailTemplate(true); this.form.controls.body.setValue(stringValue(draft['description'])); this.loadEmailGroups(true);
      // A restored review must be rendered and revalidated before confirmation.
      this.sendStep.set('customize');
      this.sendRecipientsExpanded.set(draft['step'] === 'recipients' || !((draft['group_ids'] as unknown[])?.length || (draft['contact_ids'] as unknown[])?.length || draft['group_type'] === 'all'));
      this.sendDetailsExpanded.set(!this.form.controls.subject.value?.trim() || !this.form.controls.from_email_address_id.value);
      this.choosingSendTemplate.set(false);
      this.sendPreview.set('');
      this.sendAiUndo.set(null);
      await this.router.navigate([], { relativeTo: this.route, queryParams: { draftOrg: this.organizationId(), draft: id, template: null }, queryParamsHandling: 'merge', replaceUrl: true });
      this.form.markAsPristine(); this.sendContent.markAsPristine(); this.sendLastSavedPayload = JSON.stringify(this.sendDraftPayload()); this.composeStatus.set('Draft restored');
    } catch (error) { this.composeError.set(errorMessage(error, 'Unable to reopen this draft.')); }
    finally { this.composeBusy.set(false); }
  }
  async continueSendComposer(): Promise<void> {
    if (this.submissionOutcome() !== 'idle' || this.composeBusy() || this.savingSendDraft()) return;
    if (this.sendStep() === 'setup' && this.sendCreationChoice() === 'choose') { await this.startSelectedSendCreation(); return; }
    if (this.sendStep() === 'review' && !this.validateSelectedSendTriggers()) return;
    if (!this.sendTemplate()) { this.composeError.set('Choose an email template to continue.'); return; }
    if (!this.verifiedEmailSenders().some(sender => sender['id'] === this.form.controls.from_email_address_id.value)) {
      this.form.controls.from_email_address_id.markAsTouched();
      this.focusSendDetail('send-email-sender');
      this.sendStep.set('customize');
      this.composeError.set('Choose a verified From address to continue.'); return;
    }
    if (!this.form.controls.name.value?.trim()) {
      this.form.controls.name.markAsTouched();
      this.focusSendDetail('send-email-name');
      this.sendStep.set('customize');
      this.composeError.set('Enter an internal email name to continue. This name is for your records.'); return;
    }
    if (!this.form.controls.subject.value?.trim()) {
      this.form.controls.subject.markAsTouched();
      this.focusSendDetail('send-email-subject');
      this.sendStep.set('customize');
      this.composeError.set('Enter a subject line to continue.'); return;
    }
    this.composeError.set('');
    const documentError = this.sendDocument()
      ? validateEmail(this.sendDocument()!)
      : null;
    if (documentError) {
      const unfinished = allEmailBlocks(this.sendDocument()!).find(block => (!block.callToAction || block.resourceAction) && EMAIL_RESOURCE_KINDS[block.type] &&
        (block.resourceType !== EMAIL_RESOURCE_KINDS[block.type] || !/^[a-zA-Z0-9_-]{1,128}$/.test(block.resourceId || '')));
      if (unfinished) {
        this.sendEmailBuilder?.select(unfinished.id);
        this.composeError.set(`${emailBlockLabel(unfinished.type)} needs a fundraiser. Choose its ${EMAIL_RESOURCE_KINDS[unfinished.type]} in Create Email, or remove the unused section in the Advanced Designer.`);
      } else this.composeError.set(documentError);
      return;
    }
    this.composeBusy.set(true);
    try {
      if (!await this.saveSendDraft()) return;
      const result = await this.composeRequest({ action: 'preview', draft_id: this.sendDraftId(), revision: this.sendDraftRevision });
      this.reviewedAudienceFingerprint = stringValue(result['audience_fingerprint']);
      const summary = result['recipient_summary'] as Record<string, unknown> | undefined;
      if (summary) this.emailAudienceSummary.set({
        total: Number(summary['unique_contact_count'] ?? 0),
        eligible: Number(summary['eligible_recipient_count'] ?? 0),
        excluded: Number(summary['excluded_contact_count'] ?? 0),
        duplicateAddresses: Number(summary['duplicate_destination_count'] ?? 0),
      });
      this.sendPreview.set(stringValue(result['html'])); this.sendStep.set('review');
      this.sendReviewedPayload = JSON.stringify(this.sendDraftPayload());
    } catch (error) { this.composeError.set(validationErrorMessage(error, 'Unable to render this email. Check the content, resource selections, and button destination URLs, then retry.')); }
    finally { this.composeBusy.set(false); }
  }
  readonly testEmailExpanded = signal(false);
  readonly testEmailSending = signal(false);
  readonly testEmailFeedback = signal('');
  readonly testEmailFailed = signal(false);
  toggleTestEmail(): void {
    const address = this.sendContent.controls.test_address;
    const username = this.sessions.session()?.username || '';
    if (!this.testEmailExpanded() && address.pristine && !address.value && !Validators.email(new FormControl(username)) && username.includes('@'))
      address.setValue(username, { emitEvent: false });
    this.testEmailExpanded.update(value => !value);
  }
  isTestRecipientValid(): boolean {
    const address = this.sendContent.controls.test_address.value.trim();
    return !!address && !Validators.email(new FormControl(address));
  }
  async sendDraftTest(): Promise<void> {
    if (this.composeBusy() || this.saving() || this.savingSendDraft() || this.testEmailSending() || this.sendStep() !== 'review' || !this.isTestRecipientValid()) return;
    const address = this.sendContent.controls.test_address.value.trim();
    this.sendContent.controls.test_address.setValue(address, { emitEvent: false });
    this.composeBusy.set(true); this.testEmailSending.set(true); this.testEmailFeedback.set(''); this.testEmailFailed.set(false);
    try {
      // Tests use current content without validating or activating production delivery.
      if (this.sendReviewChanged() && !await this.saveSendDraft({ background: true })) {
        this.testEmailFailed.set(true);
        this.testEmailFeedback.set(this.composeError() || 'Your email changed while saving. Please try again.');
        return;
      }
      await this.composeRequest({ action: 'test', draft_id: this.sendDraftId(), revision: this.sendDraftRevision, test_address: address });
      this.testEmailFeedback.set('Test email accepted for delivery to ' + address + '.');
    } catch (error) {
      this.testEmailFailed.set(true);
      this.testEmailFeedback.set(errorMessage(error, "We couldn't confirm your test email. Check the inbox before trying again."));
    } finally { this.composeBusy.set(false); this.testEmailSending.set(false); }
  }
  private confirmingSend = false;
  async submitReviewedEmail(): Promise<void> {
    if (this.triggerSaveConfirmation()) return;
    if (this.confirmingSend || this.composeBusy() || this.saving() || this.sendStep() !== 'review') return;
    if (this.sendReviewChanged()) {
      this.composeError.set('The email changed. Update your review to review the latest version.'); return;
    }
    if (this.submissionOutcome() !== 'idle') { this.composeError.set('Check the previous submission status before trying again.'); return; }
    if (this.emailMode() === 1 && !this.deliveryAllowed('scheduling') || this.emailMode() === 2 && !this.deliveryAllowed('automation') || this.isDynamicScheduledAudience() && !this.deliveryAllowed('dynamic_audience')) {
      this.composeError.set('Your current subscription does not allow these delivery settings. Review your plan or choose an available option.'); return;
    }
    if (!this.validateSelectedSendTriggers()) return;
    const scheduleError = this.scheduleValidationError();
    if (scheduleError) { this.composeError.set(scheduleError); return; }
    if (!this.deliveryAudienceReady()) return;
    const confirmedPayload = JSON.stringify(this.sendDraftPayload());
    const detail = this.emailMode() === 2 ? 'Activate the selected events using this email? Activation will not send an immediate bulk email.'
      : this.emailMode() === 1 ? `Your email will begin sending on ${this.sendScheduleLabel()}. Currently eligible recipients: ${this.emailAudienceSummary()?.eligible ?? 'not checked'}.`
      : `Queue this email for approximately ${this.emailAudienceSummary()?.eligible ?? 'the selected'} eligible recipients? Eligibility is checked again before delivery.`;
    this.confirmingSend = true;
    let confirmed = false;
    try {
      confirmed = await confirmAction(detail + '\nSubject: ' + this.form.controls.subject.value
        + '\nFrom: ' + this.selectedSenderLabel() + ' <' + this.selectedSenderAddress() + '>'
        + (this.emailMode() === 2 ? '\nEvents: ' + this.selectedTriggerLabels() : '')
        + (this.isDynamicScheduledAudience() ? '\nYour recipient list will be updated before sending. The final count may increase or decrease.' : ''), { cssClass: 'platform-dialog-accent-header',
          title: this.emailMode() === 1 ? 'Review scheduled email' : this.emailMode() === 2 ? 'Review automatic email' : 'Review your email',
          confirm: this.emailMode() === 1 ? 'Schedule email' : this.emailMode() === 2 ? 'Activate automation' : 'Send email',
        });
    } finally { this.confirmingSend = false; }
    if (!confirmed || this.destroyRef.destroyed) return;
    if (confirmedPayload !== JSON.stringify(this.sendDraftPayload()) || this.sendReviewChanged()) {
      this.composeError.set('Your email changed during confirmation. Review the latest details before confirming again.');
      return;
    }
    this.composeBusy.set(true);
    try {
      const snapshot = await this.composeRequest({ action: 'snapshot', draft_id: this.sendDraftId(), revision: this.sendDraftRevision, audience_fingerprint: this.reviewedAudienceFingerprint || undefined });
      this.deliveryTemplateId = stringValue(snapshot['template_id']);
      if (!this.deliveryTemplateId) throw new Error('The delivery snapshot could not be created.');
      this.saveEmailWorkflow();
    } catch (error) { this.composeError.set(errorMessage(error, 'Unable to submit this email. Your draft is retained.')); }
    finally { this.composeBusy.set(false); }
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
    if (this.editType() !== 'email') this.reloadContactChoices();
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
    this.loadSendTemplates();
  }

  private loadSendTemplates(): void {
    const orgId = this.organizationId();
    this.sendTemplatesLoading.set(true); this.sendTemplatesError.set('');
    this.crm.getEmailTemplates(orgId, this.editType() === 'email').pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.sendTemplatesLoading.set(false))).subscribe({
      next: (response) => {
        if (orgId !== this.organizationId()) return;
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
        if (this.editType() === 'email' && this.form.controls.email_template_id.value && !this.sendTemplate())
          void this.restoreScheduledSendTemplate();
      },
      error: () => this.sendTemplatesError.set('Unable to load templates. Select Refresh templates to retry.'),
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
    if (this.editType() === 'contact') {
      const status = record['email_deliverability'];
      this.emailDeliverability.set(status && typeof status === 'object' ? status as Record<string, unknown> : null);
    }
    if (this.editType() === 'template') {
      if (!['name', 'message', 'editor_json', 'email_template_id'].some((key) => key in record)) {
        this.recordLoadError.set(true);
        this.setStatus('error', 'This email template could not be loaded. Return to the library or reload before saving.');
        return;
      }
      this.emailAutosave?.dispose();
      this.emailAutosave = null;
      this.loadedTemplate = record;
      this.importedHtml.set(!!record['import_source']);
      this.importSessionId = '';
      this.importPreviewAssets = {};
      if (this.importedHtml()) this.form.controls.body.setValidators(Validators.required);
      this.editorCategory.set(stringValue(record['editor_category']) || 'general-outreach');
      this.editorCreationSource = stringValue(record['editor_source']) || 'manual';
      this.editorDocument.set(null);
      this.editorLoadError.set('');
      if (record['editor_json']) {
        try {
          const document = JSON.parse(String(record['editor_json'])) as EmailDocument;
          const validationDocument = structuredClone(document);
          if (record['editor_source'] === 'design-copy') {
            for (const block of allEmailBlocks(validationDocument)) {
              if (block.resourceType && !block.resourceId) block.resourceId = 'unbound-draft';
            }
          }
          const error = validateEmail(validationDocument, { allowUnboundResources: this.nonprofitEditor() });
          if (error) throw new Error(error);
          this.editorDocument.set(document);
          // Saved structured templates retain the visual editor even when their source metadata changes.
          if (this.nonprofitEditor() || record['editor_source'] === 'design-copy') this.visualWorkspaceOpen.set(true);
        } catch {
          this.editorLoadError.set('This structured document cannot be edited by this version. Original content is preserved.');
        }
      }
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
          ? this.editorDocument()
            ? allEmailBlocks(this.editorDocument()!).filter(block => block.type !== 'columns').map(block => block.text || block.alt).join('\n')
            : this.importedHtml() ? stringValue(record['message'] ?? record['body']) : sanitizeTemplateBody(record['message'] ?? record['body'])
          : stringValue(record['message'] ?? record['body']),
      resource_id: stringValue(record['resource_id']).trim(),
      email_type: stringValue(record['email_type'] || 'schedule').toLowerCase(),
      template_type: stringValue(record['template_type'] || 'custom').toLowerCase(),
      show_organization_header: record['hide_top_banner'] !== true,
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
      dob: contactBirthDate(record['dob']),
      notify_date: dateValue(record['notify_date']),
    });
    if (this.editType() === 'email') {
      this.loadedScheduleRevision = stringValue(record['lifecycle_revision']);
      this.sendContent.controls.audience_policy.setValue(stringValue(record['audience_policy']) || 'dynamic');
      this.sendContent.controls.fundraising_policy.setValue(stringValue(record['fundraising_policy']) || 'refresh');
      const savedLocalTime = stringValue(record['schedule_local']);
      if (savedLocalTime) {
        this.sendContent.controls.schedule_time.setValue(savedLocalTime.slice(11, 16));
        this.form.controls.notify_date.setValue(new Date(savedLocalTime.slice(0, 10) + 'T12:00:00'));
      }
      this.savedEmailAssociation = {
        templateId: stringValue(record['template_id']),
        eventId: stringValue(record['event_id']),
      };
      this.form.patchValue({
        email_template_id: stringValue(record['template_id']),
        email_event_id: stringValue(record['event_id']),
        from_email_address_id: stringValue(record['from_address_id']),
        email_group_type: stringValue(record['group_type'] || 'managed'), email_contact_ids: valueArray(record['selected_contact_ids']),
      });
      this.loadEmailGroups(true);
      if (this.templateOptions().length && !this.sendTemplate()) void this.restoreScheduledSendTemplate();
    }
    if (this.editType() === 'template') this.initializeEmailAutosave();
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
        ...(this.importedHtml() ? {
          message: value.body,
          editor_category: this.editorCategory(),
          ...(this.importSessionId ? { import_session_id: this.importSessionId } : {}),
        } : {}),
        ...(this.editorDocument() ? {
          ...(this.convertedFromId ? { converted_from_id: this.convertedFromId } : {}),
          template_kind: 'composed',
          editor_category: this.editorCategory(),
          editor_source: this.editorCreationSource,
          editor_json: JSON.stringify(this.editorDocument()),
          editor_revision: Number(this.loadedTemplate['editor_revision'] || 0),
          template_type: 'custom',
          resource_id: '',
        } : {}),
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
        action_section: this.editorDocument()
          ? { title: '', actions: allEmailBlocks(this.editorDocument()!).flatMap(block => block.callToAction ? [block.callToAction] : []) }
          : this.callToActionForm.getRawValue(),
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
  organizationId(): string {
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

function contactIdFromResponse(response: unknown): string {
  if (typeof response === 'string') return response.trim();
  if (!response || typeof response !== 'object' || Array.isArray(response)) return '';
  const record = response as Record<string, unknown>;
  const id = crmId(record, 'contact_id', 'donor_contact_id', 'id');
  if (id) return id;
  for (const key of ['donor_contact', 'contact', 'data', 'result']) {
    const nestedId = contactIdFromResponse(record[key]);
    if (nestedId) return nestedId;
  }
  return '';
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
