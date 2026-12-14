import { appEnvironment } from '../../core/config/app-environment';
import { forkJoin } from 'rxjs';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { organizationIdForExternalPage } from '../../core/auth/auth-session.service';
import { validationErrorMessage } from '../../core/api/api-error';
import { loadRecords } from '../../shared/ui/load-records';
import { promoCodeRows } from '../../shared/promo-codes/promo-code-list';
import { searchGrid } from '../../shared/search/grid-search';
import { stringValue, numberValue } from '../../shared/forms/value-conversion';
import { CLASS_MENU_ITEMS, CLASS_MENU_SECTIONS, ClassMenuItem, ClassTab } from '../../shared/class-navigation/class-navigation';
import { ClassNavigationComponent } from '../../shared/class-navigation/class-navigation.component';
import { PromoCodeGridComponent } from '../../shared/promo-code-grid/promo-code-grid.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';
import { classEndDateTimeText, classStartDateTimeText } from './class-date-time';

import { ClassPromoCodeUsageComponent } from '../../shared/promo-codes/class-promo-code-usage.component';

import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { Location, NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import {
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { TabSectionHeadingComponent } from '../../shared/ui/tab-section-heading/tab-section-heading.component';
import {
  arrayFromApi,
  objectFromApi,
  ClassEnrollment,
  ClassOrder,
  ClassPromoCode,
  ClassRecord,
  ClassService,
  ScheduledPickup,
  TransportationService,
  dueClassOrders,
} from './class.service';

@Component({
  selector: 'app-class-management-page',
  imports: [CampaignSupportBannerComponent,
    ClassNavigationComponent,
    PromoCodeGridComponent,
    ModuleGuideComponent,
    ClassPromoCodeUsageComponent,
    AccountWorkspaceHeaderComponent,
    TextBoxModule,
    ButtonModule,
    DropDownListModule,
    GridModule,
    NgClass,
    ReactiveFormsModule,
    RouterLink,
    TabSectionHeadingComponent,
  ],
  providers: [PageService, SearchService, SortService],
  templateUrl: './class-management.page.html',
  styleUrl: './class-management.page.css',
})
export class ClassManagementPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly compareGridDates = compareGridDates;
  readonly classStartDateTimeText = classStartDateTimeText;
  readonly classEndDateTimeText = classEndDateTimeText;
  @ViewChild('grid') private readonly grid?: GridComponent;
  @ViewChild(PromoCodeGridComponent) private promoGrid?: PromoCodeGridComponent;

  private readonly sessions = inject(AuthSessionService);
  private readonly classService = inject(ClassService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);
  private readonly savedClassAction = this.router.getCurrentNavigation?.()?.extras.state?.['classSaveResult'] ?? (inject(Location).getState() as { classSaveResult?: unknown } | null)?.classSaveResult;
  readonly activeTab = signal<ClassTab>('classes');
  readonly statusMessage = signal(this.savedClassAction === 'updated' ? 'Class updated successfully.' : this.savedClassAction === 'created' ? 'Class created successfully.' : '',);
  readonly statusType = signal<'info' | 'error' | 'success'>(this.savedClassAction === 'updated' || this.savedClassAction === 'created' ? 'success' : 'info',);
  readonly classes = signal<readonly ClassRecord[]>([]);
  readonly enrollments = signal<readonly ClassEnrollment[]>([]);
  readonly orders = signal<readonly ClassOrder[]>([]);
  readonly dueOrders = computed(() => dueClassOrders(this.orders()));
  readonly sendingCompleteOrderEmail = signal(false);
  readonly promoCodes = signal<readonly ClassPromoCode[]>([]);
  readonly selectedPromoCode = signal('');
  readonly promoUsageIcon = PLATFORM_ICONS.revenueImpact;
  readonly transportationServices = signal<readonly TransportationService[]>([]);
  readonly classSessions = signal<readonly Record<string, unknown>[]>([]);
  readonly pickupDateMessage = signal('Select a class to see available pickup dates.');
  private pickupDateRequest = 0;
  readonly scheduledPickups = signal<readonly ScheduledPickup[]>([]);
  readonly pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
  readonly classFields = { text: 'name', value: 'class_id' };
  readonly sessionFields = {
    text: 'class_date_time_str',
    value: 'active_class_id',
  };
  readonly pickupFilter = this.fb.nonNullable.group({
    classId: [''],
    sessionId: [{ value: '', disabled: true }],
  });
  private externalOrganizationId = '';
  readonly menuSections = CLASS_MENU_SECTIONS;
  readonly menuItems = CLASS_MENU_ITEMS;

  classItemsForSection(section: ClassMenuItem['section']): readonly ClassMenuItem[] {
    return this.menuItems.filter((item) => item.section === section);
  }

  ngOnInit(): void {
    this.externalOrganizationId = stringValue(this.route.snapshot.paramMap.get('organizationid'));
    const externalClassId = stringValue(this.route.snapshot.paramMap.get('classid'));
    const externalSessionId = stringValue(this.route.snapshot.paramMap.get('sessionid'));
    this.activeTab.set((this.route.snapshot.data['classTab'] as ClassTab | undefined) ?? 'classes');
    if (externalClassId || externalSessionId) {
      this.pickupFilter.patchValue({
        classId: externalClassId,
        sessionId: externalSessionId,
      });
    }
    this.loadClasses();
    if (this.activeTab() === 'enrollment') this.loadEnrollment();
    if (this.activeTab() === 'orders') this.loadOrders();
    if (this.activeTab() === 'promocodes') this.loadPromoCodes();
    if (this.activeTab() === 'transportation') this.loadTransportation();
    if (this.activeTab() === 'scheduledpickups' && externalClassId && externalSessionId)
      this.loadScheduledPickups();
  }

  search(event: Event): void {
    searchGrid(event, this.activeTab() === 'promocodes' ? this.promoGrid : this.grid);
  }

  goToTab(item: ClassMenuItem): void {
    void this.router.navigate(this.supportRoute(item.route as unknown[]));
  }

  activeLabel(): string {
    return this.menuItems.find((item) => item.id === this.activeTab())?.label ?? 'Classes';
  }

  displayStatus(value: unknown): string {
    const status = stringValue(value).trim();
    return status
      ? `${status.charAt(0).toUpperCase()}${status.slice(1).toLowerCase()}`
      : '';
  }

  classId(row: ClassRecord | ClassEnrollment): string {
    return stringValue(row.class_id ?? (row as ClassRecord).id);
  }

  orderId(row: ClassOrder): string {
    return stringValue(row.signup_order_id ?? row.order_id ?? row.id);
  }

  promoId(row: ClassPromoCode): string {
    return stringValue(row.promo_code_id ?? row.id);
  }

  transportationId(row: TransportationService): string {
    return stringValue(row.transportation_service_id ?? row.id);
  }

  pickupId(row: ScheduledPickup): string {
    return stringValue(row.pickup_id);
  }

  pickupSessionId(row: ScheduledPickup): string {
    return stringValue(row.active_class_id ?? this.pickupFilter.controls.sessionId.value);
  }

  loadClassSessions(selectedClassId = this.pickupFilter.controls.classId.value): void {
    this.pickupFilter.controls.classId.setValue(selectedClassId ?? '', { emitEvent: false });
    const organizationId = this.organizationId();
    const classId = this.pickupFilter.controls.classId.value;
    const request = ++this.pickupDateRequest;
    const current = () => request === this.pickupDateRequest &&
      organizationId === this.organizationId() && classId === this.pickupFilter.controls.classId.value;
    this.pickupFilter.controls.sessionId.setValue('');
    this.pickupFilter.controls.sessionId.disable();
    this.classSessions.set([]);
    this.scheduledPickups.set([]);
    this.setStatus('', 'info');
    this.pickupDateMessage.set('Select a class to see available pickup dates.');
    if (!organizationId || !classId) return;
    this.pickupDateMessage.set('Loading dates with enrollment…');
    forkJoin({
      sessions: this.classService.getClassSessions(organizationId, classId),
      enrollment: this.classService.getOrganizationClassEnrollment(organizationId),
    }).subscribe({
      next: ({ sessions, enrollment }) => {
        if (!current()) return;
        const enrolledDates = new Set(enrollment
          .filter(row => row.class_id === classId && Number(row.signup_count) > 0)
          .map(row => Date.parse(row.class_date_time ?? ''))
          .filter(Number.isFinite));
        const dates = arrayFromApi<Record<string, unknown>>(sessions, 'sessions', 'class_sessions')
          .filter(row => row['active_class_id'] &&
            (!row['class_id'] || row['class_id'] === classId) &&
            enrolledDates.has(Date.parse(stringValue(row['class_date_time']))))
          .map(row => ({ ...row, class_date_time_str: row['class_date_time_str'] || row['class_date_time'] }));
        this.classSessions.set(dates);
        this.pickupDateMessage.set(dates.length ? '' :
          'No pickup schedule is available for this class. There are no dates with enrollment.');
        if (dates.length) this.pickupFilter.controls.sessionId.enable();
      },
      error: () => {
        if (!current()) return;
        this.pickupDateMessage.set('Unable to load pickup dates. Select the class again to retry.');
      },
    });
  }

  loadScheduledPickups(): void {
    const organizationId = this.organizationId();
    const classId = this.pickupFilter.controls.classId.value;
    const sessionId = this.pickupFilter.controls.sessionId.value;
    if (!organizationId || !classId || !sessionId) {
      this.setStatus('Select a class and date before loading scheduled pickups.', 'error');
      return;
    }
    this.classService.getScheduledPickups(organizationId, classId, sessionId).subscribe({
      next: (response) => {
        if (organizationId !== this.organizationId() ||
          classId !== this.pickupFilter.controls.classId.value ||
          sessionId !== this.pickupFilter.controls.sessionId.value) return;
        this.scheduledPickups.set(
          arrayFromApi<ScheduledPickup>(
            response,
            'pickup_schedule',
            'scheduledPickeupList',
            'scheduled_pickups',
            'pickups',
          ).map((pickup) => ({
            ...pickup,
            contact_information_name: pickup.contact_information?.name ?? pickup.contact_information_name ?? '',
            contact_information_email: pickup.contact_information?.email ?? pickup.contact_information_email ?? '',
            transportation_contact_info_name: pickup.transportation_contact_info?.name ?? pickup.transportation_contact_info_name ?? '',
            transportation_contact_info_email: pickup.transportation_contact_info?.email ?? pickup.transportation_contact_info_email ?? '',
            transportation_contact_info_phone: pickup.transportation_contact_info?.phone ?? pickup.transportation_contact_info_phone ?? '',
          })),
        );
        this.setStatus(this.scheduledPickups().length ? '' :
          'No pickup schedule is available for this class on the selected date.', 'info');
      },
      error: () => this.setStatus('Unable to load scheduled pickups.', 'error'),
    });
  }

  openAttendees(row: ClassEnrollment): void {
    const organizationId = this.organizationId();
    const id = this.classId(row);
    if (!organizationId || !id) {
      this.setStatus('Unable to open attendees for this class.', 'error');
      return;
    }
    void this.router.navigate(this.supportRoute(['/class/attendees', id]), {
      state: {
        className: stringValue(row.class_name ?? row.name),
      },
    });
  }

  async deleteClass(row: ClassRecord): Promise<void> {
    const organizationId = this.organizationId();
    const id = this.classId(row);
    if (!organizationId || !id || !(await confirmAction('Delete this class?'))) return;
    this.classService.deleteOrganizationClass(organizationId, id).subscribe({
      next: () => {
        this.setStatus('Class deleted.', 'success');
        this.loadClasses();
      },
      error: () => this.setStatus('Unable to delete class.', 'error'),
    });
  }

  async deletePromoCode(row: ClassPromoCode): Promise<void> {
    const organizationId = this.organizationId();
    const id = this.promoId(row);
    if (!organizationId || !id || !(await confirmAction('Delete this promo code?'))) return;
    this.classService.deleteOrganizationPromoCode(organizationId, id).subscribe({
      next: () => {
        this.setStatus('Promo code deleted.', 'success');
        this.loadPromoCodes();
      },
      error: () => this.setStatus('Unable to delete promo code.', 'error'),
    });
  }

  async deleteTransportation(row: TransportationService): Promise<void> {
    const organizationId = this.organizationId();
    const id = this.transportationId(row);
    if (!organizationId || !id || !(await confirmAction('Delete this service provider?'))) return;
    this.classService.deleteTransportationService(organizationId, id).subscribe({
      next: () => {
        this.setStatus('Service provider deleted.', 'success');
        this.loadTransportation();
      },
      error: () => this.setStatus('Unable to delete service provider.', 'error'),
    });
  }

  /**
   * GIVE-2980: send the Complete Order Email to every order with an amount
   * due. The button is enabled only when at least one such order exists, and
   * the admin confirms before any email goes out. The backend sends at most
   * one reminder per person and reports how many emails it sent.
   */
  async sendCompleteOrderEmails(): Promise<void> {
    const organizationId = this.organizationId();
    const due = this.dueOrders();
    if (!organizationId || due.length === 0) {
      this.setStatus('No orders have an amount due.', 'info');
      return;
    }
    const orderWord = due.length === 1 ? 'order' : 'orders';
    if (!(await confirmAction(
      `Send the Complete Order Email to ${due.length} ${orderWord} with an amount due? Each person receives only one reminder.`,
    ))) return;
    this.sendingCompleteOrderEmail.set(true);
    this.classService.sendCompleteOrderEmails(organizationId).subscribe({
      next: (response) => {
        this.sendingCompleteOrderEmail.set(false);
        const payload = objectFromApi<{
          sent_count?: unknown;
          skipped_count?: unknown;
          result?: { sent_count?: unknown; skipped_count?: unknown };
        }>(response);
        const rawSent = payload.sent_count ?? payload.result?.sent_count;
        const rawSkipped = payload.skipped_count ?? payload.result?.skipped_count;
        // Only fall back to the due count when the backend did not report
        // a count at all. A reported 0 is a real result (every due order
        // was already reminded or skipped) and must be shown as 0.
        const count = rawSent === undefined || rawSent === null ? due.length : numberValue(rawSent);
        const skipped = rawSkipped === undefined || rawSkipped === null ? null : numberValue(rawSkipped);
        const skippedNote = skipped !== null && skipped > 0 ? ` (${skipped} skipped)` : '';
        this.setStatus(
          `Complete Order Email sent to ${count} ${count === 1 ? 'order' : 'orders'}${skippedNote}.`,
          'success',
        );
        this.loadOrders();
      },
      error: (error: unknown) => {
        this.sendingCompleteOrderEmail.set(false);
        this.setStatus(validationErrorMessage(error, 'Unable to send Complete Order Email.'), 'error');
      },
    });
  }

  private loadClasses(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    loadRecords({
      request: () => this.classService.getOrganizationClasses(organizationId),
      rows: this.classes,
      map: (response) => arrayFromApi<ClassRecord>(response, 'classes', 'classList'),
      failure: 'Unable to load classes.',
      status: (type, message) => this.setStatus(message, type),
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadEnrollment(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    loadRecords({
      request: () => this.classService.getOrganizationClassEnrollment(organizationId),
      rows: this.enrollments,
      map: (response) => arrayFromApi<ClassEnrollment>(response, 'enrollment', 'enrollmentList').filter(row => !this.supportContext || this.classId(row) === this.supportContext.value.record?.record_id),
      failure: 'Unable to load class enrollment.',
      status: (type, message) => this.setStatus(message, type),
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadOrders(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    loadRecords({
      request: () => this.classService.getOrganizationClassOrders(organizationId),
      rows: this.orders,
      map: (response) => arrayFromApi<ClassOrder>(response, 'orders', 'orderList'),
      failure: 'Unable to load class orders.',
      status: (type, message) => this.setStatus(message, type),
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadPromoCodes(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    loadRecords({
      request: () => this.classService.getOrganizationPromoCodes(organizationId),
      rows: this.promoCodes,
      map: (response) => promoCodeRows<ClassPromoCode>(response, 'class'),
      failure: 'Unable to load promo codes.',
      status: (type, message) => this.setStatus(message, type),
      current: () => organizationId === this.organizationId(),
    });
  }

  private loadTransportation(): void {
    const organizationId = this.organizationId();
    if (!organizationId) return;
    this.classService.getTransportationServices(organizationId).subscribe({
      next: (response) => {
        const rows = arrayFromApi<TransportationService>(
          response,
          'transportation_services',
          'serviceProviderList',
        );
        this.transportationServices.set(
          rows.map((row) => ({
            ...row,
            companyEmail: row.companyEmail ?? row.contact_info?.email,
            companyPhone: row.companyPhone ?? row.contact_info?.phone,
          })),
        );
      },
      error: () => this.setStatus('Unable to load transportation services.', 'error'),
    });
  }

  organizationClassUrl(): string {
    return `${appEnvironment.campaignSiteUrl}/class?organizationid=${encodeURIComponent(this.organizationId())}`;
  }
  private organizationId(): string {
    return (this.supportContext?.value.organization.organization_id ?? organizationIdForExternalPage(this.sessions.session(), this.externalOrganizationId));
  }

  private setStatus(message: string, type: 'info' | 'error' | 'success'): void {
    this.statusMessage.set(message);
    this.statusType.set(type);
  }
}
