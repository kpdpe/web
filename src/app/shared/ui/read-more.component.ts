import { Component, Input, OnChanges, computed, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';

@Component({
  selector: 'app-read-more',
  imports: [ButtonModule],
  templateUrl: './read-more.component.html',
  styleUrl: './read-more.component.css',
})
export class ReadMoreComponent implements OnChanges {
  @Input() content: unknown = '';
  @Input() limit = 120;
  @Input() completeWords = true;
  readonly expanded = signal(false);
  private readonly fullContent = signal('');
  private readonly shortenedContent = signal('');
  readonly canExpand = computed(() => this.shortenedContent() !== this.fullContent());
  readonly displayedContent = computed(() =>
    this.expanded() ? this.fullContent() : this.shortenedContent(),
  );

  ngOnChanges(): void {
    const content = typeof this.content === 'string' ? this.content : '';
    const limit = Number.isFinite(this.limit) ? Math.max(0, Math.floor(this.limit)) : 120;
    this.fullContent.set(content);
    this.expanded.set(false);
    if (content.length <= limit) {
      this.shortenedContent.set(content);
      return;
    }
    const wordBoundary = content.slice(0, limit).lastIndexOf(' ');
    // A long first word must not disappear when no word boundary exists.
    const end = this.completeWords && wordBoundary > 0 ? wordBoundary : limit;
    this.shortenedContent.set(`${content.slice(0, end)}...`);
  }

  toggleContent(): void {
    this.expanded.update((expanded) => !expanded);
  }
}
