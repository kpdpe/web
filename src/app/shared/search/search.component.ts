import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import type { GridComponent } from '@syncfusion/ej2-angular-grids';

@Component({
  selector: 'app-search',
  imports: [FormsModule, ButtonModule, DropDownListModule, TextBoxModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent {
  @Input() searchModel = '';
  @Input() showSearchButton = false;
  @Output() readonly searchModelChange = new EventEmitter<string>();
  @Output() readonly searchSubmitted = new EventEmitter<void>();
  @Input() grid?: Pick<GridComponent, 'search' | 'getColumns' | 'excelExport'>;
  @Input() isFromReport = false;
  @Input() exportFileName = 'Report.xlsx';
  @Input() isForPayType = false;
  @Input() isForChannelFilter = false;
  @Input() hideExportButon = false;
  @Input() selectedCampaignType = 'ALL';
  @Output() readonly selectPayType = new EventEmitter<string>();
  @Output() readonly selectChannel = new EventEmitter<string>();
  readonly exporting = signal(false);
  readonly exportError = signal('');
  selectedPayType = 'all';
  selectedChannel = 'all';
  readonly fields = { text: 'text', value: 'value' };
  readonly payTypes = [
    { text: 'ALL', value: 'all' },
    { text: 'OneTime', value: 'onetime' },
    { text: 'Recurring', value: 'recurring' },
    { text: 'Pledge', value: 'pledge' },
  ];
  readonly channels = [
    { text: 'ALL', value: 'all' },
    { text: 'Store', value: 'store' },
    { text: 'Event', value: 'event' },
    { text: 'Raffle', value: 'raffle' },
    { text: 'Auction', value: 'auction' },
  ];

  submitSearch(): void {
    this.search();
    this.searchSubmitted.emit();
  }

  search(): void {
    this.searchModelChange.emit(this.searchModel ?? '');
    this.grid?.search(this.searchModel ?? '');
  }

  async exporToExcel(): Promise<void> {
    if (!this.grid || this.exporting()) return;
    this.exportError.set('');
    this.exporting.set(true);
    try {
      // Include source report-only columns without changing live grid visibility.
      const columns = this.grid
        .getColumns()
        .filter(
          (column) =>
            column.visible !== false ||
            ['applicationfeeamt', 'totalAmount'].includes(column.field ?? ''),
        );
      await this.grid.excelExport({
        fileName: this.exportFileName,
        columns,
        includeHiddenColumn: true,
      });
    } catch {
      this.exportError.set('Unable to export this report. Please try again.');
    } finally {
      this.exporting.set(false);
    }
  }

  onPayTypeChange(event: { itemData?: { value?: string } | null }): void {
    if (event.itemData?.value) this.selectPayType.emit(event.itemData.value);
  }

  onChannelChange(event: { itemData?: { value?: string } | null }): void {
    if (event.itemData?.value) this.selectChannel.emit(event.itemData.value.toLowerCase());
  }

  setSelectedChannel(value: string): void {
    this.selectedCampaignType = value;
    this.selectedChannel = value.toLowerCase();
  }
}
