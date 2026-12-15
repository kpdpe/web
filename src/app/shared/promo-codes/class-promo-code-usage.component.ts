import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { compareGridDates } from "../ui/grid-date-sort";
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  inject,
  signal,
} from "@angular/core";
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { ButtonModule } from "@syncfusion/ej2-angular-buttons";
import { DateRangePickerModule } from "@syncfusion/ej2-angular-calendars";
import {
  CheckBoxSelectionService,
  MultiSelectModule,
} from "@syncfusion/ej2-angular-dropdowns";
import {
  AggregateService,
  ExcelExportService,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from "@syncfusion/ej2-angular-grids";
import { Subscription, finalize, forkJoin } from "rxjs";
import {
  AuthSessionService,
  organizationIdFor,
} from "../../core/auth/auth-session.service";
import {
  ClassRecord,
  ClassService,
  arrayFromApi,
} from "../../features/class/class.service";
import { SearchComponent } from "../search/search.component";

interface PromoSignup {
  readonly order_id?: string;
  readonly order_number?: string;
  readonly class_id?: string;
  readonly class_date?: string;
  readonly name?: string;
  readonly price?: number;
  readonly promo_code?: string;
  readonly create_date?: string;
  readonly promo_discount?: {
    readonly price?: number;
    readonly discount_amount?: number;
  };
}

@Component({
  selector: "app-class-promo-code-usage",
  imports: [
    ReactiveFormsModule,
    ButtonModule,
    DateRangePickerModule,
    MultiSelectModule,
    GridModule,
    SearchComponent,
  ],
  providers: [
    CheckBoxSelectionService,
    AggregateService,
    ExcelExportService,
    PageService,
    SearchService,
    SortService,
  ],
  templateUrl: "./class-promo-code-usage.component.html",
  styleUrl: "./class-promo-code-usage.component.css",
})
export class ClassPromoCodeUsageComponent implements OnChanges, OnDestroy {
  private readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly compareGridDates = compareGridDates;
  @Input({ required: true }) promoCode = "";
  @Output() readonly closed = new EventEmitter<void>();
  private readonly sessions = inject(AuthSessionService);
  private readonly classesService = inject(ClassService);
  private readonly fb = inject(FormBuilder).nonNullable;
  private request?: Subscription;
  private allRows: ReturnType<typeof signupRow>[] = [];
  readonly classes = signal<readonly ClassRecord[]>([]);
  readonly rows = signal<ReturnType<typeof signupRow>[]>([]);
  readonly loading = signal(false);
  readonly errorMessage = signal("");
  readonly classFields = { text: "name", value: "class_id" };
  readonly pageSettings = { pageSize: 20, pageSizes: [20, 50, 100, 200] };
  readonly filterForm = this.fb.group({
    classes: [[] as string[], Validators.required],
    dateRange: [defaultDateRange(), [Validators.required, validDateRange]],
  });
  readonly totalLabel = () => "Total";

  ngOnChanges(): void {
    this.load();
  }
  ngOnDestroy(): void {
    this.request?.unsubscribe();
  }

  load(): void {
    this.request?.unsubscribe();
    this.rows.set([]);
    this.allRows = [];
    this.classes.set([]);
    this.errorMessage.set("");
    const organizationId = this.supportContext?.value.organization.organization_id ?? organizationIdFor(this.sessions.session());
    if (!organizationId || !this.promoCode.trim()) {
      this.errorMessage.set(
        "An organization and promo code are required to load usage.",
      );
      return;
    }
    this.loading.set(true);
    this.request = forkJoin({
      signups: this.classesService.getClassSignupsUsedPromocode(
        organizationId,
        this.promoCode.trim(),
      ),
      classes: this.classesService.getOrganizationClasses(organizationId),
    })
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (result) => {
          this.allRows = arrayFromApi<PromoSignup>(
            result.signups,
            "signups",
          ).map(signupRow);
          const classes = arrayFromApi<ClassRecord>(
            result.classes,
            "classes",
            "classList",
          );
          this.classes.set(classes);
          this.filterForm.controls.classes.setValue(
            classes.map((item) => item.class_id ?? "").filter(Boolean),
          );
          this.applyFilter();
        },
        error: () =>
          this.errorMessage.set(
            "Unable to load promo code usage. Please try again.",
          ),
      });
  }

  applyFilter(): void {
    this.filterForm.markAllAsTouched();
    // Source behavior: an incomplete filter shows the unfiltered report.
    if (this.filterForm.invalid) {
      this.rows.set([...this.allRows]);
      return;
    }
    const { classes, dateRange } = this.filterForm.getRawValue();
    const start = new Date(dateRange[0]);
    const end = new Date(dateRange[1]);
    start.setHours(0, 0, 0, 0);
    end.setHours(23, 59, 59, 999);
    this.rows.set(
      this.allRows.filter((row) => {
        const created = new Date(row.createDate);
        return (
          classes.includes(row.classId) && created >= start && created <= end
        );
      }),
    );
  }
}

function signupRow(signup: PromoSignup) {
  return {
    orderNumber: signup.order_number ?? "",
    classId: signup.class_id ?? "",
    classDate: signup.class_date ? new Date(signup.class_date) : null,
    className: signup.name?.trim() ?? "",
    price: signup.promo_discount?.price ?? 0,
    paidAmountWithPromo: signup.price ?? 0,
    promocodeName: signup.promo_code?.trim() ?? "",
    discountAmount: signup.promo_discount?.discount_amount ?? 0,
    createDate: signup.create_date ?? "",
  };
}

function defaultDateRange(): Date[] {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  return [new Date(today.getFullYear(), 0, 1), tomorrow];
}

function validDateRange(control: AbstractControl) {
  const dates: unknown = control.value;
  return Array.isArray(dates) &&
    dates.length === 2 &&
    dates.every(
      (date) => date instanceof Date && Number.isFinite(date.getTime()),
    ) &&
    dates[0] <= dates[1]
    ? null
    : { invalidDateRange: true };
}
