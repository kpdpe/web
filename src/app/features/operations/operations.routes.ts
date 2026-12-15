import { modulesForPath } from '../../core/auth/operations-modules';
import { crmSupportRoutes } from './crm-support.routes';
import { inject } from '@angular/core';
import { MarketingEmailsService } from './marketing-emails.service';
import { CAMPAIGN_MANAGEMENT_TABS } from './campaign-management-navigation';
import { platformGrowthGuard } from '../platform-growth/platform-growth.guard';
import { CHANNELS, Channel } from './platform-channel.model';
import { Routes } from '@angular/router';
import { operationsAccessGuard } from '../../core/auth/operations-access.guard';
import { authGuard } from '../../core/auth/auth.guard';

// Module-owned routes; public URL prefix is mounted in app.routes.ts.
const definitions: Routes = [
  ...crmSupportRoutes,
  ...(['campaign', 'event', 'store', 'raffle', 'auction', 'class'] as const).map(channel => ({
    path: CHANNELS[channel].path + '/:organizationId/add',
    canActivate: [authGuard, platformGrowthGuard],
    canDeactivate: [(component: import('./campaign-support-editor.page').CampaignSupportEditorPage) => component.canLeave()],
    loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage),
    data: { channelCreate: true, creationChannel: channel, ...(channel === 'event' ? { eventSupport: true } : channel !== 'campaign' ? { channelSupport: channel, channelComponent: channel + '-edit' } : {}) },
    title: 'Add ' + CHANNELS[channel].singular + ' | GiveAnywhere',
  })),
  {
    path: 'staff', canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () => import('../staff-member/staff-member-management.page').then(m => m.StaffMemberManagementPage),
    data: { platformStaff: true }, title: 'Platform Staff Management | GiveAnywhere',
  },
  ...['add', 'edit/:staffid'].map(action => ({
    path: 'staff/:organizationId/' + action, canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () => import('../staff-member/staff-member-edit.page').then(m => m.StaffMemberEditPage),
    data: { platformStaff: true }, title: 'Manage Platform Staff | GiveAnywhere',
  })),
  {
    path: 'marketing/senders/add',
    canActivate: [authGuard, operationsAccessGuard],
    resolve: { platformCrmOrganizationId: () => inject(MarketingEmailsService).options().then(options => {
      if (!options.organization_id) throw new Error('Platform CRM context is unavailable.');
      return options.organization_id;
    }) },
    loadComponent: () => import('../crm/crm-edit.page').then(m => m.CrmEditPage),
    data: { editType: 'fromEmail', platformMarketingSender: true },
    title: 'Add Marketing Sender | GiveAnywhere',
  },
  { path: 'stores/:organizationId/:storeid/edit', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "store", "channelComponent": "store-edit"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/downloads', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSection": "downloads", "channelSupport": "store", "channelComponent": "store-edit"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/orders', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"storeTab": "orders", "channelSupport": "store", "channelComponent": "store-management"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/orderedit/:orderid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "store", "channelComponent": "store-order-edit"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/promocodes', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"storeTab": "promocodes", "channelSupport": "store", "channelComponent": "store-management"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/promocodes/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "store", "channelComponent": "store-promo-code-edit"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/promocodes/edit/:promo_code_id', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "store", "channelComponent": "store-promo-code-edit"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/items', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"storeTab": "items", "channelSupport": "store", "channelComponent": "store-management"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/inventory', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"storeTab": "inventory", "channelSupport": "store", "channelComponent": "store-management"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/import', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSection": "import", "channelSupport": "store", "channelComponent": "store-edit"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/item/add', canDeactivate: [(component: import('./campaign-support-editor.page').CampaignSupportEditorPage) => component.canLeave()], canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "store", "channelComponent": "store-item-edit"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/item/edit/:storeitemid', canDeactivate: [(component: import('./campaign-support-editor.page').CampaignSupportEditorPage) => component.canLeave()], canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "store", "channelComponent": "store-item-edit"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/attributes', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"storeTab": "attributes", "channelSupport": "store", "channelComponent": "store-management"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/attributes/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "store", "channelComponent": "store-attribute-edit"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'stores/:organizationId/:storeid/attributes/edit/:attributeid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "store", "channelComponent": "store-attribute-edit"}, title: 'Store Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/edit', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "class", "channelComponent": "class-edit"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/downloads', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSection": "downloads", "channelSupport": "class", "channelComponent": "class-edit"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/orders', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"classTab": "orders", "channelSupport": "class", "channelComponent": "class-management"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/orderedit/:orderid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "class", "channelComponent": "class-order-edit"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/promocodes', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"classTab": "promocodes", "channelSupport": "class", "channelComponent": "class-management"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/promocodes/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "class", "channelComponent": "class-promo-code-edit"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/promocodes/edit/:promo_code_id', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "class", "channelComponent": "class-promo-code-edit"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/enrollment', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"classTab": "enrollment", "channelSupport": "class", "channelComponent": "class-management"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/attendees', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "class", "channelComponent": "class-attendees"}, title: 'Class Attendees | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/transportation-service', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"classTab": "transportation", "channelSupport": "class", "channelComponent": "class-management"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/transportation-service/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "class", "channelComponent": "class-service-provider-edit"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/transportation-service/edit/:id', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "class", "channelComponent": "class-service-provider-edit"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/scheduled-pickups', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"classTab": "scheduledpickups", "channelSupport": "class", "channelComponent": "class-management"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/scheduled-pickups/:sessionid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"classTab": "scheduledpickups", "channelSupport": "class", "channelComponent": "class-management"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'classes/:organizationId/:classid/scheduled-pickups/details/:sessionid/:pickupid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "class", "channelComponent": "class-pickup-detail"}, title: 'Class Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/downloads', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { channelSupport: 'raffle', channelComponent: 'raffle-edit', channelSection: 'downloads' }, title: 'Raffle Downloads | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/edit', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "raffle", "channelComponent": "raffle-edit"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/packages', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"raffleTab": "packages", "channelSupport": "raffle", "channelComponent": "raffle-management"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/packageorders', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"raffleTab": "packageorders", "channelSupport": "raffle", "channelComponent": "raffle-management"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/prizes', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"raffleTab": "prizes", "channelSupport": "raffle", "channelComponent": "raffle-management"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/prizes/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "raffle", "channelComponent": "raffle-prize-edit"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/prizes/edit/:raffleprizeid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "raffle", "channelComponent": "raffle-prize-edit"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/drawing', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"raffleTab": "drawing", "channelSupport": "raffle", "channelComponent": "raffle-management"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/winners', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"raffleTab": "winners", "channelSupport": "raffle", "channelComponent": "raffle-management"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/winners/detail/:drawingid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "raffle", "channelComponent": "raffle-winner-detail"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/orders', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"raffleTab": "orders", "channelSupport": "raffle", "channelComponent": "raffle-management"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/promocodes', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"raffleTab": "promocodes", "channelSupport": "raffle", "channelComponent": "raffle-management"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/promocodes/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "raffle", "channelComponent": "raffle-promo-code-edit"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'raffles/:organizationId/:raffleid/promocodes/edit/:promo_code_id', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "raffle", "channelComponent": "raffle-promo-code-edit"}, title: 'Raffle Admin Support | GiveAnywhere' },
  { path: 'auctions/:organizationId/:auctionid/edit', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "auction", "channelComponent": "auction-edit"}, title: 'Auction Admin Support | GiveAnywhere' },
  { path: 'auctions/:organizationId/:auctionid/packages', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"auctionTab": "packages", "channelSupport": "auction", "channelComponent": "auction-management"}, title: 'Auction Admin Support | GiveAnywhere' },
  { path: 'auctions/:organizationId/:auctionid/packageorders', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"auctionTab": "packageorders", "channelSupport": "auction", "channelComponent": "auction-management"}, title: 'Auction Admin Support | GiveAnywhere' },
  { path: 'auctions/:organizationId/:auctionid/auctionitem', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"auctionTab": "items", "channelSupport": "auction", "channelComponent": "auction-management"}, title: 'Auction Admin Support | GiveAnywhere' },
  { path: 'auctions/:organizationId/:auctionid/auctionitem/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "auction", "channelComponent": "auction-item-edit"}, title: 'Auction Admin Support | GiveAnywhere' },
  { path: 'auctions/:organizationId/:auctionid/auctionitem/edit/:auctionitemid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"channelSupport": "auction", "channelComponent": "auction-item-edit"}, title: 'Auction Admin Support | GiveAnywhere' },
  { path: 'auctions/:organizationId/:auctionid/winners', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"auctionTab": "winners", "channelSupport": "auction", "channelComponent": "auction-management"}, title: 'Auction Admin Support | GiveAnywhere' },
  { path: 'auctions/:organizationId/:auctionid/downloads', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: {"auctionTab": "downloads", "channelSupport": "auction", "channelComponent": "auction-management"}, title: 'Auction Admin Support | GiveAnywhere' },
  ...(['raffle', 'auction', 'store', 'class'] as const).flatMap(channel =>
    ['', 'overview', 'all', 'support'].map(view => ({
      path: CHANNELS[channel].path + (view ? '/' + view : ''),
      canActivate: [authGuard, platformGrowthGuard],
      loadComponent: () => import('./event-management.page').then(m => m.EventManagementPage),
      data: { channel, eventView: view || 'overview' },
      title: CHANNELS[channel].singular + ' Management | GiveAnywhere',
    }))),
  { path: 'events/:organizationId/:eventid/tickettypes', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'management', eventTab: 'tickettypes' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/tickettypes/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'ticket' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/tickettypes/edit/:tickettypeid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'ticket' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/attributes', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'management', eventTab: 'attributes' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/attributes/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'auxiliary', eventEditMode: 'attribute' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/attributes/edit/:attributeid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'auxiliary', eventEditMode: 'attribute' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/pricecategory', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'management', eventTab: 'pricecategory' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/pricecategory/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'auxiliary', eventEditMode: 'pricecategory' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/pricecategory/edit/:price_category_id', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'auxiliary', eventEditMode: 'pricecategory' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/promocodes', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'management', eventTab: 'promocodes' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/promocodes/add', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'promo' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/promocodes/edit/:promo_code_id', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'promo' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/orders', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'management', eventTab: 'orders' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/orderedit/:orderid', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'auxiliary', eventEditMode: 'order' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/sponsorshiporders', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'management', eventTab: 'sponsorshiporders' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/sponsorshippackages', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'edit', eventSection: 'sponsorshippackages' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/downloads', canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true, eventComponent: 'edit', eventSection: 'downloads' }, title: 'Event Admin Support | GiveAnywhere' },
  { path: 'events/:organizationId/:eventid/edit', canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () => import('./campaign-support-editor.page').then(m => m.CampaignSupportEditorPage), data: { eventSupport: true }, title: 'Event Support Editor | GiveAnywhere' },
  ...['', 'overview', 'all', 'support'].map(view => ({path: 'events' + (view ? '/' + view : ''),
    canActivate: [authGuard, platformGrowthGuard], loadComponent: () => import('./event-management.page').then(m => m.EventManagementPage),
    data: {eventView: view || 'overview'}, title: 'Event Management | GiveAnywhere'})),
  {
    path: 'campaigns/:organizationId/:recordType/:campaignId/edit',
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () => import('./campaign-support-editor.page').then(module => module.CampaignSupportEditorPage),
    title: 'Campaign Support Editor | GiveAnywhere',
  },
  {
    path: 'campaigns',
    pathMatch: 'full',
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () => import('./campaign-management.page').then(module => module.CampaignManagementPage),
    data: { channel: 'campaign', campaignView: 'overview' },
    title: 'Campaign Management | GiveAnywhere',
  },
  ...CAMPAIGN_MANAGEMENT_TABS.map(tab => ({
    path: 'campaigns/' + tab.path,
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () => import('./campaign-management.page').then(module => module.CampaignManagementPage),
    data: { channel: 'campaign', campaignView: tab.path },
    title: 'Campaign Management | GiveAnywhere',
  })),
  {
    path: 'partners',
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () =>
      import('./business-development.page').then((module) => module.BusinessDevelopmentPage),
    data: { workspace: 'partners' },
    title: 'Partner Management | GiveAnywhere',
  },
  {
    path: 'business-development',
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () =>
      import('./business-development.page').then((module) => module.BusinessDevelopmentPage),
    title: 'Business Development | GiveAnywhere',
  },
  {
    path: 'donations-pledges',
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () =>
      import('./platform-giving.page').then((module) => module.PlatformGivingPage),
    title: 'Donations & Pledges | GiveAnywhere',
  },
  {
    path: 'accounts',
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () =>
      import('./platform-account.page').then((module) => module.PlatformAccountPage),
    title: 'Platform Account Management | GiveAnywhere',
  },
  ...Object.entries(CHANNELS).filter(([channel]) => !['campaign', 'event', 'raffle', 'auction', 'store', 'class'].includes(channel)).map(([channel, config]) => ({
    path: config.path,
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () =>
      import('./platform-channel.page').then((module) => module.PlatformChannelPage),
    data: { channel: channel as Channel },
    title: 'Platform ' + config.singular + ' Management | GiveAnywhere',
  })),
  {
    path: 'commissions',
    canActivate: [authGuard, operationsAccessGuard],
    loadComponent: () => import('./operations.page').then((module) => module.OperationsPage),
    canDeactivate: [(component: import('./operations.page').OperationsPage) => component.canLeave()],
    data: { referralCommissions: true },
    title: 'Referral Commission Dashboard | GiveAnywhere',
  },
  {
    path: 'support-center',
    canActivate: [authGuard, platformGrowthGuard],
    loadComponent: () =>
      import('./support/support-landing.page').then((module) => module.SupportLandingPage),
    title: 'Operations Support | GiveAnywhere',
  },
  {
    path: 'support',
    canActivate: [authGuard, operationsAccessGuard],
    loadComponent: () => import('./operations.page').then((m) => m.OperationsPage),
    canDeactivate: [(component: import('./operations.page').OperationsPage) => component.canLeave()],
    data: { operationsSupport: true },
    title: 'Support | GiveAnywhere',
  },
  {
    path: 'marketing',
    canActivate: [authGuard, operationsAccessGuard],
    loadComponent: () => import('./operations.page').then((m) => m.OperationsPage),
    canDeactivate: [(component: import('./operations.page').OperationsPage) => component.canLeave()],
    data: { platformMarketing: true },
    title: 'Marketing Emails | GiveAnywhere',
  },
  {
    path: 'resources',
    canActivate: [authGuard, operationsAccessGuard],
    loadComponent: () => import('./operations.page').then((m) => m.OperationsPage),
    canDeactivate: [(component: import('./operations.page').OperationsPage) => component.canLeave()],
    data: { resourcePublishing: true },
    title: 'Resource Center Publishing | GiveAnywhere',
  },
  {
    path: '',
    canActivate: [authGuard, operationsAccessGuard],
    loadComponent: () => import('./operations.page').then((m) => m.OperationsPage),
    canDeactivate: [(component: import('./operations.page').OperationsPage) => component.canLeave()],
    title: 'Operations | GiveAnywhere',
  },
  {
    path: 'add',
    canActivate: [authGuard, operationsAccessGuard],
    loadComponent: () => import('./referral-edit.page').then((m) => m.ReferralEditPage),
    title: 'Add Referral | GiveAnywhere',
  },
  {
    path: 'edit/:programId',
    canActivate: [authGuard, operationsAccessGuard],
    loadComponent: () => import('./referral-edit.page').then((m) => m.ReferralEditPage),
    title: 'Edit Referral | GiveAnywhere',
  },
  {
    path: 'spotlight/add',
    canActivate: [authGuard, operationsAccessGuard],
    loadComponent: () => import('./spotlight-edit.page').then((m) => m.SpotlightEditPage),
    title: 'Add Spotlight | GiveAnywhere',
  },
  {
    path: 'spotlight/edit/:spotlightId',
    canActivate: [authGuard, operationsAccessGuard],
    loadComponent: () => import('./spotlight-edit.page').then((m) => m.SpotlightEditPage),
    title: 'Edit Spotlight | GiveAnywhere',
  },
];

export const routes: Routes = definitions.map(route => route.redirectTo ? route : ({
  ...route, data: { ...route.data, operationsModules: modulesForPath(route.path) }
}));
