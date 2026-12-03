import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { eventSupportNavigation } from '../../core/auth/event-support-navigation';
import {
  Component,
  OnChanges,
  SimpleChanges,
  Input,
  Output,
  EventEmitter,
  ViewChild,
} from '@angular/core';

import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import {
  GridComponent,
  GridModule,
  PageService,
  SearchService,
  SortService,
} from '@syncfusion/ej2-angular-grids';
import { PageSettingsModel } from '@syncfusion/ej2-grids';
import { PLATFORM_ICONS } from '../ui/platform-icons';
import { PromoCategory } from '../promo-codes/promo-code-list';

interface PromoGridRecord {
  readonly promo_code_id?: string;
  readonly id?: string;
  readonly code?: string;
  readonly activate_code?: boolean;
  readonly status_state?: string;
}

@Component({
  selector: 'app-promo-code-grid',
  imports: [RouterLink, ButtonModule, GridModule],
  providers: [PageService, SearchService, SortService],
  templateUrl: './promo-code-grid.component.html',
  styleUrl: './promo-code-grid.component.css',
})
export class PromoCodeGridComponent<
  T extends PromoGridRecord = PromoGridRecord,
> implements OnChanges {
  private readonly eventNavigation = eventSupportNavigation();
  private readonly channelNavigation = channelSupportNavigation();
  readonly eventRoute = (commands: string | readonly unknown[]) => this.channelNavigation(this.eventNavigation(commands));
  @Input({ required: true }) rows: readonly T[] = [];
  @Input({ required: true }) category!: PromoCategory;
  @Input({ required: true }) pageSettings!: PageSettingsModel;
  @Output() readonly deleteRequested = new EventEmitter<T>();
  @Output() readonly reportRequested = new EventEmitter<string>();
  @ViewChild('grid') private grid?: GridComponent;
  readonly reportIcon = PLATFORM_ICONS.revenueImpact;

  columns: { field: string; label: string; width: number }[] = [];

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['category']) this.columns = this.buildColumns();
  }

  private buildColumns() {
    const isClass = this.category === 'class';
    const description = {
      field: 'description',
      label: 'Description',
      width: isClass || this.category === 'raffle' ? 220 : 200,
    };
    const type = {
      field: 'promo_type',
      label: isClass ? 'Type' : 'Code Type',
      width: 140,
    };
    return [
      { field: 'code', label: 'Code', width: isClass ? 160 : 150 },
      {
        field: this.category === 'raffle' ? 'raffles' : 'events',
        label: {
          event: 'Events',
          class: 'Classes',
          raffle: 'Raffles',
          store: 'Store Items',
        }[this.category],
        width: isClass ? 220 : 170,
      },
      ...(isClass
        ? [
            description,
            type,
            { field: 'type_value', label: 'Value', width: 120 },
            { field: 'status_state', label: 'Status', width: 140 },
          ]
        : [type, description]),
    ];
  }

  search(value: string): void {
    this.grid?.search(value);
  }
  promoId(row: T): string {
    return String(row.promo_code_id ?? row.id ?? '');
  }
  isActive(row: T): boolean {
    return row.activate_code === true || String(row.status_state ?? '').toLowerCase() === 'active';
  }
}
