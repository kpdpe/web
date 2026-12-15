import { QrDownloadComponent } from '../../shared/downloads/qr-download.component';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { NgClass, NgTemplateOutlet, UpperCasePipe } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule, DropDownTreeModule } from '@syncfusion/ej2-angular-dropdowns';
import { ColorPickerModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { finalize } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { appEnvironment } from '../../core/config/app-environment';
import { SafeResourceUrlPipe } from '../../shared/pipes/safe-resource-url.pipe';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import {
  FooterColumn,
  FooterColumnItem,
  NotificationEmail,
  OrganizationPersonalization,
  PersonalizationService,
  PersonalizationSettings,
  PersonalizationTheme,
} from './personalization.service';

type PersonalizationTabId =
  'branding' | 'pageFooter' | 'contentBlock' | 'downloads' | 'notification';

interface PersonalizationTab {
  readonly id: PersonalizationTabId;
  readonly label: string;
  readonly icon: string;
  readonly section: 'branding' | 'content' | 'settings';
}

interface TreeNode<T> {
  readonly id: string;
  readonly name: string;
  readonly data?: T;
  readonly nodeChild?: readonly TreeNode<T>[];
}

interface SelectOption {
  readonly text: string;
  readonly value: string;
}

@Component({
  selector: 'app-personalization',
  imports: [
    QrDownloadComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    ColorPickerModule,
    DropDownListModule,
    DropDownTreeModule,
    NgClass,
    NgTemplateOutlet,
    ReactiveFormsModule,
    RouterLink,
    SafeResourceUrlPipe,
    SwitchModule,
    TabSectionHeadingComponent,
    TabModule,
    TextBoxModule,
    UpperCasePipe,
  ],
  templateUrl: './personalization.page.html',
  styleUrl: './personalization.page.css',
})
export class PersonalizationPage implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly session = inject(AuthSessionService);
  private readonly personalization = inject(PersonalizationService);

  readonly tabSections = [
    { id: 'branding', label: 'Branding' },
    { id: 'content', label: 'Content' },
    { id: 'settings', label: 'Settings' },
  ] as const;
  readonly tabs: readonly PersonalizationTab[] = [
    { id: 'branding', label: 'Branding', icon: PLATFORM_ICONS.branding, section: 'branding' },
    { id: 'pageFooter', label: 'Page Footer', icon: PLATFORM_ICONS.pageFooter, section: 'content' },
    {
      id: 'contentBlock',
      label: 'Content Block Style',
      icon: PLATFORM_ICONS.contentBlockStyle,
      section: 'content',
    },
    { id: 'downloads', label: 'Downloads', icon: PLATFORM_ICONS.downloads, section: 'settings' },
    {
      id: 'notification',
      label: 'Notification',
      icon: PLATFORM_ICONS.notification,
      section: 'settings',
    },
  ];

  tabsForSection(section: PersonalizationTab['section']): readonly PersonalizationTab[] {
    return this.tabs.filter((tab) => tab.section === section);
  }

  brandingTabIndex = 0;
  readonly brandingColorGroups = [
    {
      label: 'Header & Footer',
      icon: 'bi bi-layout-text-window',
      controls: ['headerBackground', 'headerText', 'footerBackground', 'footerText'],
    },
    {
      label: 'QR Ribbon & Accent',
      icon: 'bi bi-qr-code',
      controls: ['ribbonBackground', 'ribbonText', 'accentBackground'],
    },
    {
      label: 'Buttons & Social',
      icon: 'bi bi-share',
      controls: [
        'activeButtonBackground',
        'inactiveButtonBackground',
        'activeButtonText',
        'socialButtonBackground',
      ],
    },
  ];

  readonly colorControls = [
    {
      control: 'headerBackground',
      label: 'Header Background Color',
      note: 'Note: Affects the header background.',
    },
    { control: 'headerText', label: 'Header Text Color', note: 'Note: Affects the header text.' },
    {
      control: 'ribbonBackground',
      label: 'QR Code Ribbon Background Color',
      note: 'Note: Affects the ribbon background.',
    },
    {
      control: 'ribbonText',
      label: 'QR Code Ribbon Text Color',
      note: 'Note: Affects the ribbon text.',
    },
    {
      control: 'accentBackground',
      label: 'Accent Background Color',
      note: 'Note: Affects the accent background.',
    },
    {
      control: 'activeButtonBackground',
      label: 'Active Button Background Color',
      note: 'Note: Affects the active button background.',
    },
    {
      control: 'inactiveButtonBackground',
      label: 'Inactive Button Background Color',
      note: 'Note: Affects the inactive button background.',
    },
    {
      control: 'activeButtonText',
      label: 'Active Button Text Color',
      note: 'Note: Affects the active button text color.',
    },
    {
      control: 'socialButtonBackground',
      label: 'Social Media Button Background Color',
      note: 'Note: Affects the social media button background.',
    },
    {
      control: 'footerBackground',
      label: 'Footer Background Color',
      note: 'Note: Affects the footer background.',
    },
    {
      control: 'footerText',
      label: 'Footer Text Color',
      note: 'Note: Affects the footer text color.',
    },
  ];

  readonly optionFields = { text: 'text', value: 'value' };
  readonly activeTab = signal<PersonalizationTabId>('branding');
  readonly loading = signal(false);
  readonly personalizationLoaded = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly data = signal<OrganizationPersonalization>({});
  readonly previewReloading = signal(false);
  readonly previewVersion = signal(Date.now());
  readonly selectedFooterColumn = signal(0);
  readonly selectedThemeKey = signal('default');
  readonly selectedNotificationKey = signal('');
  readonly selectedNotificationMode = signal<'default' | 'custom'>('default');

  readonly whiteLabelUrl = computed(() => {
    const organizationId = this.organizationId();
    return `${appEnvironment.campaignSiteUrl}/campaign?organizationid=${organizationId}`;
  });
  readonly previewUrl = computed(
    () => `${this.whiteLabelUrl()}&timestamp=${this.previewVersion()}`,
  );
  readonly activeTabLabel = computed(
    () => this.tabs.find((tab) => tab.id === this.activeTab())?.label ?? 'Personalization',
  );
  readonly heroTitle = computed(() => {
    const label = this.activeTabLabel();
    if (this.activeTab() === 'branding') {
      return { strong: 'Personalization', light: '' };
    }
    const parts = label.split(' ');
    return { strong: parts[0] ?? label, light: parts.slice(1).join(' ') };
  });
  readonly themeTreeFields = computed(() => ({
    dataSource: this.themeTree(),
    value: 'id',
    text: 'name',
    child: 'nodeChild',
  }));
  readonly notificationTreeFields = computed(() => ({
    dataSource: this.notificationTree(),
    value: 'id',
    text: 'name',
    child: 'nodeChild',
  }));
  readonly pageStyleOptions = computed(() => this.options(this.data().layouts?.page, 'Default'));
  readonly footerStyleOptions = computed(() =>
    this.options(this.data().layouts?.footer, 'Default'),
  );
  readonly contentStyleOptions = computed(() =>
    this.options(this.data().layouts?.content, 'Default'),
  );
  readonly contactStyleOptions = computed(() =>
    this.options(this.data().layouts?.contact, 'Default'),
  );
  readonly themeTree = computed<readonly TreeNode<PersonalizationTheme>[]>(() => {
    const brandThemes = this.data().brand_themes ?? {};
    const customThemes = this.settings().custom_brand_themes ?? {};
    return [
      {
        id: 'platform',
        name: 'Default',
        nodeChild: Object.entries(brandThemes).map(([id, theme]) => ({
          id,
          name: theme.name || id,
          data: theme,
        })),
      },
      {
        id: 'custom',
        name: 'Customized',
        nodeChild: Object.entries(customThemes)
          .filter(([id]) => !brandThemes[id])
          .map(([id, theme]) => ({ id, name: theme.name || id, data: theme })),
      },
    ];
  });
  readonly notificationTree = computed<readonly TreeNode<NotificationEmail>[]>(() => [
    {
      id: 'default',
      name: 'Default',
      nodeChild: Object.entries(this.data().notification_emails ?? {}).map(([id, email]) => ({
        id: `p_${id}`,
        name: email.name || id,
        data: email,
      })),
    },
    {
      id: 'custom',
      name: 'Customized',
      nodeChild: Object.entries(this.settings().custom_notification_emails ?? {}).map(
        ([id, email]) => ({ id: `c_${id}`, name: email.name || id, data: email }),
      ),
    },
  ]);

  readonly brandingForm = this.fb.group({
    themeName: ['', Validators.required],
    selectedTheme: [['default'] as string[], Validators.required],
    headerBackground: ['#663399'],
    headerText: ['#FFFFFF'],
    ribbonBackground: ['#0DB95D'],
    ribbonText: ['#FFFFFF'],
    accentBackground: ['#FAFAFA'],
    activeButtonBackground: ['#502488'],
    inactiveButtonBackground: ['#502488'],
    activeButtonText: ['#FFFFFF'],
    socialButtonBackground: ['#663399'],
    footerBackground: ['#663399'],
    footerText: ['#FFFFFF'],
  });
  readonly pageLayoutForm = this.fb.group({
    pageLayoutStyle: ['Default', Validators.required],
    footerLayoutStyle: ['Default'],
    columns: this.fb.array([]),
  });
  readonly contentBlockForm = this.fb.group({
    channelStyle: ['Default', Validators.required],
    contactStyle: ['Default', Validators.required],
  });
  readonly notificationForm = this.fb.group({
    notificationName: ['', Validators.required],
    selectedNotification: [[] as string[], Validators.required],
    subject: [''],
    content: [''],
  });

  ngOnInit(): void {
    this.load();
  }

  get footerColumnForms(): FormArray {
    return this.pageLayoutForm.get('columns') as FormArray;
  }

  footerLinkForms(index: number): FormArray {
    return this.footerColumnForms.at(index).get('links') as FormArray;
  }

  selectTab(tab: PersonalizationTabId): void {
    this.activeTab.set(tab);
  }

  onThemeSelect(event: unknown): void {
    const id = this.eventId(event);
    if (!id || id === 'platform' || id === 'custom') {
      return;
    }
    this.applyTheme(id, this.findTheme(id));
  }

  onNotificationSelect(event: unknown): void {
    const id = this.eventId(event);
    if (!id || id === 'default' || id === 'custom') {
      return;
    }
    this.applyNotification(id);
  }

  onFooterStyleChange(event: unknown): void {
    const value = this.eventValue(event) || 'Default';
    this.buildFooterColumns(this.footerColumnCount(value), {});
  }

  addFooterLink(columnIndex: number): void {
    const links = this.footerLinkForms(columnIndex);
    if (links.length < 3) {
      links.push(this.createFooterLink(columnIndex, links.length));
    }
  }

  removeFooterLink(columnIndex: number, linkIndex: number): void {
    const links = this.footerLinkForms(columnIndex);
    if (links.length > 1) {
      links.removeAt(linkIndex);
    }
  }

  saveBranding(): void {
    if (this.brandingForm.invalid) {
      this.brandingForm.markAllAsTouched();
      this.brandingTabIndex = 0;
      return;
    }
    const form = this.brandingForm.getRawValue();
    const theme: PersonalizationTheme = {
      name: form.themeName ?? '',
      header_background_color: form.headerBackground ?? '#663399',
      header_text_color: form.headerText ?? '#FFFFFF',
      ribbon_background_color: form.ribbonBackground ?? '#0DB95D',
      ribbon_text_color: form.ribbonText ?? '#FFFFFF',
      accent_background_color: form.accentBackground ?? '#FAFAFA',
      active_button_background_color: form.activeButtonBackground ?? '#502488',
      inactive_button_text_color: form.inactiveButtonBackground ?? '#502488',
      active_button_text_color: form.activeButtonText ?? '#FFFFFF',
      social_media_button_background_color: form.socialButtonBackground ?? '#663399',
      footer_background_color: form.footerBackground ?? '#663399',
      footer_text_color: form.footerText ?? '#FFFFFF',
      type: this.themeWasModified() ? 'custom' : this.findTheme(this.selectedThemeKey())?.type,
    };
    const customThemes = { ...(this.settings().custom_brand_themes ?? {}) };
    if (this.themeWasModified()) {
      customThemes[theme.name || this.selectedThemeKey()] = theme;
    }
    this.update(
      {
        selected_theme: theme,
        custom_brand_themes: customThemes,
      },
      'Update personalization successfully',
    );
  }

  resetBranding(): void {
    const theme = this.data().brand_themes?.['default'];
    if (!theme) {
      return;
    }
    this.applyTheme('default', theme);
    this.update({ selected_theme: theme }, 'Brand theme reset to default successfully!');
  }

  savePageLayout(): void {
    if (this.pageLayoutForm.invalid) {
      this.pageLayoutForm.markAllAsTouched();
      this.errorMessage.set('Please fill in all footer column headers and link details.');
      return;
    }
    const form = this.pageLayoutForm.getRawValue();
    this.update(
      {
        selected_page_layout: form.pageLayoutStyle || 'Default',
        selected_footer_layout: form.footerLayoutStyle || 'Default',
        footer_columns: this.footerColumnsPayload(),
      },
      'Page layout saved successfully',
    );
  }

  resetPageLayout(): void {
    this.pageLayoutForm.patchValue({ pageLayoutStyle: 'Default', footerLayoutStyle: 'Default' });
    this.buildFooterColumns(0, {});
    this.update(
      { selected_page_layout: 'Default', selected_footer_layout: 'Default', footer_columns: {} },
      'Page Layout reset to default successfully!',
    );
  }

  saveContentBlock(): void {
    if (this.contentBlockForm.invalid) {
      this.contentBlockForm.markAllAsTouched();
      return;
    }
    const form = this.contentBlockForm.getRawValue();
    this.update(
      {
        selected_content_layout: form.channelStyle || 'Default',
        selected_contactt_layout: form.contactStyle || 'Default',
      },
      'Content block style updated successfully',
    );
  }

  resetContentBlock(): void {
    const channelStyle = this.contentStyleOptions()[0]?.value ?? 'Default';
    const contactStyle = this.contactStyleOptions()[0]?.value ?? 'Default';
    this.contentBlockForm.patchValue({ channelStyle, contactStyle });
    this.update(
      { selected_content_layout: channelStyle, selected_contactt_layout: contactStyle },
      'Content block style reset to default successfully!',
    );
  }

  saveNotification(): void {
    if (this.notificationForm.invalid) {
      this.notificationForm.markAllAsTouched();
      return;
    }
    const form = this.notificationForm.getRawValue();
    const key = this.selectedNotificationKey();
    const customEmails = { ...(this.settings().custom_notification_emails ?? {}) };
    customEmails[key] = {
      name: form.notificationName || key,
      subject: form.subject || '',
      email_content: form.content || '',
      customize: true,
    };
    this.update(
      { custom_notification_emails: customEmails },
      'Notification customized successfully',
      () => this.applyNotification(`c_${key}`),
    );
  }

  resetNotification(): void {
    const key = this.selectedNotificationKey();
    const customEmails = { ...(this.settings().custom_notification_emails ?? {}) };
    delete customEmails[key];
    this.update(
      { custom_notification_emails: customEmails },
      'Notification reset to default successfully!',
      () => this.applyNotification(`p_${key}`),
    );
  }

  private load(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.errorMessage.set('No organization session is available. Sign in again and select your organization before editing personalization.');
      return;
    }
    this.loading.set(true);
    this.personalization
      .getPersonalizationData(organizationId)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.data.set(response.organization_personalization ?? {});
          this.hydrateForms();
          // Create the dropdown trees only after the data arrives: the
          // Syncfusion DropDownTree builds its nodes once from the initial
          // fields, so a tree created with the empty initial data never
          // shows the themes loaded afterwards (GIVE-3054).
          this.personalizationLoaded.set(true);
        },
        error: () => this.errorMessage.set('Unable to load personalization settings.'),
      });
  }

  private hydrateForms(): void {
    const settings = this.settings();
    const selectedTheme = this.resolveSelectedTheme(settings.selected_theme);
    this.applyTheme(selectedTheme.key, selectedTheme.theme);
    this.pageLayoutForm.patchValue({
      pageLayoutStyle: settings.selected_page_layout || 'Default',
      footerLayoutStyle: settings.selected_footer_layout || 'Default',
    });
    this.buildFooterColumns(
      this.footerColumnCount(settings.selected_footer_layout || 'Default'),
      settings.footer_columns ?? {},
    );
    this.contentBlockForm.patchValue({
      channelStyle:
        settings.selected_content_layout || this.contentStyleOptions()[0]?.value || 'Default',
      contactStyle:
        settings.selected_contactt_layout || this.contactStyleOptions()[0]?.value || 'Default',
    });
    const firstNotification = Object.keys(this.data().notification_emails ?? {})[0];
    if (firstNotification) {
      this.applyNotification(`p_${firstNotification}`);
    }
  }

  private update(
    settingsPatch: Partial<PersonalizationSettings>,
    success: string,
    afterSave?: () => void,
  ): void {
    this.errorMessage.set('');
    this.successMessage.set('');
    const nextData: OrganizationPersonalization = {
      ...this.data(),
      personalization_settings: {
        ...this.settings(),
        ...settingsPatch,
      },
    };
    this.loading.set(true);
    this.personalization
      .updatePersonalization(this.organizationId(), nextData)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          this.data.set(nextData);
          this.successMessage.set(success);
          this.previewVersion.set(Date.now());
          this.previewReloading.set(true);
          afterSave?.();
        },
        error: () => this.errorMessage.set('Unable to save personalization settings.'),
      });
  }

  private settings(): PersonalizationSettings {
    return this.data().personalization_settings ?? {};
  }

  private organizationId(): string {
    const current = this.session.session();
    return organizationIdFor(current);
  }

  private applyTheme(key: string, theme?: PersonalizationTheme): void {
    if (!theme) {
      return;
    }
    this.selectedThemeKey.set(key);
    this.brandingForm.patchValue({
      themeName: theme.name || key,
      selectedTheme: [key],
      headerBackground: this.color(theme.header_background_color, '#663399'),
      headerText: this.color(theme.header_text_color, '#FFFFFF'),
      ribbonBackground: this.color(theme.ribbon_background_color, '#0DB95D'),
      ribbonText: this.color(theme.ribbon_text_color, '#FFFFFF'),
      accentBackground: this.color(theme.accent_background_color, '#FAFAFA'),
      activeButtonBackground: this.color(theme.active_button_background_color, '#502488'),
      inactiveButtonBackground: this.color(theme.inactive_button_text_color, '#502488'),
      activeButtonText: this.color(theme.active_button_text_color, '#FFFFFF'),
      socialButtonBackground: this.color(theme.social_media_button_background_color, '#663399'),
      footerBackground: this.color(theme.footer_background_color, '#663399'),
      footerText: this.color(theme.footer_text_color, '#FFFFFF'),
    });
  }

  private resolveSelectedTheme(selectedTheme?: PersonalizationSettings['selected_theme']): {
    key: string;
    theme?: PersonalizationTheme;
  } {
    const themes = {
      ...(this.data().brand_themes ?? {}),
      ...(this.settings().custom_brand_themes ?? {}),
    };
    if (typeof selectedTheme === 'string' && themes[selectedTheme]) {
      return { key: selectedTheme, theme: themes[selectedTheme] };
    }
    const selectedName = typeof selectedTheme === 'object' ? selectedTheme.name : undefined;
    const key =
      Object.keys(themes).find(
        (themeKey) => themes[themeKey].name?.toLowerCase() === selectedName?.toLowerCase(),
      ) || 'default';
    return { key, theme: typeof selectedTheme === 'object' ? selectedTheme : themes[key] };
  }

  private findTheme(key: string): PersonalizationTheme | undefined {
    return this.data().brand_themes?.[key] ?? this.settings().custom_brand_themes?.[key];
  }

  private themeWasModified(): boolean {
    const original = this.findTheme(this.selectedThemeKey());
    if (!original) {
      return true;
    }
    const form = this.brandingForm.getRawValue();
    return (
      (form.themeName || '').trim() !== (original.name || this.selectedThemeKey()).trim() ||
      this.color(original.header_background_color, '') !== form.headerBackground ||
      this.color(original.header_text_color, '') !== form.headerText ||
      this.color(original.ribbon_background_color, '') !== form.ribbonBackground ||
      this.color(original.ribbon_text_color, '') !== form.ribbonText ||
      this.color(original.accent_background_color, '') !== form.accentBackground ||
      this.color(original.active_button_background_color, '') !== form.activeButtonBackground ||
      this.color(original.inactive_button_text_color, '') !== form.inactiveButtonBackground ||
      this.color(original.active_button_text_color, '') !== form.activeButtonText ||
      this.color(original.social_media_button_background_color, '') !==
        form.socialButtonBackground ||
      this.color(original.footer_background_color, '') !== form.footerBackground ||
      this.color(original.footer_text_color, '') !== form.footerText
    );
  }

  private applyNotification(treeId: string): void {
    const isCustom = treeId.startsWith('c_');
    const key = treeId.substring(2);
    const email = isCustom
      ? this.settings().custom_notification_emails?.[key]
      : this.data().notification_emails?.[key];
    if (!email) {
      return;
    }
    this.selectedNotificationKey.set(key);
    this.selectedNotificationMode.set(isCustom ? 'custom' : 'default');
    this.notificationForm.patchValue({
      selectedNotification: [treeId],
      notificationName: email.name || key,
      subject: email.subject || '',
      content: email.email_content || '',
    });
  }

  private buildFooterColumns(count: number, existing: Record<string, FooterColumn>): void {
    this.footerColumnForms.clear();
    for (let i = 0; i < count; i += 1) {
      const data = existing[String(i + 1)] ?? {};
      const links = this.fb.array(
        (data.items?.length ? data.items : [{}]).map((item, index) =>
          this.createFooterLink(i, index, item),
        ),
      );
      this.footerColumnForms.push(
        this.fb.group({
          columnTitle: [data.header || '', Validators.required],
          links,
        }),
      );
    }
    this.selectedFooterColumn.set(0);
  }

  private createFooterLink(
    columnIndex: number,
    rowIndex: number,
    item: { label?: string; link?: string } = {},
  ) {
    return this.fb.group({
      label: [item.label || '', Validators.required],
      link: [item.link || ''],
      column: [columnIndex + 1],
      row: [rowIndex + 1],
    });
  }

  private footerColumnsPayload(): Record<string, FooterColumn> {
    const payload: Record<string, FooterColumn> = {};
    this.footerColumnForms.controls.forEach((column, index) => {
      const value = column.getRawValue();
      payload[String(index + 1)] = {
        header: value.columnTitle,
        items: (value.links ?? []).map((link: FooterColumnItem, rowIndex: number) => ({
          label: link.label || '',
          link: link.link || '',
          column: index + 1,
          row: rowIndex + 1,
        })),
      };
    });
    return payload;
  }

  private footerColumnCount(style: string): number {
    if (style === 'Mega') {
      return 3;
    }
    if (style === 'Hybrid') {
      return 2;
    }
    if (style === 'Call To Action') {
      return 1;
    }
    return 0;
  }

  private options(
    values: readonly string[] | undefined,
    fallback: string,
  ): readonly SelectOption[] {
    const next = values?.length ? values : [fallback];
    return next.map((value) => ({ text: value, value }));
  }

  private color(value: string | undefined, fallback: string): string {
    return value?.trim() || fallback;
  }

  private eventId(event: unknown): string {
    const record = event as { itemData?: Record<string, unknown> };
    return String(record.itemData?.['id'] ?? record.itemData?.['value'] ?? '');
  }

  private eventValue(event: unknown): string {
    const record = event as { value?: unknown; itemData?: Record<string, unknown> };
    return String(record.value ?? record.itemData?.['value'] ?? '');
  }
}
