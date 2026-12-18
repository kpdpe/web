import { NonprofitDatePipe, ScreenZones } from '../../shared/ui/nonprofit-date.pipe';
import { PasswordFieldComponent } from '../../shared/forms/password-field.component';
import { apiDate } from '../../shared/forms/api-date';
import { IndividualService } from '../individual/individual.service';
import { subscriptionPaymentLabel } from './subscription-payment';
import { validationErrorMessage } from '../../core/api/api-error';
import { passwordPolicyValidator } from '../../shared/forms/password-policy';
import { PasswordRequirementsComponent } from '../../shared/forms/password-requirements.component';
import { organizationDateTimeForPicker, organizationTimeZone } from '../event/event-time-zone';
import { normalizeState, usStates } from '../../shared/address-fields/address-options';
import { recordValue, recordArray as arrayValue } from '../../shared/forms/value-conversion';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ReferralDashboardComponent } from './referral-dashboard.component';
import { FilePickerComponent } from '../../shared/ui/file-picker.component';
import { SearchComponent } from '../../shared/search/search.component';
import { PHONE_PATTERN } from '../../shared/forms/contact-validators';
import { NgClass } from '@angular/common';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DatePickerModule } from '@syncfusion/ej2-angular-calendars';
import { DropDownListModule, MultiSelectModule } from '@syncfusion/ej2-angular-dropdowns';
import { GridModule, PageService, SearchService, SortService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule, UploaderModule, SelectedEventArgs } from '@syncfusion/ej2-angular-inputs';
import { DialogModule, DialogUtility } from '@syncfusion/ej2-angular-popups';
import { finalize, forkJoin, of, switchMap } from 'rxjs';
import { AuthService } from '../../core/auth/auth.service';
import { AuthSession, AuthSessionService } from '../../core/auth/auth-session.service';
import { MyAccountMessage, MyAccountService } from './my-account.service';

type AccountTab =
  | 'profile'
  | 'organization'
  | 'security'
  | 'messages'
  | 'referrals'
  | 'banking'
  | 'subscription'
  | 'social';
type AccountMenuSectionId = 'organization' | 'billing' | 'programs' | 'account';

interface MenuItem {
  readonly id: AccountTab;
  readonly label: string;
  readonly route: readonly unknown[];
  readonly icon: string;
  readonly section: AccountMenuSectionId;
  readonly organizationOnly?: boolean;
}

interface MenuSection {
  readonly id: AccountMenuSectionId;
  readonly label: string;
}

interface GridRow {
  readonly [key: string]: unknown;
}

@Component({
  selector: 'app-my-account-page',
  imports: [NonprofitDatePipe, PasswordFieldComponent,
    PasswordRequirementsComponent,
    AccountWorkspaceHeaderComponent,
    ReferralDashboardComponent,
    SearchComponent,
    ButtonModule,
    DatePickerModule,
    DialogModule,
    DropDownListModule,
    FilePickerComponent,
    GridModule,
    MultiSelectModule,
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
    UploaderModule,
  ],
  providers: [ScreenZones, PageService, SearchService, SortService],
  templateUrl: './my-account.page.html',
  styleUrl: './my-account.page.css',
})
export class MyAccountPage implements OnInit {
  readonly compareGridDates = compareGridDates;
  private readonly accounts = inject(MyAccountService);
  private readonly auth = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly sessions = inject(AuthSessionService);
  private readonly individual = inject(IndividualService);
  readonly paymentRows = signal<readonly GridRow[]>([]);

  readonly session = this.sessions.session;
  accountHome(): string {
    return !['organization', 'staff'].includes(
      this.session()?.accountType.trim().toLowerCase() || '',
    )
      ? '/individualdashboard'
      : '/dashboard';
  }
  accountHomeLabel(): string {
    return this.session()?.accountType.toLowerCase() === 'individual'
      ? 'My Account'
      : 'Management Console';
  }
  readonly loading = signal(false);
  readonly activeTab = signal<AccountTab>('profile');
  readonly statusMessage = signal('');
  readonly statusType = signal<'success' | 'error' | 'info'>('info');
  readonly profileImagePreview = signal('');
  readonly profileImageRemoved = signal(false);
  readonly rawProfile = signal<Record<string, unknown>>({});
  readonly organizationLogoPreview = signal('');
  readonly organizationLogoReading = signal(false);
  readonly organizationTypes = signal<readonly Record<string, unknown>[]>([]);
  readonly mfaSetup = signal<Record<string, unknown> | null>(null);
  readonly messages = signal<readonly MyAccountMessage[]>([]);
  readonly bankingActivities = signal<readonly GridRow[]>([]);
  bankingSearch = '';
  readonly subscription = signal<Record<string, unknown> | null>(null);
  readonly socialConnections = signal<readonly Record<string, unknown>[]>([]);
  readonly composeOpen = signal(false);
  private readonly uploadedOrganizationLogo = signal('');
  private readonly deleteOrganizationLogo = signal(false);
  private bankingActivitiesRequestId = 0;

  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly subscriptionAddonsPageSettings = { pageSize: 10, pageSizes: [10, 20, 50] };
  readonly states = usStates;
  readonly stateFields = { text: 'name', value: 'name' };
  readonly years = Array.from({ length: 8 }, (_, index) => new Date().getFullYear() - index);
  readonly months = [
    { name: 'All', value: 0 },
    { name: 'January', value: 1 },
    { name: 'February', value: 2 },
    { name: 'March', value: 3 },
    { name: 'April', value: 4 },
    { name: 'May', value: 5 },
    { name: 'June', value: 6 },
    { name: 'July', value: 7 },
    { name: 'August', value: 8 },
    { name: 'September', value: 9 },
    { name: 'October', value: 10 },
    { name: 'November', value: 11 },
    { name: 'December', value: 12 },
  ];
  readonly monthFields = { text: 'name', value: 'value' };
  readonly organizationTypeFields = { text: 'name', value: 'category_id' };
  readonly mfaMethods = [
    { method: 'SMS / Text Message', value: 'SMS' },
    { method: 'Authentication App', value: 'TOTP' },
  ];
  readonly mfaFields = { text: 'method', value: 'value' };
  readonly socialPlatforms = ['facebook', 'google'];
  readonly menuSections: readonly MenuSection[] = [
    { id: 'organization', label: 'Organization' },
    { id: 'billing', label: 'Billing' },
    { id: 'programs', label: 'Programs' },
    { id: 'account', label: 'Account' },
  ];

  readonly menu: readonly MenuItem[] = [
    {
      id: 'organization',
      label: 'Organization',
      route: ['/account/organizationprofile'],
      icon: PLATFORM_ICONS.organization,
      section: 'organization',
      organizationOnly: true,
    },
    {
      id: 'profile',
      label: 'Contact Details',
      route: ['/account/profile'],
      icon: PLATFORM_ICONS.contactDetails,
      section: 'organization',
    },
    {
      id: 'subscription',
      label: 'Subscription',
      route: ['/account/subscription'],
      icon: PLATFORM_ICONS.subscription,
      section: 'billing',
      organizationOnly: true,
    },
    {
      id: 'banking',
      label: 'Payment Activities',
      route: ['/account/bankingactivities'],
      icon: PLATFORM_ICONS.paymentActivities,
      section: 'billing',
    },
    {
      id: 'referrals',
      label: 'Referral',
      route: ['/account/referrals'],
      icon: PLATFORM_ICONS.referral,
      section: 'programs',
    },
    {
      id: 'messages',
      label: 'Messages',
      route: ['/account/messages'],
      icon: PLATFORM_ICONS.messages,
      section: 'account',
    },
    {
      id: 'security',
      label: 'Security Settings',
      route: ['/account/changepassword'],
      icon: PLATFORM_ICONS.securitySettings,
      section: 'account',
    },
  ];

  readonly visibleMenu = computed(() => {
    const session = this.session();
    const organization = this.isOrganizationAccount(session);
    if (session?.accountType.trim().toLowerCase() === 'staff') {
      return this.menu
        .filter((item) => ['profile', 'messages', 'security'].includes(item.id))
        .map((item) => ({ ...item, section: 'account' as const }));
    }
    return this.menu.filter(
      (item) =>
        (!item.organizationOnly || organization) &&
        !(
          item.id === 'referrals' &&
          ['individual', 'user'].includes(session?.accountType.trim().toLowerCase() || '')
        ),
    );
  });

  readonly visibleMenuSections = computed(() => {
    const items = this.visibleMenu();
    return this.menuSections.filter((section) => items.some((item) => item.section === section.id));
  });

  readonly profileForm = this.fb.nonNullable.group({
    username: [''],
    email: ['', [Validators.required, Validators.email]],
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    dob: [null as Date | null],
    phone: [''],
    address: [''],
    city: [''],
    state: [''],
    image: [''],
  });

  readonly timeZones = ['UTC', ...Intl.supportedValuesOf('timeZone')];
  private organizationGeography: Record<string, unknown> = {};

  readonly organizationForm = this.fb.nonNullable.group({
    organizationName: [''],
    description: [''],
    ein: [''],
    url: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.pattern(PHONE_PATTERN)],
    incorporationDate: [null as Date | null],
    registrationType: [''],
    address: [''],
    city: [''],
    state: [''],
    organizationTypes: [[] as string[]],
    timeZone: [''],
  });

  readonly passwordForm = this.fb.nonNullable.group({
    currentPassword: ['', Validators.required],
    newPassword: [
      '',
      [
        Validators.required,
        passwordPolicyValidator,
      ],
    ],
  });

  readonly mfaForm = this.fb.nonNullable.group({
    method: ['SMS', Validators.required],
    phone: [''],
    code: [''],
  });

  readonly composeForm = this.fb.nonNullable.group({
    to: ['', Validators.required],
    subject: ['', Validators.required],
    message: ['', Validators.required],
  });

  readonly bankingFilterForm = this.fb.nonNullable.group({
    year: [new Date().getFullYear()],
    month: [0],
  });

  readonly mfaEnabled = computed(() => {
    const setup = this.mfaSetup();
    return Boolean(setup?.['sms_enabled'] || setup?.['totp_enabled']);
  });

  readonly totpQrCode = computed(() =>
    String(
      (this.mfaSetup()?.['totp_method_data'] as Record<string, unknown> | undefined)?.[
        'qrcode_url'
      ] ?? '',
    ),
  );

  readonly subscriptionPlan = computed(() => {
    const sub = this.subscription();
    const info = sub?.['current_subscription_info'] as Record<string, unknown> | undefined;
    return this.titleCase(String(info?.['subscription'] ?? ''));
  });

  readonly subscriptionCycle = computed(() => {
    const sub = this.subscription();
    const info = sub?.['current_subscription_info'] as Record<string, unknown> | undefined;
    return this.titleCase(
      String(info?.['billing_cycle'] ?? info?.['subscription_billing_cycle'] ?? ''),
    );
  });

  readonly defaultPaymentSource = computed(() => {
    const payment = this.subscription()?.['default_payment_source'] as
      Record<string, unknown> | undefined;
    return subscriptionPaymentLabel(payment, this.paymentRows());
  });

  readonly subscriptionAddons = computed(() => {
    const details = this.session()?.subscriptionDetails;
    const addOns = details?.['subscription_addons'];
    return Array.isArray(addOns) ? (addOns as readonly GridRow[]) : [];
  });

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      const tab = (data['accountTab'] as AccountTab | undefined) ?? 'profile';
      if (this.session()?.accountType.trim().toLowerCase() === 'staff' &&
          !this.visibleMenu().some((item) => item.id === tab)) {
        this.activeTab.set('profile');
        void this.router.navigateByUrl('/account/profile', { replaceUrl: true });
        return;
      }
      this.activeTab.set(tab);
      this.loadCurrentTab();
    });

    this.loadProfile();
    this.loadMfaSetup();
    this.completeSocialCallbackIfNeeded();
  }

  goTo(item: MenuItem): void {
    this.router.navigate(item.route);
  }

  menuItemsForSection(section: AccountMenuSectionId): readonly MenuItem[] {
    return this.visibleMenu().filter((item) => item.section === section);
  }

  activeLabel(): string {
    return this.menuLabel(this.menu.find((item) => item.id === this.activeTab()) ?? this.menu[0]);
  }

  menuLabel(item: MenuItem): string {
    return item.id === 'profile' && !this.isOrganizationAccount(this.session())
      ? 'Profile'
      : item.label;
  }

  pageTitle(): string {
    const label = this.activeLabel();
    if (label === 'Payment Activities') return 'Payment';
    if (label === 'Security Settings') return 'Account';
    if (label === 'Contact Details') return 'Account';
    return label.split(' ')[0] || 'My';
  }

  pageTitleAccent(): string {
    const label = this.activeLabel();
    if (label === 'Payment Activities') return 'Activities';
    if (label === 'Security Settings') return 'Security';
    if (label === 'Contact Details') return 'Profile';
    const [, ...rest] = label.split(' ');
    return rest.join(' ') || 'Account';
  }

  loadCurrentTab(): void {
    const tab = this.activeTab();
    if (tab === 'messages') this.loadMessages();

    if (tab === 'banking') {
      this.loadBankingActivities();
      if (this.isOrganizationAccount(this.session())) {
        this.loadSubscription();
      }
    }
    if (tab === 'subscription') this.loadSubscription();
    if (tab === 'social') this.loadSocialConnections();
  }

  readonly isOrganization = computed(() => this.isOrganizationAccount(this.session()));

  paymentSourceRoute(): string {
    return this.isOrganization() ? '/paymentsources' : '/individualdashboard/settings';
  }

  paymentSourceQueryParams(): Record<string, string> | undefined {
    return this.isOrganization() ? { returnTo: 'banking' } : undefined;
  }

  inputValue(event: Event): string {
    return event.target instanceof HTMLInputElement ? event.target.value : '';
  }

  loadProfile(): void {
    const session = this.requireSession();
    if (!session) return;

    this.loading.set(true);
    this.accounts
      .getProfile(session)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (profile) => {
          this.rawProfile.set(profile);
          this.patchProfileForms(profile);
        },
        error: () => this.setStatus('error', 'Unable to load account profile.'),
      });

    if (this.isOrganizationAccount(session)) {
      this.accounts.getOrganizationTypes(session).subscribe({
        next: (types) => this.organizationTypes.set(types),
        error: () => this.organizationTypes.set([]),
      });
    }
  }

  cancelProfile(): void {
    void this.router.navigateByUrl(this.accountHome());
  }

  saveProfile(): void {
    const session = this.requireSession();
    if (!session || this.loading()) return;
    this.profileForm.controls.firstName.setValue(this.profileForm.controls.firstName.value.trim());
    this.profileForm.controls.lastName.setValue(this.profileForm.controls.lastName.value.trim());
    this.profileForm.markAllAsTouched();
    if (this.profileForm.invalid) {
      this.setStatus(
        'error',
        'Please complete the required first and last names and check the highlighted fields.',
      );
      return;
    }

    const values = this.profileForm.getRawValue();
    const savedProfile = this.rawProfile();
    const savedCareOf = firstRecord(savedProfile['care_ofs']);
    const profileImage = this.profileImageRemoved() ? '' : values.image || this.profileImagePreview();
    const profile = {
      first_name: values.firstName.trim(),
      last_name: values.lastName.trim(),
      image: profileImage,
      image_url: profileImage,
      dob: values.dob ? this.formatDate(values.dob) : '0001-01-01T00:00:00',
      address: this.addressFromFlat(values.address,values.city,values.state,savedCareOf?.['address'] ?? savedProfile['address'],),
      user_name: values.username.trim(),
      phone_number: values.phone.trim(),
    };

    // Organization contact details (including the photo) belong to care_ofs.
    // The organization-level image is separate from the account contact avatar.
    const payload = this.isOrganizationAccount(session)
      ? { care_ofs: [{ ...profile, email: values.email.trim() }] }
      : profile;
    this.saveProfilePayload(session, payload, 'Profile Updated Successfully');
  }

  saveOrganizationProfile(): void {
    const session = this.requireSession();
    if (!session || this.loading()) return;
    this.organizationForm.markAllAsTouched();
    if (this.organizationForm.invalid) {
      const message = this.organizationForm.controls.phone.hasError('pattern')
        ? 'Enter a valid 10-digit phone number.'
        : 'Enter a valid organization email address.';
      this.setStatus('error', message);
      return;
    }

    const values = this.organizationForm.getRawValue();
    const selectedTypes = values.organizationTypes.map((id) => {
      const type = this.organizationTypes().find(
        (candidate) => String(candidate['category_id']) === String(id),
      );
      return { category_id: id, category_name: String(type?.['name'] ?? '') };
    });
    const savedCareOfs = this.rawProfile()['care_ofs'];

    const profile = {
      name: values.organizationName.trim(),
      description: values.description.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      incorporation_date: values.incorporationDate
        ? this.formatDateOnly(values.incorporationDate)
        : '',
      registration_type: values.registrationType.trim(),
      url: values.url.trim(),
      businesss_address: this.addressFromFlat(
        values.address,
        values.city,
        values.state,
        this.rawProfile()['businesss_address'] ?? this.rawProfile()['address'],
      ),
      logo_image: this.uploadedOrganizationLogo(),
      delete_logo_image: this.deleteOrganizationLogo(),
      types: selectedTypes,
      geo_info: { ...this.organizationGeography, time_zone_name: values.timeZone },
      ...(Array.isArray(savedCareOfs) ? { care_ofs: arrayValue(savedCareOfs) } : {}),
    };

    this.saveProfilePayload(
      session,
      profile,
      'Organization Details Updated Successfully',
      () => this.resetOrganizationLogoChanges(),
    );
  }

  changePassword(): void {
    const session = this.requireSession();
    if (!session || this.loading()) return;
    this.passwordForm.markAllAsTouched();
    if (this.passwordForm.invalid) {
      this.setStatus(
        'error',
        'Enter your current password and a new password meeting all requirements below.',
      );
      return;
    }

    const values = this.passwordForm.getRawValue();
    this.loading.set(true);
    this.accounts
      .changePassword(session, values.currentPassword, values.newPassword)
      .pipe(
        finalize(() => {
          this.loading.set(false);
        }),
      )
      .subscribe({
        next: () => {
          this.passwordForm.reset();
          this.setStatus('success', 'Password Has Been Changed Successfully');
        },
        error: (error: unknown) => this.setStatus('error', validationErrorMessage(error, 'Unable to change password.')),
      });
  }

  toggleMfa(event: { checked?: boolean }): void {
    const session = this.requireSession();
    if (!session) return;

    if (this.loading()) return;
    const enable = Boolean(event.checked);
    const method = this.mfaForm.getRawValue().method;
    const request: Record<string, unknown> = {
      mfa_type: method,
      access_token: session.accessToken,
    };

    if (method === 'SMS') {
      request['phone_number'] = this.formatPhoneForApi(this.mfaForm.getRawValue().phone);
    }

    this.loading.set(true);
    this.accounts
      .enableMfa(session, enable, request)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.mfaSetup.set(response);
          this.setStatus(
            'success',
            enable
              ? 'Multi-Factor Authentication enabled.'
              : 'Multi-Factor Authentication disabled.',
          );
        },
        error: () => {
          this.loadMfaSetup();
          this.setStatus('error', 'Unable to update Multi-Factor Authentication.');
        },
      });
  }

  mfaMethodChanged(): void {
    this.mfaForm.controls.code.reset();
  }

  sendMfaCode(): void {
    const session = this.requireSession();
    if (!session || this.loading()) return;
    const phone = this.formatPhoneForApi(this.mfaForm.getRawValue().phone);
    if (!/^\+1\d{10}$/.test(phone)) {
      this.setStatus('error', 'Enter a valid 10-digit phone number before requesting a code.');
      return;
    }
    this.loading.set(true);
    const setup = this.mfaSetup();
    const existingPhone = this.formatPhoneForApi(String(setup?.['phone_number'] || ''));
    const request =
      setup?.['sms_enabled'] && setup?.['phone_number_confirmed'] && existingPhone === phone
        ? this.accounts.sendMfaCode(session)
        : this.accounts
            .enableMfa(session, true, {
              mfa_type: 'SMS',
              access_token: session.accessToken,
              phone_number: phone,
            })
            .pipe(switchMap(() => this.accounts.verifyMfaPhone(session, phone)));
    request.pipe(finalize(() => this.loading.set(false))).subscribe({
      next: () => this.setStatus('success', 'Verification code requested for your phone number.'),
      error: () =>
        this.setStatus('error', 'Unable to send MFA code. Check the phone number and try again.'),
    });
  }

  verifyMfaCode(): void {
    const session = this.requireSession();
    if (!session || this.loading()) return;
    const values = this.mfaForm.getRawValue();
    if (!/^\d{6}$/.test(values.code.trim())) {
      this.mfaForm.controls.code.markAsTouched();
      this.setStatus('error', 'Enter the 6-digit verification code.');
      return;
    }
    this.loading.set(true);
    this.accounts
      .verifyMfaCode(session, {
        code: values.code.trim(),
        access_token: session.accessToken,
        mfa_type: values.method,
      })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          if (response['success'] !== true) {
            this.setStatus(
              'error',
              'Verification was not confirmed. Check the code and try again.',
            );
            return;
          }
          this.mfaForm.controls.code.reset();
          this.setStatus('success', 'Multi-Factor Authentication Verified Successfully.');
          this.loadMfaSetup();
        },
        error: () => this.setStatus('error', 'Unable to verify MFA code.'),
      });
  }

  loadMessages(): void {
    const session = this.requireSession();
    if (!session) return;

    this.accounts.getMessages(session).subscribe({
      next: (messages) =>
        this.messages.set(
          [...messages]
            .map((message) => ({
              ...message,
              from_account_name: message.from_account_name?.trim() || '—',
              message: message.message?.trim() || message.message_content?.trim() || '',
              message_datetime_str: message.create_date || '',
            }))
            .sort((a, b) =>
              String(b.create_date ?? '').localeCompare(String(a.create_date ?? '')),
            ),
        ),
      error: () => this.setStatus('error', 'Unable to load messages.'),
    });
  }

  openCompose(): void {
    this.statusMessage.set('');
    this.composeForm.reset();
    this.composeOpen.set(true);
  }

  messageFromName(): string {
    const session = this.session();
    const profile = this.rawProfile();
    const profileName =
      session?.accountType.trim().toLowerCase() === 'organization'
        ? session.username || profile['name'] || profile['display_name']
        : profile['user_name'] || profile['username'] || session?.username;
    return String(profileName ?? '').trim();
  }

  sendMessage(): void {
    const session = this.requireSession();
    if (!session || this.loading()) return;
    for (const control of Object.values(this.composeForm.controls))
      control.setValue(control.value.trim());
    this.composeForm.markAllAsTouched();
    if (this.composeForm.invalid) {
      this.setStatus('error', 'Enter a recipient, subject, and message before sending.');
      return;
    }
    this.loading.set(true);

    const values = this.composeForm.getRawValue();
    this.accounts
      .createMessage(session, {
        account_id: session.accountId,
        to_account_id: '',
        to_account_name: values.to.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
      })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          this.composeOpen.set(false);
          this.setStatus('success', 'New Message created successfully');
          this.loadMessages();
        },
        error: () => this.setStatus('error', 'Unable to send message.'),
      });
  }

  private confirmAction(content: string): Promise<boolean> {
    return new Promise((resolve) => {
      const dialog = DialogUtility.confirm({
        title: 'Confirm action',
        content,
        showCloseIcon: true,
        closeOnEscape: true,
        okButton: { text: 'Confirm', cssClass: 'platform-action-forward', icon: 'bi bi-check2-circle',
          click: () => {
            resolve(true);
            dialog.hide();
          },
        },
        cancelButton: { text: 'Cancel', cssClass: 'platform-action-stop', icon: 'bi bi-x-lg',
          click: () => {
            resolve(false);
            dialog.hide();
          },
        },
        close: () => {
          resolve(false);
          dialog.destroy();
        },
      });
    });
  }

  async deleteMessage(message: MyAccountMessage): Promise<void> {
    const session = this.requireSession();
    const messageId = message.message_id;
    if (!session || !messageId || !(await this.confirmAction('Delete Message?'))) return;

    this.accounts
      .deleteMessage(session, messageId, {
        account_id: session.accountId,
        message_id: messageId,
      })
      .subscribe({
        next: () => {
          this.setStatus('success', 'Message Deleted Successfully');
          this.loadMessages();
        },
        error: () => this.setStatus('error', 'Unable to delete message.'),
      });
  }

  async deleteAllMessages(): Promise<void> {
    const session = this.requireSession();
    const messageIds = this.messages()
      .map((message) => message.message_id)
      .filter(Boolean);
    if (!session || !messageIds.length || !(await this.confirmAction('Delete All Messages?')))
      return;

    this.accounts
      .deleteAllMessages(session, {
        account_id: session.accountId,
        all_messages: true,
        message_ids: messageIds,
      })
      .subscribe({
        next: () => {
          this.setStatus('success', 'All Messages Deleted Successfully');
          this.loadMessages();
        },
        error: () => this.setStatus('error', 'Unable to delete messages.'),
      });
  }

  onBankingYearChange(event: { value?: unknown; itemData?: { value?: unknown } | null }): void {
    const raw =
      event?.value ?? event?.itemData?.value ?? this.bankingFilterForm.controls.year.value;
    const year = raw === null || raw === '' ? 0 : Number(raw);
    if (Number.isFinite(year) && this.bankingFilterForm.controls.year.value !== year) {
      this.bankingFilterForm.controls.year.setValue(year, { emitEvent: false });
    }
    this.loadBankingActivities();
  }

  onBankingMonthChange(event: { value?: unknown; itemData?: { value?: unknown } | null }): void {
    const raw =
      event?.value ?? event?.itemData?.value ?? this.bankingFilterForm.controls.month.value;
    const month = raw === null || raw === '' ? 0 : Number(raw);
    if (Number.isFinite(month) && this.bankingFilterForm.controls.month.value !== month) {
      this.bankingFilterForm.controls.month.setValue(month, { emitEvent: false });
    }
    this.loadBankingActivities();
  }

  loadBankingActivities(): void {
    const session = this.requireSession();
    if (!session) return;

    const filters = this.bankingFilterForm.getRawValue();
    const selectedYear = Number(filters.year) || 0;
    const selectedMonth = Number(filters.month) || 0;
    const requestId = ++this.bankingActivitiesRequestId;
    this.accounts
      .getBankingActivities(session, selectedYear, selectedMonth)
      .subscribe({
        next: (response) => {
          if (requestId !== this.bankingActivitiesRequestId) return;
          const activities = arrayValue(response['bank_activities'])
            .filter((activity) => {
              if (!activity['post_date']) return selectedYear === 0 && selectedMonth === 0;
              const postDate = this.bankingActivityDate(activity['post_date']);
              if (Number.isNaN(postDate.getTime())) return false;
              if (selectedYear > 0 && postDate.getFullYear() !== selectedYear) return false;
              if (selectedMonth > 0 && postDate.getMonth() + 1 !== selectedMonth) return false;
              return true;
            })
            .map((activity) => {
              const postDate = activity['post_date']
                ? this.bankingActivityDate(activity['post_date'])
                : null;
              return {
                transactionDateStr:
                  postDate && !Number.isNaN(postDate.getTime())
                    ? this.formatDate(postDate)
                    : '',
                sourceType: this.titleCase(
                  String(activity['tranaction_type'] ?? activity['sourceType'] ?? ''),
                ),
                amount: Number(activity['amount'] ?? 0),
                transferType: this.titleCase(
                  String(activity['transfer_type'] ?? activity['transferType'] ?? ''),
                ),
                description: this.titleCase(String(activity['description'] ?? '')),
              };
            });
          this.bankingActivities.set(activities);
        },
        error: () => {
          if (requestId === this.bankingActivitiesRequestId) {
            this.setStatus('error', 'Unable to load banking activities.');
          }
        },
      });
  }

  private bankingActivityDate(value: unknown): Date {
    const text = String(value ?? '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return apiDate(text);
    const timeZone = organizationTimeZone(this.rawProfile()) || 'America/Los_Angeles';
    return organizationDateTimeForPicker(value, timeZone) ?? apiDate(value);
  }

  loadSubscription(): void {
    const session = this.requireSession();
    if (!session || !this.isOrganizationAccount(session)) return;

    this.paymentRows.set([]);
    this.individual.getPaymentRows(session).subscribe({
      next: (rows) => {
        if (this.session() === session) this.paymentRows.set(rows);
      },
      error: () => {
        if (this.session() === session)
          this.setStatus('error', 'Unable to load saved card details. Reopen Subscription to retry.');
      },
    });
    this.accounts.getSubscription(session).subscribe({
      next: (subscription) => {
        if (this.session() === session) this.subscription.set(subscription);
      },
      error: () => this.setStatus('error', 'Unable to load subscription.'),
    });
  }

  async cancelSubscription(): Promise<void> {
    const session = this.requireSession();
    if (!session || !(await this.confirmAction('Cancel Subscription?'))) return;

    this.accounts.cancelSubscription(session).subscribe({
      next: () => {
        this.setStatus('success', 'Subscription has been canceled.');
        this.loadSubscription();
      },
      error: () => this.setStatus('error', 'Unable to cancel subscription.'),
    });
  }

  loadSocialConnections(): void {
    const session = this.requireSession();
    if (!session || !this.isOrganizationAccount(session)) return;

    this.accounts.getSocialConnections(session).subscribe({
      next: (connections) => this.socialConnections.set(connections),
      error: () => this.setStatus('error', 'Unable to load social connections.'),
    });
  }

  authorizeSocial(platform: string): void {
    const session = this.requireSession();
    if (!session) return;

    this.accounts
      .authorizeSocialConnection(
        session,
        platform,
        `${window.location.origin}/account/socialplatforms/callback`,
      )
      .subscribe({
        next: (response) => {
          const url = String(response['authorization_url'] ?? response['url'] ?? '');
          if (url) {
            window.location.href = url;
            return;
          }
          this.setStatus('success', 'Social platform authorization started.');
        },
        error: () => this.setStatus('error', 'Unable to start social platform authorization.'),
      });
  }

  signOut(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  selectOrganizationLogo(file: File): void {
    this.organizationLogoReading.set(true);
    const reader = new FileReader();
    reader.onload = () => {
      this.organizationLogoReading.set(false);
      if (typeof reader.result !== 'string' || !reader.result.startsWith('data:image/')) {
        this.setStatus('error', 'The selected organization logo is not a valid image.');
        return;
      }

      const separator = reader.result.indexOf(',');
      if (separator < 0) {
        this.setStatus('error', 'Unable to read the selected organization logo.');
        return;
      }

      this.organizationLogoPreview.set(reader.result);
      this.uploadedOrganizationLogo.set(reader.result.slice(separator + 1));
      this.deleteOrganizationLogo.set(false);
    };
    reader.onerror = () => {
      this.organizationLogoReading.set(false);
      this.setStatus('error', 'Unable to read the selected organization logo. Please try another file.');
    };
    reader.readAsDataURL(file);
  }

  removeOrganizationLogo(): void {
    this.organizationLogoPreview.set('');
    this.uploadedOrganizationLogo.set('');
    this.deleteOrganizationLogo.set(true);
  }

  cancelOrganizationChanges(): void {
    this.resetOrganizationLogoChanges();
    this.loadProfile();
  }

  selectProfileImage(event: SelectedEventArgs): void {
    const selected = event.filesData?.[0];
    const file = selected?.rawFile;
    if (!selected || selected.statusCode === '0' || !(file instanceof Blob)) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? '');
      const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      this.profileImagePreview.set(dataUrl);
      this.profileImageRemoved.set(false);
      this.profileForm.patchValue({ image: base64 });
    };
    reader.readAsDataURL(file);
  }

  removeProfileImage(): void {
    this.profileImagePreview.set('');
    this.profileForm.patchValue({ image: '' });
    this.profileImageRemoved.set(true);
  }

  formatProfilePhone(): void {
    this.profileForm.patchValue(
      { phone: this.formatPhoneDisplay(this.profileForm.getRawValue().phone) },
      { emitEvent: false },
    );
  }

  organizationAccountId(): string {
    return this.session()?.accountId.trim() || '—';
  }

  organizationCreatedOn(): string {
    const profile = this.rawProfile();
    const value = profile['created_on'];
    if (typeof value !== 'string' && !(value instanceof Date)) return '—';

    const text = typeof value === 'string' ? value.trim() : '';
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
    if (dateOnly) {
      const [, year, month, day] = dateOnly;
      const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
      if (
        date.getUTCFullYear() !== Number(year) ||
        date.getUTCMonth() !== Number(month) - 1 ||
        date.getUTCDate() !== Number(day)
      )
        return '—';
      return `${month}/${day}/${year}`;
    }

    const date = apiDate(value);
    if (!Number.isFinite(date.getTime())) return '—';
    return new Intl.DateTimeFormat('en-US', {
      timeZone: organizationTimeZone(profile) || 'America/Los_Angeles',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  }

  onOrganizationStateChange(value: unknown): void {
    this.organizationForm.controls.state.setValue(this.stateNameForForm(value));
  }

  formatOrganizationPhone(): void {
    const digits = this.organizationForm.getRawValue().phone.replace(/\D/g, '');
    const normalizedDigits =
      digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
    const formattedPhone = this.formatPhoneDisplay(normalizedDigits.slice(0, 10));
    const overflowDigits = normalizedDigits.slice(10);
    this.organizationForm.patchValue(
      {
        phone: [formattedPhone, overflowDigits].filter(Boolean).join(' '),
      },
      { emitEvent: false },
    );
  }

  formatMfaPhone(): void {
    this.mfaForm.patchValue(
      {
        phone: this.formatPhoneDisplay(this.mfaForm.getRawValue().phone).replace(/[() ]/g, ''),
      },
      { emitEvent: false },
    );
  }

  socialConnectionStatus(platform: string): string {
    return this.socialConnections().some(
      (connection) =>
        String(connection['platform'] ?? connection['social_platform']).toLowerCase() === platform,
    )
      ? 'Connected'
      : 'Not connected';
  }

  money(value: unknown): string {
    const amount = Number(value ?? 0);
    return amount.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
    });
  }

  private loadMfaSetup(): void {
    const session = this.requireSession();
    if (!session) return;

    this.accounts.setupMfa(session).subscribe({
      next: (setup) => {
        this.mfaSetup.set(setup);
        const preferred = setup.preferred_mfa === 'SOFTWARE_TOKEN_MFA' ? 'TOTP' : 'SMS';
        this.mfaForm.patchValue({
          method: preferred,
          phone: this.formatPhoneForDisplay(String(setup.phone_number ?? '')),
        });
      },
      error: () => this.mfaSetup.set(null),
    });
  }

  private completeSocialCallbackIfNeeded(): void {
    if (!this.router.url.includes('/account/socialplatforms/callback')) return;

    const session = this.requireSession();
    if (!session) return;

    const request = {
      ...this.route.snapshot.queryParams,
      organization_id: organizationIdFor(session),
      redirect_uri: `${window.location.origin}/account/socialplatforms/callback`,
    };

    this.accounts.completeSocialCallback(session, request).subscribe({
      next: () => {
        this.setStatus('success', 'Social platform connected successfully.');
        this.loadSocialConnections();
      },
      error: () => this.setStatus('error', 'Unable to complete social platform connection.'),
    });
  }

  private saveProfilePayload(
    session: AuthSession,
    profile: Record<string, unknown>,
    message: string,
    onSaved?: () => void,
  ): void {
    this.loading.set(true);
    this.accounts
      .updateProfile(session, profile)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          onSaved?.();
          this.setStatus('success', message);
          this.loadProfile();
        },
        error: () => this.setStatus('error', 'Unable to save account profile.'),
      });
  }

  private patchProfileForms(profile: Record<string, unknown>): void {
    this.organizationGeography = recordValue(profile['geo_info']) || {};
    const careOf = firstRecord(profile['care_ofs']);
    const contactAddress = recordValue(
      careOf?.['address'] ?? profile['businesss_address'] ?? profile['address'],
    );
    const organizationAddress = recordValue(profile['businesss_address'] ?? profile['address']);
    const fallbackAddress = recordValue(profile['address']);
    const imageUrl = String(careOf?.['image_url'] ?? profile['image_url'] ?? '');
    const dobValue = String(careOf?.['dob'] ?? profile['dob'] ?? '');

    this.profileImagePreview.set(imageUrl);
    this.profileImageRemoved.set(false);
    this.profileForm.patchValue({
      username: String(profile['user_name'] ?? profile['name'] ?? this.session()?.username ?? ''),
      email: String(careOf?.['email'] ?? profile['email'] ?? ''),
      firstName: String(careOf?.['first_name'] ?? profile['first_name'] ?? ''),
      lastName: String(careOf?.['last_name'] ?? profile['last_name'] ?? ''),
      dob: this.dateOrNull(dobValue),
      phone: this.formatPhoneForDisplay(
        String(careOf?.['phone_number'] ?? profile['phone_number'] ?? profile['phone'] ?? ''),
      ),
      address: [contactAddress?.['street_1'],contactAddress?.['street_2'],].filter(Boolean).join(', '),
      city: String(contactAddress?.['city'] ?? ''),
      state: this.stateNameForForm(contactAddress?.['state']),
      image: '',
    });

    const typeIds = arrayValue(profile['types']).map((type) => String(type['category_id'] ?? ''));
    const logoUrl = String(profile['logo_image_url'] ?? '').trim();
    this.organizationLogoPreview.set(logoUrl);
    const organizationState = this.stateNameForForm(
      String(organizationAddress?.['state'] ?? '').trim() ||
        String(fallbackAddress?.['state'] ?? '').trim() ||
        this.stateFromAddressText(profile['address']),
    );
    this.organizationForm.patchValue({
      organizationName: String(profile['name'] ?? profile['display_name'] ?? '').trim(),
      description: String(profile['description'] ?? '').trim(),
      ein: String(profile['ein'] ?? careOf?.['ein'] ?? ''),
      url: String(profile['url'] ?? careOf?.['url'] ?? ''),
      email: String(profile['email'] ?? careOf?.['email'] ?? ''),
      phone: this.formatPhoneForDisplay(String(profile['phone'] ?? careOf?.['phone_number'] ?? '')),
      incorporationDate: this.dateOnlyOrNull(profile['incorporation_date']),
      registrationType: String(profile['registration_type'] ?? ''),
      address: [organizationAddress?.['street_1'],organizationAddress?.['street_2'],].filter(Boolean).join(', '),
      city: String(organizationAddress?.['city'] ?? ''),
      state: organizationState,
      organizationTypes: typeIds,
      timeZone: organizationTimeZone(profile) || '',
    });
  }

  private addressFromFlat(address: string,city: string,state: string,savedAddress?: unknown,): Record<string, unknown> {
    const [street1, ...rest] = String(address ?? '').split(',');
    const addressFields = recordValue(savedAddress) || {};
    return {
      ...addressFields,
      street_1: street1?.trim() ?? '',
      street_2: rest.join(',').trim(),
      city: String(city ?? '').trim(),
      state: String(state ?? '').trim(),
    };
  }

  private stateFromAddressText(value: unknown): string {
    if (typeof value !== 'string') return '';
    const parts = value
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);
    for (let index = parts.length - 1; index >= 0; index -= 1) {
      const candidate = parts[index].replace(/\s+\d{5}(?:-\d{4})?$/, '').trim();
      const upper = candidate.toUpperCase();
      const matched = usStates.find(
        (state) => state.code === upper || state.name.toUpperCase() === upper,
      );
      if (matched) return matched.name;
    }
    return '';
  }

  private stateNameForForm(value: unknown): string {
    const text = String(value ?? '').trim();
    const stateCode = normalizeState(text);
    return usStates.find((state) => state.code === stateCode)?.name ?? text;
  }

  private requireSession(): AuthSession | null {
    const session = this.session();
    if (!session?.accountId) {
      this.setStatus('error', 'A valid account session is required.');
      return null;
    }
    return session;
  }

  private resetOrganizationLogoChanges(): void {
    this.uploadedOrganizationLogo.set('');
    this.deleteOrganizationLogo.set(false);
  }

  private isOrganizationAccount(session: AuthSession | null): boolean {
    const type = String(session?.accountType ?? '').toLowerCase();
    return type === 'organization';
  }

  private setStatus(type: 'success' | 'error' | 'info', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }

  private formatPhoneDisplay(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, 10);
    if (digits.length > 6)
      return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    if (digits.length > 3) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return digits;
  }

  private formatPhoneForDisplay(value: string): string {
    const digits = value.replace(/\D/g, '').slice(-10);
    return this.formatPhoneDisplay(digits);
  }

  private formatPhoneForApi(value: string): string {
    const digits = value.replace(/\D/g, '').slice(-10);
    return digits ? `+1${digits}` : '';
  }

  private formatDate(date: Date): string {
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
  }

  private formatDateOnly(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }

  private dateOnlyOrNull(value: unknown): Date | null {
    const dateValue = String(value ?? '').trim();
    if (!dateValue || dateValue.startsWith('0001-01-01')) return null;

    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(dateValue);
    if (match) {
      const [, year, month, day] = match;
      const date = new Date(Number(year), Number(month) - 1, Number(day));
      return date.getFullYear() === Number(year) &&
        date.getMonth() === Number(month) - 1 &&
        date.getDate() === Number(day)
        ? date
        : null;
    }

    return this.dateOrNull(dateValue);
  }

  private dateOrNull(value: string): Date | null {
    if (!value || value.startsWith('0001-01-01')) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  private titleCase(value: string): string {
    return value
      .replace(/[_-]/g, ' ')
      .trim()
      .replace(/\w\S*/g, (part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase());
  }
}

function firstRecord(value: unknown): Record<string, unknown> | null {
  return Array.isArray(value) && typeof value[0] === 'object' && value[0] !== null
    ? (value[0] as Record<string, unknown>)
    : null;
}
