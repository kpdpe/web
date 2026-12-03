import { Component, HostListener, computed, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { QueryParamPreservationService } from '../../../core/query-params/query-param-preservation.service';
import { primaryNavigation, secondaryNavigation } from '../../../data/routes.model';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './site-header.html',
  styleUrl: './site-header.css',
})
export class SiteHeader {
  readonly navItems = primaryNavigation;
  readonly secondaryItems = secondaryNavigation;
  readonly isMenuOpen = signal(false);
  readonly preservedQueryParams = computed(() => this.queryParams.queryParams());

  constructor(private readonly queryParams: QueryParamPreservationService) {}

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  @HostListener('document:keydown.escape')
  closeMenuWithEscape(): void {
    this.closeMenu();
  }
}
