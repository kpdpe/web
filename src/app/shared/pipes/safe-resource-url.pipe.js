import { Pipe, inject } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { trustedResourceUrl } from '../security/trusted-resource-url';
import * as i0 from "@angular/core";
export class SafeResourceUrlPipe {
    sanitizer = inject(DomSanitizer);
    transform(value) {
        return trustedResourceUrl(value, this.sanitizer);
    }
    static ɵfac = function SafeResourceUrlPipe_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || SafeResourceUrlPipe)(); };
    static ɵpipe = /*@__PURE__*/ i0.ɵɵdefinePipe({ name: "safeResourceUrl", type: SafeResourceUrlPipe, pure: true });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(SafeResourceUrlPipe, [{
        type: Pipe,
        args: [{
                name: 'safeResourceUrl',
            }]
    }], null, null); })();
