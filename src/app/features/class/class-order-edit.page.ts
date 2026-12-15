import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { stringValue, numberValue } from '../../shared/forms/value-conversion';
import { ClassNavigationComponent } from '../../shared/class-navigation/class-navigation.component';
import { SortService } from '@syncfusion/ej2-angular-grids';
import { compareGridDates } from '../../shared/ui/grid-date-sort';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { CurrencyPipe } from '@angular/common';
import { computed, Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { GridModule, PageService } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { ClassOrder, ClassService, objectFromApi } from './class.service';

@Component({
  selector: 'app-class-order-edit-page',
  imports: [CampaignSupportBannerComponent,
    ClassNavigationComponent,
    AccountWorkspaceHeaderComponent,
    ButtonModule,
    CurrencyPipe,
    GridModule,
    ReactiveFormsModule,
    RouterLink,
    TextBoxModule,
  ],
  providers: [SortService, PageService],
  templateUrl: './class-order-edit.page.html',
  styleUrl: './class-order-edit.page.css',
})
export class ClassOrderEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly compareGridDates = compareGridDates;
  readonly signupGridRows = computed(() =>
    this.signupItems().map((item, index) => ({
      ...item,
      rowNumber: index + 1,
    })),
  );
  readonly orderNumber = computed(
    () => stringValue(this.order().order_number),
  );
  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly classService = inject(ClassService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  readonly statusMessage = signal('');
  readonly saving = signal(false);
  readonly order = signal<Partial<ClassOrder>>({});
  orderId = '';
  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    notes: [''],
  });

  ngOnInit(): void {
    this.orderId = stringValue(this.route.snapshot.paramMap.get('orderid'));
    this.load();
  }

  save(): void {
    const requestSession = this.sessions.session();
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.statusMessage.set('Enter a valid email before updating the order.');
      return;
    }
    const organizationId = this.organizationId();
    const raw = this.order();
    const request = {
      order: {
        ...raw,
        email: this.form.controls.email.value.trim(),
        notes: this.form.controls.notes.value.trim(),
      },
    };
    saveChannelRequest({
      saving: this.saving,
      request: () =>
        this.classService.updateClassOrderDetails(organizationId, this.orderId, request),
      next: () => {
        void this.router.navigate(this.supportRoute(['/class/orders']));
      },
      error: () => {
        this.statusMessage.set('Unable to update class order.');
      },
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  statusState(): string {
    const status = stringValue(this.order().status_state).trim();
    return status
      ? `${status.charAt(0).toUpperCase()}${status.slice(1).toLowerCase()}`
      : '';
  }

  totalAmount(): number {
    return numberValue(this.order().total_amount);
  }

  signupItems(): readonly Record<string, any>[] {
    const items = this.order().signup_items;
    return Array.isArray(items) ? (items as readonly Record<string, any>[]) : [];
  }

  stringValue(value: unknown): string {
    return stringValue(value);
  }

  numberValue(value: unknown): number {
    return numberValue(value);
  }

  private load(): void {
    const organizationId = this.organizationId();
    this.classService.getClassOrderDetails(organizationId, this.orderId).subscribe({
      next: (response) => {
        const wrapper = objectFromApi<{
          order?: ClassOrder;
          signup_items?: readonly unknown[];
        }>(response);
        const order = {
          ...(wrapper.order ?? objectFromApi<ClassOrder>(response, 'order')),
          signup_items: wrapper.signup_items as readonly unknown[] | undefined,
        };
        this.order.set(order);
        this.form.patchValue({
          email: stringValue(order.email),
          notes: stringValue(order.notes).trim(),
        });
      },
      error: () => this.statusMessage.set('Unable to load class order.'),
    });
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
  }
}
