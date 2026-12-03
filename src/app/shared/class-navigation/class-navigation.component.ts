import { inject } from '@angular/core';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { ChannelSupportNavigationComponent } from '../../core/auth/channel-support-navigation.component';
import { Component, Input, Output, EventEmitter } from '@angular/core';

import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CLASS_MENU_ITEMS, CLASS_MENU_SECTIONS, ClassTab } from './class-navigation';
@Component({
  selector: 'app-class-navigation',
  imports: [ChannelSupportNavigationComponent,RouterLink, ButtonModule],

  templateUrl: './class-navigation.component.html',
  styleUrl: './class-navigation.component.css',
})
export class ClassNavigationComponent {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  @Input() active: ClassTab = 'classes';
  @Input() editingClass = false;
  @Input() downloadsAvailable = false;
  @Input() downloadsActive = false;
  @Output() readonly downloadsRequested = new EventEmitter<void>();
  @Output() readonly informationRequested = new EventEmitter<void>();
  readonly sections = CLASS_MENU_SECTIONS;
  itemsFor(section: string) {
    return CLASS_MENU_ITEMS.filter((item) => item.section === section);
  }
}
