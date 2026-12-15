import { appEnvironment } from '../../core/config/app-environment';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { organizationIdForExternalPage } from '../../core/auth/auth-session.service';
import { loadRecords } from '../../shared/ui/load-records';
import { promoCodeRows } from '../../shared/promo-codes/promo-code-list';
import { searchGrid } from '../../shared/search/grid-search';
import { stringValue } from '../../shared/forms/value-conversion';
import {
  CLASS_MENU_ITEMS,
  CLASS_MENU_SECTIONS,
  ClassMenuItem,
  ClassTab,
} from '../../shared/class-navigation/class-navigation';
import { ClassNavigationComponent } from '../../shared/class-navigation/class-navigation.component';
import { PromoCodeGridComponent } from '../../shared/promo-code-grid/promo-code-grid.component';
import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { PLATFORM_ICONS } from '../../shared/ui/platform-icons';

import { ClassPromoCodeUsageComponent } from '../../shared/promo-codes/class-promo-code-usage.component';

import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { confirmAction } from '../../shared/ui/confirm-action';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { NgClass } from '@angular/common';
import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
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
  ClassEnrollment,
  ClassOrder,
  ClassPromoCode,
  ClassRecord,
  ClassService,
  ScheduledPickup,
  TransportationService,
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
  @ViewChild('grid') private readonly grid?: GridComponent;
  @ViewChild(PromoCodeGridComponent) private promoGrid?: PromoCodeGridComponent;

  private readonly sessions = inject(AuthSessionService);
  private readonly classService = inject(ClassService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly activeTab = signal<ClassTab>('classes');
  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly classes = signal<readonly ClassRecord[]>([]);
  readonly enrollments = signal<readonly ClassEnrollment[]>([]);
  readonly orders = signal<readonly ClassOrder[]>([]);
  readonly promoCodes = signal<readonly ClassPromoCode[]>([]);
  readonly selectedPromoCode = signal('');
  readonly promoUsageIcon = PLATFORM_ICONS.revenueImpact;
  readonly transportationServices = signal<readonly TransportationService[]>([]);
  readonly classSessions = signal<readonly Record<string, unknown>[]>([]);
  readonly scheduledPickups = signal<readonly ScheduledPickup[]>([]);
  readonly attendees = signal<readonly Record<string, unknown>[]>([]);
  readonly attendeeTitle = signal('Attendees');
  readonly pageSettings = { pageSize: 20, pageSizes: [10, 20, 50] };
  readonly classFields = { text: 'name', value: 'class_id' };
  readonly sessionFields = {
    text: 'class_date_time_str',
    value: 'active_class_id',
  };
  readonly pickupFilter = this.fb.nonNullable.group({
    classId: [''],
    sessionId: [''],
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

  loadClassSessions(): void {
    const organizationId = this.organizationId();
    const classId = this.pickupFilter.controls.classId.value;
    this.pickupFilter.controls.sessionId.setValue('');
    this.classSessions.set([]);
    if (!organizationId || !classId) return;
    loadRecords({
      request: () => this.classService.getClassSessions(organizationId, classId),
      rows: this.classSessions,
      map: (response) =>
        arrayFromApi<Record<string, unknown>>(response, 'sessions', 'class_sessions'),
      failure: 'Unable to load class sessions.',
      status: (type, message) => this.setStatus(message, type),
      current: () => organizationId === this.organizationId(),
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
        this.scheduledPickups.set(
          arrayFromApi<ScheduledPickup>(
            response,
            'pickup_schedule',
            'scheduledPickeupList',
            'scheduled_pickups',
          ),
        );
        this.setStatus('', 'info');
      },
      error: () => this.setStatus('Unable to load scheduled pickups.', 'error'),
    });
  }

  loadAttendees(row: ClassEnrollment): void {
    const organizationId = this.organizationId();
    const id = this.classId(row);
    if (!organizationId || !id) return;
    this.attendeeTitle.set(`Attendees - ${row.class_name ?? row.name ?? 'Class'}`);
    loadRecords({
      request: () => this.classService.getClassAttendees(organizationId, id, {}),
      rows: this.attendees,
      map: (response) => arrayFromApi<Record<string, unknown>>(response, 'attendees', 'data'),
      failure: 'Unable to load attendees.',
      status: (type, message) => this.setStatus(message, type),
      current: () => organizationId === this.organizationId(),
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
