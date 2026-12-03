import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CreationStartComponent } from './creation-start.component';

/** Shared two-step presentation; domain owners retain validation and API contracts. */
@Component({
  selector: 'app-guided-creation-shell',
  imports: [ButtonModule, CreationStartComponent, RouterLink],
  templateUrl: './guided-creation-shell.component.html',
  styleUrl: './guided-creation-shell.component.css',
})
export class GuidedCreationShellComponent {
  @Input({ required: true }) channel = '';
  get managementLink(): { route: string; label: string } | undefined {
    const links: Record<string, { route: string; label: string }> = {
      campaign: { route: '/campaign', label: 'Back to Campaigns' },
      event: { route: '/event', label: 'Back to Events' },
      raffle: { route: '/raffle', label: 'Back to Raffles' },
      auction: { route: '/auction', label: 'Back to Auctions' },
      class: { route: '/class', label: 'Back to Classes' },
      store: { route: '/store', label: 'Back to Stores' },
    };
    return links[this.channel.toLowerCase()];
  }
  @Input({ required: true }) expert!: FormControl;
  @Input({ required: true }) purpose!: FormControl;
  @Input() step = 1;
  @Input() completed = false;
  @Input() generating = false;
  @Input() publishing = false;
  @Input() saving = false;
  @Input() savingOnly = false;
  @Input() saveDisabled = false;
  @Input() locked = false;
  @Input() editing = false;
  @Input() publishDisabled = false;
  @Input() publishHint = '';
  @Input() message = '';
  @Output() readonly start = new EventEmitter<void>();
  @Output() readonly previous = new EventEmitter<void>();
  @Output() readonly save = new EventEmitter<void>();
  @Output() readonly undo = new EventEmitter<void>();
  @Output() readonly publish = new EventEmitter<void>();
}
