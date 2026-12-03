import { Directive, ElementRef, inject } from '@angular/core';
import * as i0 from "@angular/core";
export class ResourceSummaryDirective {
    host = inject((ElementRef));
    observer;
    ngAfterViewInit() {
        if (typeof ResizeObserver === 'undefined')
            return;
        this.observer = new ResizeObserver(([entry]) => {
            const element = this.host.nativeElement;
            const lineHeight = Number.parseFloat(getComputedStyle(element).lineHeight);
            if (!Number.isFinite(lineHeight) || lineHeight <= 0)
                return;
            const lines = Math.max(1, Math.floor(entry.contentRect.height / lineHeight));
            element.style.setProperty('--summary-lines', String(lines));
        });
        this.observer.observe(this.host.nativeElement);
    }
    ngOnDestroy() {
        this.observer?.disconnect();
    }
    static ɵfac = function ResourceSummaryDirective_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ResourceSummaryDirective)(); };
    static ɵdir = /*@__PURE__*/ i0.ɵɵdefineDirective({ type: ResourceSummaryDirective, selectors: [["", "appResourceSummary", ""]] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ResourceSummaryDirective, [{
        type: Directive,
        args: [{ selector: '[appResourceSummary]', standalone: true }]
    }], null, null); })();
