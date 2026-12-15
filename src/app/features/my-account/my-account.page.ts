import { organizationTimeZone } from '../event/event-time-zone';
import { recordValue, recordArray as arrayValue } from '../../shared/forms/value-conversion';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { ReferralDashboardComponent } from './referral-dashboard.component';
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

const stateOptions = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
];

@Component({
  selector: 'app-my-account-page',
  imports: [
    AccountWorkspaceHeaderComponent,
    ReferralDashboardComponent,
    ButtonModule,
    DatePickerModule,
    DialogModule,
    DropDownListModule,
    GridModule,
    MultiSelectModule,
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
    UploaderModule,
  ],
  providers: [PageService, SearchService, SortService],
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
  readonly rawProfile = signal<Record<string, unknown>>({});
  readonly organizationTypes = signal<readonly Record<string, unknown>[]>([]);
  readonly mfaSetup = signal<Record<string, unknown> | null>(null);
  readonly messages = signal<readonly MyAccountMessage[]>([]);
  readonly bankingActivities = signal<readonly GridRow[]>([]);
  readonly subscription = signal<Record<string, unknown> | null>(null);
  readonly socialConnections = signal<readonly Record<string, unknown>[]>([]);
  readonly composeOpen = signal(false);

  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly states = stateOptions;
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
    ein: [''],
    url: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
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
        Validators.minLength(8),
        Validators.pattern(/[A-Z]/),
        Validators.pattern(/[a-z]/),
        Validators.pattern(/[0-9]/),
        Validators.pattern(/[$@^!%*?&]/),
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
    return String(payment?.['brand'] ?? payment?.['payment_method_id'] ?? 'Not configured');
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

    if (tab === 'banking') this.loadBankingActivities();
    if (tab === 'subscription') this.loadSubscription();
    if (tab === 'social') this.loadSocialConnections();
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
    const profile = {
      first_name: values.firstName.trim(),
      last_name: values.lastName.trim(),
      image: values.image || this.profileImagePreview(),
      image_url: values.image || this.profileImagePreview(),
      dob: values.dob ? this.formatDate(values.dob) : '0001-01-01T00:00:00',
      address: this.addressFromFlat(values.address, values.city, values.state),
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
      this.setStatus('error', 'Enter a valid organization email address.');
      return;
    }

    const values = this.organizationForm.getRawValue();
    const selectedTypes = values.organizationTypes.map((id) => {
      const type = this.organizationTypes().find(
        (candidate) => String(candidate['category_id']) === String(id),
      );
      return { category_id: id, category_name: String(type?.['name'] ?? '') };
    });

    const profile = {
      email: values.email.trim(),
      phone: values.phone.trim(),
      url: values.url.trim(),
      businesss_address: this.addressFromFlat(values.address, values.city, values.state),
      types: selectedTypes,
      geo_info: { ...this.organizationGeography, time_zone_name: values.timeZone },
    };

    this.saveProfilePayload(session, profile, 'Organization Details Updated Successfully');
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
        error: () => this.setStatus('error', 'Unable to change password.'),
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
              message_datetime_str: message.create_date
                ? new Date(message.create_date).toLocaleString()
                : '',
            }))
            .sort((a, b) => String(b.create_date ?? '').localeCompare(String(a.create_date ?? ''))),
        ),
      error: () => this.setStatus('error', 'Unable to load messages.'),
    });
  }

  openCompose(): void {
    this.statusMessage.set('');
    this.composeForm.reset();
    this.composeOpen.set(true);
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
        okButton: {
          text: 'Confirm',
          click: () => {
            resolve(true);
            dialog.hide();
          },
        },
        cancelButton: {
          text: 'Cancel',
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

  loadBankingActivities(): void {
    const session = this.requireSession();
    if (!session) return;

    const filters = this.bankingFilterForm.getRawValue();
    this.accounts
      .getBankingActivities(session, Number(filters.year), Number(filters.month))
      .subscribe({
        next: (response) => {
          const activities = arrayValue(response['bank_activities']).map((activity) => ({
            transactionDateStr: activity['post_date']
              ? new Date(String(activity['post_date'])).toLocaleDateString()
              : '',
            sourceType: this.titleCase(
              String(activity['tranaction_type'] ?? activity['sourceType'] ?? ''),
            ),
            amount: Number(activity['amount'] ?? 0),
            transferType: this.titleCase(
              String(activity['transfer_type'] ?? activity['transferType'] ?? ''),
            ),
            description: this.titleCase(String(activity['description'] ?? '')),
          }));
          this.bankingActivities.set(activities);
        },
        error: () => this.setStatus('error', 'Unable to load banking activities.'),
      });
  }

  loadSubscription(): void {
    const session = this.requireSession();
    if (!session || !this.isOrganizationAccount(session)) return;

    this.accounts.getSubscription(session).subscribe({
      next: (subscription) => this.subscription.set(subscription),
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

  selectProfileImage(event: SelectedEventArgs): void {
    const selected = event.filesData?.[0];
    const file = selected?.rawFile;
    if (!selected || selected.statusCode === '0' || !(file instanceof Blob)) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result ?? '');
      const base64 = dataUrl.includes(',') ? dataUrl.split(',')[1] : dataUrl;
      this.profileImagePreview.set(dataUrl);
      this.profileForm.patchValue({ image: base64 });
    };
    reader.readAsDataURL(file);
  }

  formatProfilePhone(): void {
    this.profileForm.patchValue(
      { phone: this.formatPhoneDisplay(this.profileForm.getRawValue().phone) },
      { emitEvent: false },
    );
  }

  formatOrganizationPhone(): void {
    this.organizationForm.patchValue(
      {
        phone: this.formatPhoneDisplay(this.organizationForm.getRawValue().phone),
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
  ): void {
    this.loading.set(true);
    this.accounts
      .updateProfile(session, profile)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: () => {
          this.setStatus('success', message);
          this.loadProfile();
        },
        error: () => this.setStatus('error', 'Unable to save account profile.'),
      });
  }

  private patchProfileForms(profile: Record<string, unknown>): void {
    this.organizationGeography = recordValue(profile['geo_info']) || {};
    const careOf = firstRecord(profile['care_ofs']);
    const address = recordValue(
      careOf?.['address'] ?? profile['businesss_address'] ?? profile['address'],
    );
    const imageUrl = String(careOf?.['image_url'] ?? profile['image_url'] ?? '');
    const dobValue = String(careOf?.['dob'] ?? profile['dob'] ?? '');

    this.profileImagePreview.set(imageUrl);
    this.profileForm.patchValue({
      username: String(profile['user_name'] ?? profile['name'] ?? this.session()?.username ?? ''),
      email: String(careOf?.['email'] ?? profile['email'] ?? ''),
      firstName: String(careOf?.['first_name'] ?? profile['first_name'] ?? ''),
      lastName: String(careOf?.['last_name'] ?? profile['last_name'] ?? ''),
      dob: this.dateOrNull(dobValue),
      phone: this.formatPhoneForDisplay(
        String(careOf?.['phone_number'] ?? profile['phone_number'] ?? profile['phone'] ?? ''),
      ),
      address: [address?.['street_1'], address?.['street_2']].filter(Boolean).join(', '),
      city: String(address?.['city'] ?? ''),
      state: String(address?.['state'] ?? ''),
      image: '',
    });

    const typeIds = arrayValue(profile['types']).map((type) => String(type['category_id'] ?? ''));
    this.organizationForm.patchValue({
      ein: String(profile['ein'] ?? careOf?.['ein'] ?? ''),
      url: String(profile['url'] ?? careOf?.['url'] ?? ''),
      email: String(profile['email'] ?? careOf?.['email'] ?? ''),
      phone: this.formatPhoneForDisplay(String(profile['phone'] ?? careOf?.['phone_number'] ?? '')),
      address: [address?.['street_1'], address?.['street_2']].filter(Boolean).join(', '),
      city: String(address?.['city'] ?? ''),
      state: String(address?.['state'] ?? ''),
      organizationTypes: typeIds,
      timeZone: organizationTimeZone(profile) || '',
    });
  }

  private addressFromFlat(address: string, city: string, state: string): Record<string, string> {
    const [street1, ...rest] = address.split(',');
    return {
      street_1: street1?.trim() ?? '',
      street_2: rest.join(',').trim(),
      city: city.trim(),
      state: state.trim(),
    };
  }

  private requireSession(): AuthSession | null {
    const session = this.session();
    if (!session?.accountId) {
      this.setStatus('error', 'A valid account session is required.');
      return null;
    }
    return session;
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

