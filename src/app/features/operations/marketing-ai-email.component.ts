import { ChangeDetectorRef, Component, DestroyRef, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { EmailAiProposal, EmailAiProposalService } from '../../shared/email-builder/email-ai-proposal.service';
import { MarketingOption } from './marketing-emails.service';

@Component({ selector: 'app-marketing-ai-email', imports: [FormsModule, ButtonModule, DialogModule, TextBoxModule, DropDownListModule],
  templateUrl: './marketing-ai-email.component.html', styleUrl: './marketing-ai-email.component.css' })
export class MarketingAiEmailComponent {
  private readonly ai = inject(EmailAiProposalService);
  private readonly changes = inject(ChangeDetectorRef);
  private readonly destroy = inject(DestroyRef);
  @Input() resources: MarketingOption[] = [];
  @Output() accepted = new EventEmitter<EmailAiProposal>();
  @Output() closed = new EventEmitter<void>();
  purpose = ''; audience = ''; tone = 'Clear and welcoming'; instruction = ''; resourceId = '';
  busy = false; error = ''; proposal: EmailAiProposal | null = null;
  fields = { text: 'name', value: 'id' };
  generate(): void {
    if (this.busy || !this.purpose.trim()) return;
    this.busy = true; this.error = ''; this.proposal = null;
    this.ai.generateMarketing({ mode: 'generate', purpose: this.purpose, audience: this.audience, tone: this.tone,
      instruction: this.instruction, resource_id: this.resourceId || '' }).pipe(takeUntilDestroyed(this.destroy)).subscribe({
      next: proposal => { this.proposal = proposal; this.busy = false; this.changes.markForCheck(); },
      error: () => { this.error = 'The proposal could not be completed. Your email is unchanged. Retry when ready.'; this.busy = false; this.changes.markForCheck(); },
    });
  }
  accept(): void { if (this.proposal && !this.busy) this.accepted.emit(this.proposal); }
}
