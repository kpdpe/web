import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { OperationsService, SpotlightItem } from '../operations/operations.service';
import { SpotlightTileComponent } from '../../shared/spotlight/spotlight-tile.component';

@Component({
  selector: 'app-campaign-spotlight-page',
  imports: [SpotlightTileComponent, ButtonModule],
  templateUrl: './campaign-spotlight.page.html',
  styleUrl: './campaign-spotlight.page.css',
})
export class CampaignSpotlightPage implements OnInit {
  private readonly service = inject(OperationsService);
  private readonly destroyRef = inject(DestroyRef);
  readonly loading = signal(false);
  readonly error = signal('');
  readonly sections = signal<
    readonly {
      title: string;
      category: 'headline' | 'cause' | 'organization';
      items: readonly SpotlightItem[];
    }[]
  >([]);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    if (this.loading()) return;
    this.loading.set(true);
    this.error.set('');
    this.service
      .getSpotlights()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => {
          const sections: {
            title: string;
            category: 'headline' | 'cause' | 'organization';
            items: readonly SpotlightItem[];
          }[] = [
            { title: 'Headlines', category: 'headline', items: response.headlines ?? [] },
            { title: 'Causes', category: 'cause', items: response.causes ?? [] },
            {
              title: 'Organizations',
              category: 'organization',
              items: response.organizations ?? [],
            },
          ];
          this.sections.set(sections.filter((section) => section.items.length > 0));
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Unable to load Spotlight. Please try again.');
          this.loading.set(false);
        },
      });
  }
}
