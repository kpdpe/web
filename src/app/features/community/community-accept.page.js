import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import { CommunityService } from './community.service';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
export class CommunityAcceptPage {
    route = inject(ActivatedRoute);
    community = inject(CommunityService);
    statusMessage = signal('Accepting community invitation...', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "statusMessage" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        const communityId = this.route.snapshot.queryParamMap.get('communityid') ??
            this.route.snapshot.queryParamMap.get('communityId') ??
            '';
        const ownerId = this.route.snapshot.queryParamMap.get('communityownerid') ??
            this.route.snapshot.queryParamMap.get('ownerid') ??
            '';
        const memberId = this.route.snapshot.queryParamMap.get('memberid') ??
            this.route.snapshot.queryParamMap.get('organizationid') ??
            '';
        if (!communityId || !ownerId || !memberId) {
            this.statusMessage.set('Community invitation information is missing.');
            return;
        }
        this.community
            .saveCommunityMember(ownerId, communityId, {
            account_id: ownerId,
            community_id: communityId,
            organization_id: memberId,
        })
            .subscribe({
            next: () => this.statusMessage.set('Community invitation accepted.'),
            error: () => this.statusMessage.set('Unable to accept this community invitation.'),
        });
    }
    static ɵfac = function CommunityAcceptPage_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || CommunityAcceptPage)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: CommunityAcceptPage, selectors: [["app-community-accept-page"]], decls: 16, vars: 1, consts: [[1, "inside-body-content", "campaign-admin", "web-campaign-page", "community-admin-page"], [1, "features-hero-section", "purple-block-background"], [1, "container-new", "topheader-feature-relative"], [1, "banner-title", "mb-4", "text-white"], [1, "light-text"], [1, "terms-sections-list", "web-campaign-list-section"], [1, "container-new"], [1, "crm-data-imp-box", "bg-light", "p-3", "border-solid"], [1, "tabel-data", "table-preview-box", "community-accept-box"], ["ejs-button", "", "routerLink", "/dashboard", 1, "btn", "custom-btn", "addstoreBtn", "py-2"]], template: function CommunityAcceptPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelement(0, "app-account-workspace-header");
            i0.ɵɵelementStart(1, "main", 0)(2, "section", 1)(3, "article", 2)(4, "h1", 3);
            i0.ɵɵtext(5, "Join ");
            i0.ɵɵelementStart(6, "span", 4);
            i0.ɵɵtext(7, "Community");
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(8, "section", 5)(9, "article", 6)(10, "div", 7)(11, "div", 8)(12, "p");
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "a", 9);
            i0.ɵɵtext(15, "Go To Dashboard");
            i0.ɵɵelementEnd()()()()()();
        } if (rf & 2) {
            i0.ɵɵadvance(13);
            i0.ɵɵtextInterpolate(ctx.statusMessage());
        } }, dependencies: [AccountWorkspaceHeaderComponent, ButtonModule, i1.ButtonComponent, RouterLink], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(CommunityAcceptPage, [{
        type: Component,
        args: [{ selector: 'app-community-accept-page', imports: [AccountWorkspaceHeaderComponent, ButtonModule, RouterLink], template: "<app-account-workspace-header />\n<main class=\"inside-body-content campaign-admin web-campaign-page community-admin-page\">\n  <section class=\"features-hero-section purple-block-background\">\n    <article class=\"container-new topheader-feature-relative\">\n      <h1 class=\"banner-title mb-4 text-white\">Join <span class=\"light-text\">Community</span></h1>\n    </article>\n  </section>\n  <section class=\"terms-sections-list web-campaign-list-section\">\n    <article class=\"container-new\">\n      <div class=\"crm-data-imp-box bg-light p-3 border-solid\">\n        <div class=\"tabel-data table-preview-box community-accept-box\">\n          <p>{{ statusMessage() }}</p>\n          <a ejs-button routerLink=\"/dashboard\" class=\"btn custom-btn addstoreBtn py-2\"\n            >Go To Dashboard</a\n          >\n        </div>\n      </div>\n    </article>\n  </section>\n</main>\n" }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(CommunityAcceptPage, { className: "CommunityAcceptPage", filePath: "src/app/features/community/community-accept.page.ts", lineNumber: 13 }); })();
