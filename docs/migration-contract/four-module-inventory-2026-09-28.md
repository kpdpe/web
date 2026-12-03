# Event, Raffle, Auction and Class parity inventory

Source: Web origin/develop `11654ff19bbcde3f87a2e5565f4b336d122040fb`. Target: existing local Web2.0. Initial inventory before implementation; file/route presence is not certification of parity. Local changes only.

## event

| Source page | Form fields | Visible action bindings | Initial action |
|---|---|---|---|
| pages\components\events\add-edit-event\add-edit-event.component.ts | name, campaign_id, event_start_date, event_start_time, event_end_date, event_end_time, recurrence, recurring_interval, repeat_option, recurring_end_datetime, video_url, open, required_additional_info, description, location_name, street_1, street_2, state, city, postal_code, event_datetime | 42 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\attributes\add-edit-attribute\add-edit-attribute.component.ts | name, description, label, max_capacity | 5 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\attributes\attributes.component.ts | — | 4 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\events.component.ts | — | 3 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\manage-sponsorship-packages\add-edit-sponsorship-package\add-edit-sponsorship-package.component.ts | name, label, description, price, quantity_available, display_order, available, included_admissions, collect_organization_name, collect_contact_person_name, collect_email_address, collect_phone_number, collect_upload_logo, collect_additional_notes | 5 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\manage-sponsorship-packages\sponsorship-packages\sponsorship-packages.component.ts | — | 4 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\orders\order-update\order-update.component.ts | email, notes | 3 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\orders\orders.component.ts | — | 2 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\price-categories\add-edit-price-category\add-edit-price-category.component.ts | name, description, price | 5 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\price-categories\price-categories.component.ts | — | 3 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\ticket-status\ticket-status.component.ts | — | 2 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\ticket-types\add-edit-ticket-type\add-edit-ticket-type.component.ts | ticket_attribute_id, max_capacity, min_allowed, max_allowed, available, required_additional_info, has_price_categories, priceCategories, price | 6 | Trace target counterpart, source service and navigation before editing |
| pages\components\events\ticket-types\ticket-types.component.ts | — | 3 | Trace target counterpart, source service and navigation before editing |

External source callers: components\raffle\orders\orders.component.ts, shared\events-header\events-header.component.ts, shared\promo-codes\add-edit-promo-code\add-edit-promo-code.component.html, shared\promo-codes\promo-codes.component.html

Target pages: features\event\event-auxiliary-edit.page.html, features\event\event-auxiliary-edit.page.ts, features\event\event-date-sort.ts, features\event\event-datetime.ts, features\event\event-edit.page.html, features\event\event-edit.page.ts, features\event\event-management.page.html, features\event\event-management.page.ts, features\event\event-order-navigation.component.html, features\event\event-order-navigation.component.ts, features\event\event-promo-code-edit.page.html, features\event\event-promo-code-edit.page.ts, features\event\event-ticket-type-edit.page.html, features\event\event-ticket-type-edit.page.ts, features\event\event-time-zone.ts, features\event\event-workspace-banner.component.html, features\event\event-workspace-banner.component.ts, features\event\event.routes.ts, features\event\event.service.ts, features\event\order-additional-info.ts, features\event\sponsorship-packages.page.html, features\event\sponsorship-packages.page.ts

## raffle

| Source page | Form fields | Visible action bindings | Initial action |
|---|---|---|---|
| components\raffle\add-edit-raffle\add-edit-raffle.component.ts | name, campaign_id, event_datetime, drawing_datetime, description, price, open, video_url, do_physically, requires_location, location_name, street_1, street_2, state, city, postal_code | 12 | Trace target counterpart, source service and navigation before editing |
| components\raffle\orders\orders.component.ts | — | 0 | Trace target counterpart, source service and navigation before editing |
| components\raffle\prizes\add-edit-prize\add-edit-prize.component.ts | name, description, sponsored_by, disclaimer, prize_value, quantity, video_url | 12 | Trace target counterpart, source service and navigation before editing |
| components\raffle\prizes\prizes.component.ts | — | 1 | Trace target counterpart, source service and navigation before editing |
| components\raffle\raffle-drawing\raffle-drawing.component.ts | raffle_prize_id | 6 | Trace target counterpart, source service and navigation before editing |
| components\raffle\raffle.component.ts | — | 1 | Trace target counterpart, source service and navigation before editing |
| components\raffle\winners\winner-detail\winner-detail.component.ts | email, first_name, last_name, phone, status | 2 | Trace target counterpart, source service and navigation before editing |
| components\raffle\winners\winners.component.ts | — | 0 | Trace target counterpart, source service and navigation before editing |
| pages\components\raffle\add-edit-raffle\add-edit-raffle.component.ts | name, campaign_id, event_datetime, drawing_datetime, video_url, price, drawing_level, open, description, do_physically, requires_location, location_name, street_1, street_2, state, city, postal_code | 9 | Trace target counterpart, source service and navigation before editing |
| pages\components\raffle\prizes\add-edit-prize\add-edit-prize.component.ts | name, description, sponsored_by, disclaimer, prize_value, quantity, video_url | 10 | Trace target counterpart, source service and navigation before editing |
| pages\components\raffle\prizes\prizes.component.ts | — | 3 | Trace target counterpart, source service and navigation before editing |
| pages\components\raffle\raffle-drawing\raffle-drawing.component.ts | raffle_prize_id | 5 | Trace target counterpart, source service and navigation before editing |
| pages\components\raffle\raffle.component.ts | — | 3 | Trace target counterpart, source service and navigation before editing |
| pages\components\raffle\winners\winner-detail\winner-detail.component.ts | email, first_name, last_name, phone, status | 3 | Trace target counterpart, source service and navigation before editing |
| pages\components\raffle\winners\winners.component.ts | — | 1 | Trace target counterpart, source service and navigation before editing |

External source callers: pages\components\events\orders\orders.component.ts, shared\promo-codes\add-edit-promo-code\add-edit-promo-code.component.html, shared\promo-codes\promo-codes.component.html, shared\raffles-header\raffles-header.component.ts

Target pages: features\raffle\raffle-edit.page.html, features\raffle\raffle-edit.page.ts, features\raffle\raffle-management.page.html, features\raffle\raffle-management.page.ts, features\raffle\raffle-prize-edit.page.html, features\raffle\raffle-prize-edit.page.ts, features\raffle\raffle-promo-code-edit.page.html, features\raffle\raffle-promo-code-edit.page.ts, features\raffle\raffle-winner-detail.page.html, features\raffle\raffle-winner-detail.page.ts, features\raffle\raffle.routes.ts, features\raffle\raffle.service.ts

## auction

| Source page | Form fields | Visible action bindings | Initial action |
|---|---|---|---|
| pages\components\auction\newui-auction-add-edit\newui-auction-add-edit.component.ts | name, campaign_id, event_datetime, drawing_datetime, video_url, silent, requires_location, description, location_name, street_1, street_2, state, city, postal_code | 17 | Trace target counterpart, source service and navigation before editing |
| pages\components\auction\newui-auctionitem\newui-auctionitem.component.ts | — | 4 | Trace target counterpart, source service and navigation before editing |
| pages\components\auction\newui-auctionitem-add-edit\newui-auctionitem-add-edit.component.ts | name, silent, start_datetime, end_datetime, description, video_url, terms, category, condition, sellby, start_price, increment_price, estimate_price, reserve_price | 8 | Trace target counterpart, source service and navigation before editing |
| pages\components\auction\newui-auctionmanagement\newui-auctionmanagement.component.ts | — | 4 | Trace target counterpart, source service and navigation before editing |
| pages\components\auction\newui-auctionwinner\newui-auctionwinner.component.ts | — | 1 | Trace target counterpart, source service and navigation before editing |

External source callers: 

Target pages: features\auction\auction-edit.page.html, features\auction\auction-edit.page.ts, features\auction\auction-item-edit.page.html, features\auction\auction-item-edit.page.ts, features\auction\auction-management.page.html, features\auction\auction-management.page.ts, features\auction\auction.routes.ts, features\auction\auction.service.ts

## class

| Source page | Form fields | Visible action bindings | Initial action |
|---|---|---|---|
| pages\components\class\add-edit-class\add-edit-class.component.ts | name, campaign_id, start_date, class_start_time, class_end_time, recurrence, interval, repeat_option, class_end_date, video_url, instructor, max_capacity, open, required_additional_info, required_transportation_info, price, description, location_name, street_1, street_2, state, city, postal_code | 21 | Trace target counterpart, source service and navigation before editing |
| pages\components\class\class-admission\class-admission.component.ts | — | 2 | Trace target counterpart, source service and navigation before editing |
| pages\components\class\class-enrollment\class-enrollment.component.ts | — | 2 | Trace target counterpart, source service and navigation before editing |
| pages\components\class\class-notificationmanagement\class-notificationmanagement.component.ts | — | 0 | Trace target counterpart, source service and navigation before editing |
| pages\components\class\class-scheduledpickups\class-scheduledpickups.component.ts | class, date | 2 | Trace target counterpart, source service and navigation before editing |
| pages\components\class\class-scheduledpickups\pickup-details\pickup-details.component.ts | location, time, status_state | 2 | Trace target counterpart, source service and navigation before editing |
| pages\components\class\class-serviceproviders\class-serviceproviders.component.ts | company, email, phone, street_1, street_2, state, city, postal_code | 1 | Trace target counterpart, source service and navigation before editing |
| pages\components\class\class-transportationservice\class-transportationservice.component.ts | — | 1 | Trace target counterpart, source service and navigation before editing |
| pages\components\class\classlist\classlist.component.ts | — | 1 | Trace target counterpart, source service and navigation before editing |
| pages\components\class\order\class-order-update\class-order-update.component.ts | notes, email | 2 | Trace target counterpart, source service and navigation before editing |
| pages\components\class\order\order.component.ts | — | 0 | Trace target counterpart, source service and navigation before editing |

External source callers: components\raffle\orders\orders.component.ts, pages\components\events\orders\order-update\order-update.component.ts, pages\components\events\orders\orders.component.ts

Target pages: features\class\class-edit.page.html, features\class\class-edit.page.ts, features\class\class-management.page.html, features\class\class-management.page.ts, features\class\class-order-edit.page.html, features\class\class-order-edit.page.ts, features\class\class-pickup-detail.page.html, features\class\class-pickup-detail.page.ts, features\class\class-promo-code-edit.page.html, features\class\class-promo-code-edit.page.ts, features\class\class-service-provider-edit.page.html, features\class\class-service-provider-edit.page.ts, features\class\class.routes.ts, features\class\class.service.ts


## Traced discrepancies and implementation decisions

| Capability | Web source | Existing target | Action |
|---|---|---|---|
| Raffle save | base64_image raw bytes; owner_account_id only for staff; event_id on edit | image data URL; owner is actor even for staff; missing event_id | Correct payload and image serialization |
| Raffle prize save | nested raffle_prize; raw base64; quantity >=1; top-level staff owner | flat body, data URL, quantity permits 0 | Correct source contract and validation |
| Auction/item staff save | owner_account_id at request / auction_item level respectively | owner absent | Restore precise source placement |
| Class save | class.schedule, end_date, require_additional_info, require_transportation_service | recurring, class_end_date, required_* | Correct request keys and restore full schedule on edit |
| Class monthly recurrence | by_month_day/by_day/by_position and interval; four repeat options | repeat-option sentinel serialized as day; schedule not loaded | Restore source encoding and inverse mapping |
| Guide Me | module instruction/video dialogs | decorative aria-hidden labels | Reuse existing shared functional help dialog with source topics |
| API business failures | errors prevent success navigation | explicit business failures can pass through HTTP200 | Apply existing shared assertApiSuccess at module service boundaries |
| Duplicate submissions | busy interaction state | several save handlers lack method guard | Add guards in traced save handlers |
| Dropdowns | selection lists with popups | some touched controls lack usable popup settings | Add popup height/filtering/z-index without replacing controls |
| Canonical Class | class module; enrollment, admission and transport included; notification route commented out | class routes plus individual admission component | Preserve canonical Class; do not invent separate Workshop module or enable commented routes |
| Raffle/Auction relationships | event_id used as raffle/auction identifier; module-specific services and child item/prize flows | equivalent domain paths exist | Preserve IDs and module navigation; no Campaign substitution |

Initial inventory remains a discovery artifact. Full action, date/time, role and browser parity must be verified independently.
