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
import { TabModule } from '@syncfusion/ej2-angular-navigations';
import { compareGridDates } from '../ui/grid-date-sort';
import { CampaignTeam } from '../../features/campaign/campaign.service';
import { IndividualTeamCaptainComponent } from '../../features/individual/individual-team-captain.component';
import { TeamEditorComponent } from './team-editor.component';
@Component({
  selector: 'app-teams',
  imports: [
    ButtonModule,
    TextBoxModule,
    GridModule,
    TabModule,
    IndividualTeamCaptainComponent,
    TeamEditorComponent,
  ],
  providers: [PageService, SortService],
  templateUrl: './teams.component.html',
  styleUrl: './teams.component.css',
})
export class TeamsComponent {
  @Input() form!: FormGroup;
  @Input() campaignId: string = '';
  @Input() editingId: string = '';
  @Input() showForm: boolean = false;
  @Input() editorTab: number = 0;
  @Input() search: string = '';
  gridRows: CampaignTeam[] = [];
  @Input() set rows(value: readonly CampaignTeam[]) {
    this.gridRows = [...value];
  }
  @Input() pageSettings: PageSettingsModel = { pageSize: 20 };
  @Input() saving: boolean = false;
  @Input() loading: boolean = false;
  @Input() loadFailed: boolean = false;
  readonly compareGridDates = compareGridDates;
  @Output() readonly searchChanged = new EventEmitter<string>();
  @Output() readonly editorTabChanged = new EventEmitter<number>();
  @Output() readonly toggleRequested = new EventEmitter<void>();
  @Output() readonly saveRequested = new EventEmitter<void>();
  @Output() readonly cancelRequested = new EventEmitter<void>();
  @Output() readonly editRequested = new EventEmitter<CampaignTeam>();
  @Output() readonly deleteRequested = new EventEmitter<CampaignTeam>();
  @Output() readonly openRequested = new EventEmitter<CampaignTeam>();
  @Output() readonly manageMembersSaveRequested = new EventEmitter<void>();
}
