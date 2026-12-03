import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CAMPAIGN_EDITOR_CONTEXT, supportManagementPath } from './campaign-editor-context';

@Component({
  selector: 'aside[app-channel-support-navigation]',
  imports: [RouterLink],
  templateUrl: './channel-support-navigation.component.html',
  styleUrl: './channel-support-navigation.component.css',
  host: { class: 'nav flex-lg-column flex-md-column flex-sm-row flex-row nav-pills me-0 w-auto sub-menu-list p-0 web-campaign-submenu', 'aria-label': 'Channel support sections' },
})
export class ChannelSupportNavigationComponent {
  readonly scope = inject(CAMPAIGN_EDITOR_CONTEXT)!;
  private readonly route = inject(ActivatedRoute);
  readonly channel = this.scope.value.record!.record_type;
  readonly base = [supportManagementPath(this.channel), this.scope.value.organization.organization_id, this.scope.value.record!.record_id];
  readonly sections = this.channel === 'store' ? [
    { label: 'Store', items: [
      { path: 'edit', label: 'Information', icon: 'bi-info-circle' },
      { path: 'items', label: 'Items', icon: 'bi-box' },
      { path: 'inventory', label: 'Inventory', icon: 'bi-boxes' },
      { path: 'import', label: 'Import Items', icon: 'bi-upload' },
    ] },
    { label: 'Organization activity', items: [
      { path: 'orders', label: 'Orders', icon: 'bi-receipt' },
      { path: 'attributes', label: 'Item Attributes', icon: 'bi-list' },
      { path: 'promocodes', label: 'Promo Codes', icon: 'bi-tag' },
    ] },
    { label: 'Resources', items: [{ path: 'downloads', label: 'Downloads', icon: 'bi-cloud-download' }] },
  ] : this.channel === 'class' ? [
    { label: 'Class', items: [{ path: 'edit', label: 'Information', icon: 'bi-info-circle' },
      { path: 'scheduled-pickups', label: 'Scheduled Pickups', icon: 'bi-calendar' }] },
    { label: 'Organization activity', items: [
      { path: 'orders', label: 'Orders', icon: 'bi-receipt' },
      { path: 'enrollment', label: 'Enrollment', icon: 'bi-people' },
      { path: 'transportation-service', label: 'Transportation Services', icon: 'bi-bus-front' },
      { path: 'promocodes', label: 'Promo Codes', icon: 'bi-tag' },
    ] },
    { label: 'Resources', items: [{ path: 'downloads', label: 'Downloads', icon: 'bi-cloud-download' }] },
  ] : [
    { label: this.channel === 'raffle' ? 'Raffle' : 'Auction', items: [
      { path: 'edit', label: 'Information', icon: 'bi-info-circle' },
      { path: 'packages', label: 'Sponsorships', icon: 'bi-heart' },
      ...(this.channel === 'raffle' ? [
        { path: 'prizes', label: 'Raffle Prizes', icon: 'bi-trophy' },
        { path: 'drawing', label: 'Raffle Drawing', icon: 'bi-ticket-perforated' },
        { path: 'promocodes', label: 'Promo Codes', icon: 'bi-tag' },
      ] : [{ path: 'auctionitem', label: 'Auction Items', icon: 'bi-hammer' }]),
    ] },
    { label: 'Activity', items: [
      { path: 'winners', label: 'Winners', icon: 'bi-trophy' },
      ...(this.channel === 'raffle' ? [{ path: 'orders', label: 'Ticket Orders', icon: 'bi-receipt' }] : []),
      { path: 'packageorders', label: 'Sponsorship Package Orders', icon: 'bi-gift' },
    ] },
    { label: 'Resources', items: [{ path: 'downloads', label: 'Downloads', icon: 'bi-cloud-download' }] },
  ];
  active(path: string): boolean {
    return this.route.snapshot.url[3]?.path === path;
  }
}
