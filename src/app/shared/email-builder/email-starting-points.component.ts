import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

export const EMAIL_CREATION_OPTIONS = [
  {
    id: 'ai',
    title: 'Help me create an email',
    icon: 'bi bi-stars',
    description:
      'Tell us what you want to accomplish. Our AI assistant will help write and design your email.',
  },
  {
    id: 'template',
    title: 'Use an email template',
    icon: 'bi bi-envelope-paper',
    description: 'Choose from ready-to-use designs or your own saved templates.',
  },
  {
    id: 'reuse',
    title: 'Reuse a previous email',
    icon: 'bi bi-files',
    description: "Start with an email you've sent before and update it for your audience.",
  },
  {
    id: 'blank',
    title: 'Write my own email',
    icon: 'bi bi-pencil-square',
    description:
      'Start from scratch with a simple text editor or our drag-and-drop email designer.',
  },
];

@Component({
  selector: 'app-email-starting-points',
  imports: [ButtonModule],
  templateUrl: './email-starting-points.component.html',
  styleUrl: './email-starting-points.component.css',
})
export class EmailStartingPointsComponent {
  readonly options = EMAIL_CREATION_OPTIONS;
  @Input() selected = '';
  @Input() disabled = false;
  @Input() started = false;
  @Input() availableModes: readonly string[] = [];
  @Input() draftCount = 0;
  @Input() hasMoreDrafts = false;
  @Output() selectedChange = new EventEmitter<string>();
  @Output() draftsRequested = new EventEmitter<void>();
  available(mode: string): boolean {
    return this.availableModes.includes(mode);
  }
  select(mode: string): void {
    if (!this.disabled && !this.started && this.available(mode)) this.selectedChange.emit(mode);
  }
}
