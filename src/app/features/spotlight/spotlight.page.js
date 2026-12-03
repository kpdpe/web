import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { testimonials } from '../../data/marketing-content.model';
import * as i0 from "@angular/core";
import * as i1 from "../../core/query-params/query-param-preservation.service";
const _forTrack0 = ($index, $item) => $item.name;
function SpotlightPage_For_9_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "article", 4);
    i0.ɵɵelement(1, "img", 5);
    i0.ɵɵelementStart(2, "p", 1);
    i0.ɵɵtext(3);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(4, "h2");
    i0.ɵɵtext(5);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(6, "blockquote");
    i0.ɵɵtext(7);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(8, "p")(9, "strong");
    i0.ɵɵtext(10);
    i0.ɵɵelementEnd();
    i0.ɵɵelement(11, "br");
    i0.ɵɵtext(12);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(13, "a", 6);
    i0.ɵɵtext(14, "Talk with GiveAnywhere");
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const story_r1 = ctx.$implicit;
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵproperty("src", story_r1.image, i0.ɵɵsanitizeUrl)("alt", story_r1.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(story_r1.highlight);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(story_r1.detail);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("\u201C", story_r1.quote, "\u201D");
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(story_r1.name);
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate1("", story_r1.role, " ");
    i0.ɵɵadvance();
    i0.ɵɵproperty("queryParams", ctx_r1.query.queryParams());
} }
export class SpotlightPage {
    query;
    stories = testimonials;
    constructor(query) {
        this.query = query;
    }
    static ɵfac = function SpotlightPage_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || SpotlightPage)(i0.ɵɵdirectiveInject(i1.QueryParamPreservationService)); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: SpotlightPage, selectors: [["app-spotlight-page"]], decls: 10, vars: 0, consts: [[1, "page-hero", "compact"], [1, "eyebrow"], [1, "lede"], [1, "section-block", "spotlight-grid", "verified-stories"], [1, "spotlight-card"], ["loading", "lazy", 3, "src", "alt"], ["routerLink", "/contact", 1, "inline-link", 3, "queryParams"]], template: function SpotlightPage_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "section", 0)(1, "p", 1);
            i0.ɵɵtext(2, "Nonprofit Spotlight");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "h1");
            i0.ɵɵtext(4, "Real organizations. Practical fundraising stories.");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "p", 2);
            i0.ɵɵtext(6, " See how nonprofits use GiveAnywhere for QR giving, team fundraising, and clearer donor tracking. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "section", 3);
            i0.ɵɵrepeaterCreate(8, SpotlightPage_For_9_Template, 15, 8, "article", 4, _forTrack0);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(8);
            i0.ɵɵrepeater(ctx.stories);
        } }, dependencies: [RouterLink], styles: [".verified-stories[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.verified-stories[_ngcontent-%COMP%]   blockquote[_ngcontent-%COMP%] {\n  color: var(--%NS%color-muted);\n  line-height: 1.6;\n  margin: 1rem 0;\n}\n.verified-stories[_ngcontent-%COMP%]   .spotlight-card[_ngcontent-%COMP%] {\n  background: #fffdf8;\n  border-top: 4px solid var(--%NS%color-green);\n}\n@media (max-width: 900px) {\n  .verified-stories[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SpotlightPage, [{
        type: Component,
        args: [{ selector: 'app-spotlight-page', imports: [RouterLink], template: "<section class=\"page-hero compact\">\n  <p class=\"eyebrow\">Nonprofit Spotlight</p>\n  <h1>Real organizations. Practical fundraising stories.</h1>\n  <p class=\"lede\">\n    See how nonprofits use GiveAnywhere for QR giving, team fundraising, and clearer donor tracking.\n  </p>\n</section>\n\n<section class=\"section-block spotlight-grid verified-stories\">\n  @for (story of stories; track story.name) {\n    <article class=\"spotlight-card\">\n      <img [src]=\"story.image\" [alt]=\"story.name\" loading=\"lazy\" />\n      <p class=\"eyebrow\">{{ story.highlight }}</p>\n      <h2>{{ story.detail }}</h2>\n      <blockquote>\u201C{{ story.quote }}\u201D</blockquote>\n      <p>\n        <strong>{{ story.name }}</strong\n        ><br />{{ story.role }}\n      </p>\n      <a routerLink=\"/contact\" [queryParams]=\"query.queryParams()\" class=\"inline-link\"\n        >Talk with GiveAnywhere</a\n      >\n    </article>\n  }\n</section>\n", styles: [".verified-stories {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n.verified-stories blockquote {\n  color: var(--color-muted);\n  line-height: 1.6;\n  margin: 1rem 0;\n}\n.verified-stories .spotlight-card {\n  background: #fffdf8;\n  border-top: 4px solid var(--color-green);\n}\n@media (max-width: 900px) {\n  .verified-stories {\n    grid-template-columns: 1fr;\n  }\n}\n"] }]
    }], () => [{ type: i1.QueryParamPreservationService }], null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(SpotlightPage, { className: "SpotlightPage", filePath: "src/app/features/spotlight/spotlight.page.ts", lineNumber: 12 }); })();
