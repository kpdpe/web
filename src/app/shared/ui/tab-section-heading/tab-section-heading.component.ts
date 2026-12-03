import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-tab-section-heading',
  templateUrl: './tab-section-heading.component.html',
  styleUrl: './tab-section-heading.component.css',
})
export class TabSectionHeadingComponent {
  @Input({ required: true }) title = '';
  @Input() description = '';
}
