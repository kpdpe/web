import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QueryParamPreservationService } from '../../core/query-params/query-param-preservation.service';
import { testimonials } from '../../data/marketing-content.model';

@Component({
  selector: 'app-spotlight-page',
  imports: [RouterLink],
  templateUrl: './spotlight.page.html',
  styleUrl: './spotlight.page.css',
})
export class SpotlightPage {
  readonly stories = testimonials;
  constructor(readonly query: QueryParamPreservationService) {}
}
