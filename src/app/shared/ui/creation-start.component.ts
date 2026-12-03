import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { SpeechToTextComponent } from './speech-to-text.component';
import { AI_PURPOSE_MIN_WORDS, purposeWordCount } from '../../core/config/ai-purpose-settings';

@Component({
  selector: 'app-creation-start',
  standalone: true,
  imports: [ReactiveFormsModule, ButtonModule, SwitchModule, TextBoxModule, SpeechToTextComponent],
  templateUrl: './creation-start.component.html',
  styleUrl: './creation-start.component.css',
})
export class CreationStartComponent {
  @Input() channel = 'campaign';
  @Input({ required: true }) expert!: FormControl;
  @Input({ required: true }) purpose!: FormControl;
  @Input() showPurpose = true;
  @Input() busy = false;
  @Input() message = '';
  @Input() canContinue = false;
  @Output() readonly start = new EventEmitter<void>();
  @Output() readonly continue = new EventEmitter<void>();
  readonly wordCount = purposeWordCount;
  readonly minimumWords = AI_PURPOSE_MIN_WORDS;
}
