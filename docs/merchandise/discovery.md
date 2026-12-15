# Fulfillment-first merchandise discovery

## Implementation and compatibility

The Store module retains its existing routes, fulfillment selector, on-hand inventory form, separate listing drafts, organization/staff authorization, private artwork, reusable organization print logo, variant validation, asynchronous preview polling, per-variant proceeds quotes, and idempotent publication journal. Existing items and orders are not migrated.

The new `StoreMerchandiseDiscoveryComponent` replaces the flat category picker. It remains mounted while customization is displayed, retaining query, accordion state, category, sorting, results and pagination. Fulfillment switching uses the existing hidden POD subtree and separate inventory draft. Selecting the same product again preserves its design. Selecting a different product revalidates artwork and options through the existing customization flow.

The initial request uses `GET /store/print-on-demand/catalog?view=categories&limit=12`. It receives the complete supported category tree without product summaries. The same authenticated endpoint handles searches and category browsing with `search`, `category_id`, `category_ids`, `offset`, `limit`, and `sort`. Existing callers without paging retain their complete-catalog response. No API Gateway routes or persistent product/order schemas change.

Category filtering is immediate and local. It supports names, descriptions, server-provided keywords, whitespace/hyphen normalization, plural variations, ancestor paths and arbitrary nesting. Searching automatically exposes matching branches without modifying the saved accordion state. Product searches wait 300 ms, require two characters outside a category, cancel old subscriptions and guard late responses. Results are fetched in pages of 12. Category matches remain visible during product failures.

Featured categories use the existing provider `Options.featured_categories` configuration, keyed by actual provider category ID. Overrides support name, description, image_url, featured, enabled, display_order and search_keywords. Six default recommendations are T-shirts, Hoodies, Hats, Mugs, Tote bags and Water bottles. Duplicate names across audience branches share a featured card and pass their real category IDs to the backend. The complete hierarchy remains available below the cards. Empty/unsupported categories are omitted.

## Observed supported hierarchy

The live catalog read on 2026-12-06 contained 267 supported products. Root groups were Accessories, Collections, Hats, Home & living, Kids' & youth clothing, Men's clothing and Women's clothing. Examples of deeper paths:

- Home & living / Home decor / Blankets
- Home & living / Drinkware & coasters / Mugs
- Accessories / Bags / Tote bags
- Men's clothing / All shirts / T-shirts
- Women's clothing / All hoodies & sweatshirts / Hoodies

These names are provider data, not a hardcoded Angular catalog. New supported categories become visible after cache refresh.

## Search, caching and security

Server search uses the existing normalized catalog, bounded provider pagination, credential/store-scoped warm Lambda cache, refresh semaphore and safe stale fallback. It does not call product-detail endpoints for each keystroke. Ranking prefers exact names, prefixes, name keywords, then descriptions and category/ancestor keywords. Product detail, variant costs and publishing availability continue to use authoritative provider requests. No credentials or raw queries are logged by the new implementation.

The existing cache defaults to ten minutes (`catalog_cache_seconds`, bounded 30–1800 seconds), with up to one hour stale browsing on transient failures. It is process-local, not a new distributed index. The existing authorization and configured provider selection happen before catalog filtering. Client costs are never trusted for publication.

## Deployment

Deploy the `StoreAPIPrintOnDemandPublishing/PrintOnDemandPublishing.csproj` project to `scanpay_print_on_demand_publishing` before deploying this frontend. Promote the intended environment alias only. The new frontend requires the category metadata and multi-category response contract. No Lambda infrastructure, database migration, payment policy or fulfillment-enabled flag change is required.

## Explicit limits

- Discovery is restricted to the integration's current US region and supported upload/print techniques. Embroidery and unsupported placements remain unavailable.
- Summary catalog data does not provide a verified starting cost for every product. Cards explicitly ask users to choose options for actual costs. Cost sorting is not offered; name and recommended sorting are supported. Actual variant costs and proceeds remain available in customization.
- No new material/color filter is inferred from incomplete summary metadata. Existing valid variant filtering remains available after selection.
- The existing analytics service has only a page-view stub; no unrelated analytics platform or raw-query logging was added.
- Discovery context is retained in memory during navigation. Browser reload continues to use existing saved editor drafts; discovery preferences are not persisted with artwork.
- This work does not enable automatic paid-order fulfillment or alter settlement/refund policies.
- Production end-to-end purchases are not used as tests.
