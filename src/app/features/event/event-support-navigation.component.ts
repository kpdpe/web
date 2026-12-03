import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { eventSupportNavigation } from '../../core/auth/event-support-navigation';

@Component({
  selector: 'aside[app-event-support-navigation]',
  imports: [RouterLink, ButtonModule],
  templateUrl: './event-support-navigation.component.html',
  styleUrl: './event-support-navigation.component.css',
  host: { class: 'nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu event-sidebar', 'aria-label': 'Event support sections' },
})
export class EventSupportNavigationComponent {
  readonly eventRoute = eventSupportNavigation();
  private readonly route = inject(ActivatedRoute);
  readonly groups = [
    { title: 'Event', items: [
      { key: 'edit', label: 'Events', path: '/event', icon: 'bi-calendar-event' },
      { key: 'sponsorshippackages', label: 'Sponsorships', path: '/event/sponsorshippackages', icon: 'bi-heart-fill' },
    ] },
    { title: 'Ticketing', items: [
      { key: 'tickettypes', label: 'Ticket Types', path: '/event/tickettypes', icon: 'bi-ticket-perforated' },
      { key: 'attributes', label: 'Attributes', path: '/event/attributes', icon: 'bi-list-check' },
      { key: 'pricecategory', label: 'Price Categories', path: '/event/pricecategory', icon: 'bi-tags' },
      { key: 'promocodes', label: 'Promo Codes', path: '/event/promocodes', icon: 'bi-tag' },
    ] },
    { title: 'Order', items: [
      { key: 'orders', label: 'Event Ticket', path: '/event/orders', icon: 'bi-receipt' },
      { key: 'sponsorshiporders', label: 'Sponsorship Package', path: '/event/sponsorshiporders', icon: 'bi-heart' },
    ] },
    { title: 'Resources', items: [
      { key: 'downloads', label: 'Downloads', path: '/event/downloads', icon: 'bi-cloud-arrow-down' },
    ] },
  ];
  active(key: string): boolean {
    const data = this.route.snapshot.data;
    const mode = data['eventEditMode'];
    const tab = data['eventSection'] || data['eventTab'] ||
      (data['eventComponent'] === 'ticket' ? 'tickettypes' : data['eventComponent'] === 'promo' ? 'promocodes' :
       mode === 'attribute' ? 'attributes' : mode === 'pricecategory' ? 'pricecategory' : mode === 'order' ? 'orders' : 'edit');
    return key === tab;
  }
}
