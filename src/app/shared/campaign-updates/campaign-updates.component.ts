import { Component, Input, Output, EventEmitter } from '@angular/core';

import { FormGroup } from '@angular/forms';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';

import {
  GridModule,
  PageService,
  SortService,
  PageSettingsModel,
} from '@syncfusion/ej2-angular-grids';

import { compareGridDates } from '../ui/grid-date-sort';
import { CampaignUpdate } from '../../features/campaign/campaign.service';
import { UpdateEditorComponent } from './update-editor.component';
@Component({
  selector: 'app-newui-managecampaignupdates',
  imports: [ButtonModule, TextBoxModule, GridModule, UpdateEditorComponent],
  providers: [PageService, SortService],
  templateUrl: './campaign-updates.component.html',
  styleUrl: './campaign-updates.component.css',
})
export class CampaignUpdatesComponent {
  @Input() form!: FormGroup;
  @Input() saving: boolean = false;
  @Input() editingId: string = '';
  @Input() showForm: boolean = false;
  @Input() search: string = '';
  gridRows: CampaignUpdate[] = [];
  @Input() set rows(value: readonly CampaignUpdate[]) {
    this.gridRows = [...value];
  }
  @Input() pageSettings: PageSettingsModel = { pageSize: 20 };
  @Input() formatDate: (value: string | undefined) => string = (value) => value ?? '';
  readonly compareGridDates = compareGridDates;
  @Output() readonly searchChanged = new EventEmitter<string>();
  @Output() readonly toggleRequested = new EventEmitter<void>();
  @Output() readonly saveRequested = new EventEmitter<void>();
  @Output() readonly editRequested = new EventEmitter<CampaignUpdate>();
  @Output() readonly deleteRequested = new EventEmitter<CampaignUpdate>();
}
