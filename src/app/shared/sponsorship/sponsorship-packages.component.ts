import { SaveNoticeService } from '../ui/save-notice.service';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { toSignal } from '@angular/core/rxjs-interop';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { Component, Input, OnChanges, TemplateRef, inject, signal } from '@angular/core';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { IncludedRaffleBundle, RaffleBenefitBundle, RaffleBenefitEvent, RaffleBenefitPrize } from './sponsorship-package.model';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule, CheckBoxModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import {
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { firstValueFrom } from 'rxjs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { confirmAction } from '../ui/confirm-action';
import { SponsorshipService } from './sponsorship.service';
import { arrayFromApi, objectFromApi } from '../../core/api/api-response';
import {
  EventSponsorshipPackage,
  SponsorshipIcon,
  normalizePackage,
  packageRequest,
} from './sponsorship-package.model';

@Component({
  selector: 'app-sponsorship-packages',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DropDownListModule,
    ButtonModule,
    CheckBoxModule,
    SwitchModule,
    NumericTextBoxModule,
    TextBoxModule,
    GridModule,
  ],
  providers: [PageService, SearchService, SortService],
  templateUrl: './sponsorship-packages.component.html',
  styleUrl: './sponsorship-packages.component.css',
})
export class SponsorshipPackagesComponent implements OnChanges {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  @Input() showHeading = true;
  @Input() eventId = '';
  @Input() eventType: 'event' | 'ticket' | 'raffle' | 'auction' = 'ticket';
  @Input() initialPackageId = '';
  @Input() initialAdd = false;
  @Input() eventSelector: TemplateRef<unknown> | null = null;
  private readonly service = inject(SponsorshipService);
  private readonly sessions = inject(AuthSessionService);
  private readonly fb = inject(FormBuilder);
  readonly packages = signal<EventSponsorshipPackage[]>([]);
  readonly icons = signal<SponsorshipIcon[]>([]);
  readonly busy = signal(false);
  readonly editing = signal(false);
  private readonly saveNotice = inject(SaveNoticeService);
  readonly message = signal('');
  readonly failed = signal(false);
  readonly showIcons = signal(false);
  readonly rafflePrizes = signal<RaffleBenefitPrize[]>([]);
  readonly raffleBundles = signal<RaffleBenefitBundle[]>([]);
  readonly raffleDrawingLevel = signal('');
  readonly raffleLoading = signal(false);
  readonly raffleError = signal('');
  private raffleGeneration = 0;
  // Raffle benefits are only offered for prize-level raffle drawings.
  get supportsRaffleBenefits(): boolean {
    return this.eventType === 'raffle' && this.raffleDrawingLevel() === 'prize';
  }
  get isRaffleEvent(): boolean {
    return this.eventType === 'raffle';
  }
  readonly prizeFields = { text: 'name', value: 'raffle_prize_id' };
  readonly bundleFields = { text: 'name', value: 'bundle_id' };
  readonly raffleAllocations = this.fb.array<ReturnType<SponsorshipPackagesComponent['raffleRow']>>([]);
  private raffleRow(value?: IncludedRaffleBundle) {
    return this.fb.nonNullable.group({
      prize_id: [value?.prize_id ?? '', Validators.required],
      bundle_id: [value?.bundle_id ?? '', Validators.required],
      bundle_quantity: [value?.bundle_quantity ?? 1, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
    });
  }
  canAddRaffleBundle(): boolean {
    return this.supportsRaffleBenefits && !this.busy() && !this.raffleLoading() &&
      !this.raffleError() && this.raffleBundles().length > 0;
  }

  addRaffleBundle(): void {
    if (this.canAddRaffleBundle()) this.raffleAllocations.push(this.raffleRow());
  }
  raffleEntryCount(index: number): number {
    const row = this.raffleAllocations.at(index).getRawValue();
    return (this.raffleBundles().find(bundle => bundle.bundle_id === row.bundle_id)?.entries_per_bundle ?? 0) * row.bundle_quantity;
  }
  async loadRaffleOptions(): Promise<void> {
    const generation = ++this.raffleGeneration;
    if (!this.isRaffleEvent) {
      this.raffleLoading.set(false);
      this.raffleError.set('');
      this.rafflePrizes.set([]);
      this.raffleBundles.set([]);
      this.raffleDrawingLevel.set('');
      this.raffleAllocations.clear();
      return;
    }
    const eventId = this.eventId, organization = this.organizationId();
    this.raffleLoading.set(true);
    this.raffleError.set('');
    this.rafflePrizes.set([]);
    this.raffleBundles.set([]);
    this.raffleDrawingLevel.set('');
    try {
      const eventResponse = await firstValueFrom(
        this.service.getRaffleBenefitEvent(organization, eventId, this.eventType),
      );
      if (generation !== this.raffleGeneration || eventId !== this.eventId || organization !== this.organizationId()) return;
      const parent = objectFromApi<RaffleBenefitEvent>(eventResponse, 'event', 'raffle', 'auction');
      const drawingLevel = String(parent.drawing_level ?? '').trim().toLowerCase();
      this.raffleDrawingLevel.set(drawingLevel);
      this.raffleBundles.set((parent.raffle_bundles ?? []).filter(bundle => bundle.available && bundle.entries_per_bundle > 0));
      if (drawingLevel !== 'prize') {
        this.rafflePrizes.set([]);
        this.raffleBundles.set([]);
        this.raffleAllocations.clear();
        return;
      }
      const prizeResponse = await firstValueFrom(
        this.service.getRaffleBenefitPrizes(organization, eventId),
      );
      if (generation !== this.raffleGeneration || eventId !== this.eventId || organization !== this.organizationId()) return;
      this.rafflePrizes.set([...arrayFromApi<RaffleBenefitPrize>(prizeResponse, 'prizes', 'raffle_prizes', 'items')].filter(prize => prize.available_quantity > 0));
      if (this.rafflePrizes().length && this.raffleBundles().length && !this.raffleAllocations.length)
        this.raffleAllocations.push(this.raffleRow());
    } catch {
      if (generation === this.raffleGeneration) this.raffleError.set('Unable to load raffle prizes and bundles. Retry before saving.');
    } finally {
      if (generation === this.raffleGeneration) this.raffleLoading.set(false);
    }
  }
  packageId = '';
  readonly searchTerm = signal('');
  readonly searchSettings = { fields: ['name', 'description'], ignoreCase: true };
  searchPackages(grid: Pick<GridComponent, 'search'>, event: unknown): void {
    const input = event as { value?: string; target?: { value?: string } };
    const value = input.target?.value ?? input.value;
    if (typeof value !== 'string') return;
    this.searchTerm.set(value);
    grid.search(value);
  }
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly benefitPlaceholders = [
    'e.g., Logo on event website',
    'e.g., Recognition during the event',
    'e.g., Social media shout-out',
  ];
  isInvalid(key: string): boolean {
    const control = this.form.get(key);
    return !!control?.invalid && !!(control.touched || control.dirty);
  }
  private loadedPackage?: EventSponsorshipPackage;
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    label: ['', [Validators.required, Validators.pattern(/\S/)]],
    description: ['', [Validators.required, Validators.pattern(/\S/), Validators.maxLength(500)]],
    icon: ['', Validators.required],
    price: this.fb.control<number | null>(null, [Validators.required, Validators.min(0)]),
    quantity_available: this.fb.control<number | null>(null, [Validators.required, Validators.min(0), Validators.pattern(/^\d+$/)]),
    display_order: [1, [Validators.required, Validators.min(1), Validators.pattern(/^\d+$/)]],
    included_admissions: [0, [Validators.min(0), Validators.pattern(/^\d+$/)]],
    available: [true],
    collect_organization_name: [true],
    collect_contact_person_name: [true],
    collect_email_address: [true],
    collect_phone_number: [false],
    collect_upload_logo: [false],
    collect_additional_notes: [false],
    benefits: this.fb.nonNullable.array<string>([]),
  });
  readonly formValue = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });
  readonly numberFields = [
    { key: 'price', label: 'Price', min: 0, decimals: 2, format: 'c2' },
    { key: 'quantity_available', label: 'Quantity Available', min: 0, decimals: 0, format: 'n0' },
    { key: 'display_order', label: 'Display Order', min: 1, decimals: 0, format: 'n0' },
    {
      key: 'included_admissions',
      label: 'Included Admissions (Tickets)',
      min: 0,
      decimals: 0,
      format: 'n0',
    },
  ];
  readonly collectionFields = [
    { key: 'collect_organization_name', label: 'Organization / Company Name' },
    { key: 'collect_contact_person_name', label: 'Contact Person Name' },
    { key: 'collect_email_address', label: 'Email Address' },
    { key: 'collect_phone_number', label: 'Phone Number' },
    { key: 'collect_upload_logo', label: 'Upload Logo' },
    { key: 'collect_additional_notes', label: 'Additional Notes' },
  ];
  async ngOnChanges(): Promise<void> {
    this.raffleGeneration++;
    this.packages.set([]);
    this.editing.set(false);
    if (!this.eventId) return;
    await this.load();
    if (this.initialPackageId) {
      const pkg = this.packages().find((p) => p.sponsorship_package_id === this.initialPackageId);
      if (pkg) await this.edit(pkg);
    } else if (this.initialAdd) await this.startNew();
  }
  organizationId(): string {
    const s = this.sessions.session();
    return this.supportContext?.value.organization.organization_id ?? organizationIdFor(s);
  }
  async load(): Promise<void> {
    if (!this.organizationId()) return this.error('No organization context is available.');
    this.busy.set(true);
    try {
      const response = await firstValueFrom(
        this.service.getOrganizationSponsorshipPackages(this.organizationId()),
      );
      this.packages.set(
        arrayFromApi<Partial<EventSponsorshipPackage> & Record<string, unknown>>(
          response,
          'sponsorship_packages',
          'items',
        )
          .map(normalizePackage)
          .filter((pkg) => this.matchesSelectedEvent(pkg))
          .sort((a, b) => a.display_order - b.display_order),
      );
    } catch {
      this.error('Unable to load sponsorship packages. Please retry.');
    } finally {
      this.busy.set(false);
    }
  }
  private matchesSelectedEvent(pkg: EventSponsorshipPackage): boolean {
    // Package types describe the event (gala, luncheon, concert), not its route channel.
    // The organization-scoped API and selected event ID establish package ownership.
    return pkg.event_id === this.eventId;
  }
  async startNew(): Promise<void> {
    if (this.busy() || !this.eventId) return;
    this.packageId = '';
    this.loadedPackage = undefined;
    this.form.reset({ display_order: this.packages().length + 1 });
    this.setBenefits(['', '', '']);
    this.raffleAllocations.clear();
    void this.loadRaffleOptions();
    this.editing.set(true);
    this.message.set('');
    await this.loadIcons();
    if (!this.form.controls.icon.value && this.icons().length)
      this.form.controls.icon.setValue(this.icons()[0].Url.trim());
  }
  async edit(pkg: EventSponsorshipPackage): Promise<void> {
    if (this.busy() || !pkg.sponsorship_package_id) return;
    this.busy.set(true);
    this.message.set('');
    try {
      const response = await firstValueFrom(
        this.service.getOrganizationSponsorshipPackage(
          this.organizationId(),
          pkg.sponsorship_package_id,
        ),
      );
      const value = normalizePackage(
        objectFromApi<Partial<EventSponsorshipPackage> & Record<string, unknown>>(
          response,
          'sponsorship_package',
        ),
      );
      if (!this.matchesSelectedEvent(value))
        throw new Error('Package belongs to another event.');
      this.packageId = pkg.sponsorship_package_id;
      this.loadedPackage = value;
      this.form.reset({
        ...value,
        collect_contact_person_name: value.collect_contact_info,
        collect_email_address: value.collect_contact_info,
        collect_phone_number: value.collect_contact_info,
        collect_upload_logo: value.collect_logo,
        collect_additional_notes: value.require_additional_info,
      });
      this.setBenefits(value.benefits.length ? value.benefits : ['']);
      this.raffleAllocations.clear();
      (value.included_raffle_bundles ?? []).forEach(line => this.raffleAllocations.push(this.raffleRow(line)));
      void this.loadRaffleOptions();
      this.editing.set(true);
      await this.loadIcons();
    } catch {
      this.error('Unable to load this sponsorship package. Please retry.');
    } finally {
      this.busy.set(false);
    }
  }
  private async loadIcons(): Promise<void> {
    try {
      this.icons.set(
        [
          ...arrayFromApi<SponsorshipIcon>(
            await firstValueFrom(this.service.getSponsorshipIcons()),
            'images',
          ),
        ].sort((a, b) => a.ImageTypeID.localeCompare(b.ImageTypeID)),
      );
    } catch {
      this.error('Unable to load package icons. Please retry.');
    }
  }
  async retryIcons(): Promise<void> {
    await this.loadIcons();
  }
  selectIcon(icon: SponsorshipIcon): void {
    this.form.controls.icon.setValue(icon.Url.trim());
    this.showIcons.set(false);
  }
  addBenefit(value = ''): void {
    this.form.controls.benefits.push(this.fb.nonNullable.control(value));
  }
  moveBenefit(index: number, offset: number): void {
    const benefits = this.form.controls.benefits;
    const next = index + offset;
    if (
      this.busy() ||
      !this.packageId ||
      index < 0 ||
      index >= benefits.length ||
      next < 0 ||
      next >= benefits.length
    )
      return;
    const benefit = benefits.at(index);
    benefits.removeAt(index);
    benefits.insert(next, benefit);
    benefits.markAsDirty();
  }
  removeBenefit(index: number): void {
    if (this.form.controls.benefits.length > 1) this.form.controls.benefits.removeAt(index);
  }
  private setBenefits(values: string[]): void {
    this.form.controls.benefits.clear();
    values.forEach((v) => this.addBenefit(v));
  }
  cancel(): void {
    if (!this.busy()) this.editing.set(false);
  }
  async save(): Promise<void> {
    if (this.busy()) return;
    if (this.form.invalid || !this.eventId || !this.organizationId()) {
      this.form.markAllAsTouched();
      return this.error('Complete the required package fields with valid values.');
    }
    if (this.isRaffleEvent &&
        (!['event', 'prize'].includes(this.raffleDrawingLevel()) || this.raffleLoading() || this.raffleError()))
      return this.error('Load raffle event details before saving.');
    const allocations = this.isRaffleEvent
      ? this.supportsRaffleBenefits ? this.raffleAllocations.getRawValue() : []
      : (this.loadedPackage?.included_raffle_bundles ?? []);
    if (this.supportsRaffleBenefits) {
      if (this.raffleLoading() || this.raffleError())
        return this.error('Load raffle prizes and bundles before saving.');
      const keys = allocations.map(line => line.prize_id + ':' + line.bundle_id);
      if (this.raffleAllocations.invalid || (this.rafflePrizes().length > 0 && !allocations.length) ||
          new Set(keys).size !== keys.length || allocations.some(line =>
            !this.rafflePrizes().some(prize => prize.raffle_prize_id === line.prize_id) ||
            !this.raffleBundles().some(bundle => bundle.bundle_id === line.bundle_id)) ||
          allocations.reduce((sum, _, index) => sum + this.raffleEntryCount(index), 0) > 10000) {
        this.raffleAllocations.markAllAsTouched();
        return this.error('Select an available prize and bundle for each allocation, with a whole bundle quantity, no duplicates, and at most 10,000 entries.');
      }
    }
    const v = this.form.getRawValue();
    const pkg: EventSponsorshipPackage = {
      ...this.loadedPackage,
      event_id: this.eventId,
      event_type: this.loadedPackage?.event_type ?? this.eventType,
      ...(this.packageId ? { sponsorship_package_id: this.packageId } : {}),
      name: v.name.trim(),
      label: v.label.trim(),
      description: v.description.trim(),
      icon: v.icon.trim(),
      price: v.price!,
      quantity_available: v.quantity_available!,
      included_admissions: v.included_admissions || 0,
      included_raffle_bundles: allocations,
      display_order: v.display_order,
      available: v.available,
      benefits: v.benefits.map((b) => b.trim()).filter(Boolean),
      collect_organization_name: v.collect_organization_name,
      collect_contact_info:
        v.collect_contact_person_name || v.collect_email_address || v.collect_phone_number,
      collect_logo: v.collect_upload_logo,
      require_additional_info: v.collect_additional_notes,
    };
    this.busy.set(true);
    this.saveNotice.begin('Saving sponsorship package…');
    try {
      const request = packageRequest(this.organizationId(), pkg, this.eventType === 'raffle');
      await firstValueFrom(
        this.packageId
          ? this.service.updateOrganizationSponsorshipPackage(
              this.organizationId(),
              this.packageId,
              request,
            )
          : this.service.saveOrganizationSponsorshipPackage(this.organizationId(), request),
      );
      this.editing.set(false);
      this.failed.set(false);
      this.message.set('Sponsorship package saved.');
      this.saveNotice.show('success', 'Sponsorship package saved.');
      await this.load();
    } catch {
      this.error(
        'Unable to save the sponsorship package. Your changes are retained; please retry.',
      );
    } finally {
      this.busy.set(false);
    }
  }
  async remove(pkg: EventSponsorshipPackage): Promise<void> {
    if (
      this.busy() ||
      !pkg.sponsorship_package_id ||
      !(await confirmAction('Delete sponsorship package "' + pkg.name + '"?'))
    )
      return;
    this.busy.set(true);
    try {
      await firstValueFrom(
        this.service.deleteOrganizationSponsorshipPackage(
          this.organizationId(),
          pkg.sponsorship_package_id,
        ),
      );
      await this.load();
    } catch {
      this.error('Unable to delete the sponsorship package. Please retry.');
    } finally {
      this.busy.set(false);
    }
  }
  async reorder(pkg: EventSponsorshipPackage, order: number | null | undefined): Promise<void> {
    if (this.busy() || order == null || !Number.isFinite(order)) return;
    const sorted = [...this.packages()];
    const previous = sorted.findIndex(
      (p) => p.sponsorship_package_id === pkg.sponsorship_package_id,
    );
    const next = Math.max(0, Math.min(sorted.length - 1, Math.trunc(order) - 1));
    if (previous < 0 || previous === next) return;
    sorted.splice(previous, 1);
    sorted.splice(next, 0, pkg);
    this.busy.set(true);
    this.saveNotice.begin('Saving sponsorship display order…');
    try {
      for (const [index, value] of sorted.entries()) {
        if (value.display_order === index + 1 || !value.sponsorship_package_id) continue;
        await firstValueFrom(
          this.service.updateOrganizationSponsorshipPackage(
            this.organizationId(),
            value.sponsorship_package_id,
            packageRequest(this.organizationId(), { ...value, display_order: index + 1 }, this.eventType === 'raffle'),
          ),
        );
      }
      this.failed.set(false);
      this.message.set('Sponsorship display order saved.');
      this.saveNotice.show('success', 'Sponsorship display order saved.');
    } catch {
      this.error(
        'Some display-order changes could not be saved. Reloaded saved order; please retry.',
      );
    } finally {
      await this.load();
      this.busy.set(false);
    }
  }
  private error(message: string): void {
    this.failed.set(true);
    this.message.set(message);
    this.saveNotice.show('error', message);
  }
}
