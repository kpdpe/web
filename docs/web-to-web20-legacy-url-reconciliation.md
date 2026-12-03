# Legacy URL reconciliation — September 26, 2026

Source: Web `origin/develop`, `11654ff19bbcde3f87a2e5565f4b336d122040fb`. Source checkout is clean; its only src/app differences from that reference concern setup-intake customization, not these routers. No source changes were made.

Privacy and authentication are deferred by explicit user instruction, not completed.

| Source URL | Source evidence | Target disposition |
| --- | --- | --- |
| `/auction/auctionitem` | NewuiAuctionitemComponent needs auctionid and loadAuctionItems from its embedded host. Neither is supplied by this route. | Auction-owned route displays the existing account auction list with a persistent explanation; choose a real Auction Items link. |
| `/newindividualpledgedonation/individual/recuringsetup/newindividualpledgedonation/:campaignId/:schedulePaymentId` | NewuiPledgeDonationComponent reads campaign/scheduled-payment parameters but calls GetPledgeDonation with uninitialized contact_id and donor_pledge_id. Template history totals are hardcoded. | Individual-owned recovery page explains missing context and links to API-backed My Pledges. No fabricated totals or missing-ID requests. |
| `/newindividualpledgedonation/individual/recuringsetup/newindividualpledgedonation/:campaignId/:schedulePaymentId/edit` | NewuiIndividualAddnewdonationPledgeComponent consumes contact_id/donor_pledge_id, which this route does not declare. | Same explicit recovery. Scheduled-payment ID is never reinterpreted as donor pledge ID. |
| `/newindividualpledgedonation/newindividualaddnewpledgedonation` | Same component requires identifiers absent from the path. | Same recovery page; no payment or create operation on load. |
| `/newuiindividualpledgedonation/add` | NewuiIndividualPledgeDonateAddComponent reads undeclared campa, has no initialized donor_pledge_id, and only saves for account type pledge. | Same recovery page. Existing target creation/context-bearing pledge routes remain unchanged. |

These are safe recovery implementations for source defects, **not proof that the broken source transactions were recreated**. URLs, parameter spelling, query strings, fragments and existing guard behavior are preserved. Recovery links retain query/fragment context. No API or financial contract was invented.

Ten new router tests cover recognition and unauthenticated protection for all five paths, preserved context and no fabricated donor pledge parameter. Frozen baseline tests cover existing routes. Local browser inspection confirms auction guidance survives an empty response. A synthetic individual session rendered pledge recovery on390px and desktop; My Pledges navigation preserved query/fragment context. No production authentication or payment was used.

Mounted discovery:243 source leaves,299 target leaves,two unmatched privacy URLs. Two pre-existing parameter-name differences retain matching concrete URL shapes. Counts alone do not establish parity.

Recreating the exact legacy pledge transaction intent requires an authoritative mapping from the old identifiers to donor/contact/organization context. Recovery is the implemented safe alternative, not a claim that such a mapping exists.
