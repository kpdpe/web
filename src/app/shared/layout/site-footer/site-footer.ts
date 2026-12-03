import { Component, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QueryParamPreservationService } from '../../../core/query-params/query-param-preservation.service';
import { footerNavigationGroups } from '../../../data/routes.model';

@Component({
  selector: 'app-site-footer',
  imports: [RouterLink],
  templateUrl: './site-footer.html',
  styleUrl: './site-footer.css',
})
export class SiteFooter {
  readonly footerGroups = footerNavigationGroups;
  readonly year = new Date().getFullYear();
  readonly preservedQueryParams = computed(() => this.queryParams.queryParams());

  constructor(private readonly queryParams: QueryParamPreservationService) {}
}
