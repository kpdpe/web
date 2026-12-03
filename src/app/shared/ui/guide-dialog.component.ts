import {
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';

export interface GuideTopic {
  readonly title: string;
  readonly steps: readonly string[];
  readonly video?: string;
  readonly embed?: string;
}
let guideId = 0;

@Component({
  selector: 'app-guide-dialog',
  imports: [ButtonModule, DialogModule, DropDownListModule],
  templateUrl: './guide-dialog.component.html',
  styleUrl: './guide-dialog.component.css',
})
export class GuideDialogComponent {
  readonly heading = input('Guide Me');
  readonly topics = input.required<readonly GuideTopic[]>();
  readonly initialTopic = input('');
  readonly closed = output<void>();
  readonly selected = signal('');
  readonly expanded = signal(false);
  readonly overflowing = signal(false);
  readonly id = 'platform-guide-' + ++guideId;
  readonly instructions = viewChild<ElementRef<HTMLOListElement>>('instructions');
  readonly topic = computed(
    () =>
      this.topics().find((topic) => topic.title === (this.selected() || this.initialTopic())) ??
      this.topics()[0],
  );
  readonly titles = computed(() => this.topics().map((topic) => topic.title));
  private readonly sanitizer = inject(DomSanitizer);
  readonly embedUrl = computed(() => {
    const value = this.topic()?.embed;
    if (!value) return null;
    const url = new URL(value);
    if (url.origin !== 'https://www.youtube.com' || !url.pathname.startsWith('/embed/'))
      return null;
    return this.sanitizer.bypassSecurityTrustResourceUrl(value);
  });

  constructor() {
    effect((onCleanup) => {
      const list = this.instructions()?.nativeElement;
      if (!list) {
        this.overflowing.set(false);
        return;
      }
      // Observe wrapped content, including changes caused by narrow screens and font loading.
      const measure = () => this.overflowing.set(list.scrollHeight > 192);
      const observer = new ResizeObserver(measure);
      observer.observe(list);
      measure();
      onCleanup(() => observer.disconnect());
    });
  }

  selectTopic(title: string): void {
    this.selected.set(title);
    this.expanded.set(false);
  }
}
