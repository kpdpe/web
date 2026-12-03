import { ModuleGuideComponent } from '../../shared/ui/module-guide.component';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-event-workspace-banner',
  imports: [ModuleGuideComponent, RouterLink, ButtonModule],
  styleUrl: './event-workspace-banner.component.css',
  templateUrl: './event-workspace-banner.component.html',
})
export class EventWorkspaceBannerComponent {
  @Input() support = false;
  @Input() sponsorship = false;
  @Input() eventEditor = false;
  @Input() editing = false;
  @Input() eventId = '';
  @Input() packageId = '';
  @Output() readonly editEvent = new EventEmitter<void>();
  @Output() readonly managePackages = new EventEmitter<MouseEvent>();
}
