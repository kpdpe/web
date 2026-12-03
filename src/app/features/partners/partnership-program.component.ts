import { DOCUMENT } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-partnership-program',
  host: { class: 'partner-brand-page' },
  imports: [RouterLink],
  templateUrl: './partnership-program.component.html',
  styleUrl: './partnership-program.component.css',
})
export class PartnershipProgramComponent {
  private readonly document = inject(DOCUMENT);

  scrollToPrograms(event: Event): void {
    event.preventDefault();
    this.document
      .getElementById('partner-programs')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
