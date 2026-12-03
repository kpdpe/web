import { GuideDialogComponent } from '../../shared/ui/guide-dialog.component';
import { Component, input, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
import * as i0 from "@angular/core";
import * as i1 from "@syncfusion/ej2-angular-buttons";
function StoreGuideComponent_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-guide-dialog", 3);
    i0.ɵɵlistener("closed", function StoreGuideComponent_Conditional_3_Template_app_guide_dialog_closed_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.visible.set(false)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵproperty("topics", ctx_r1.topics)("initialTopic", ctx_r1.selected());
} }
export class StoreGuideComponent {
    context = input('Add Store', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "context" }] : /* istanbul ignore next */ []));
    visible = signal(false, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "visible" }] : /* istanbul ignore next */ []));
    selected = signal('Add Store', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    topics = [
        {
            title: 'Add Store',
            steps: [
                'Enter the store name and complete all required fields.',
                'Select the associated campaign from the dropdown menu.',
                'Provide a concise description of the store.',
                'Upload the store logo by dragging and dropping an image or selecting one from your device.',
                'Click Save Store to save the information. A confirmation message, “Store Created Successfully,” will be displayed.',
            ],
            video: 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Add+Store.mp4',
        },
        {
            title: 'Edit Store',
            steps: [
                'Navigate to the Action tab and click Edit next to the store you wish to modify.',
                'Update the store details as needed.',
                "Use the toggle button to set the store's visibility on the webpage.",
                'Click Save Store to apply the changes. A message confirming “Store Updated Successfully” will appear.',
            ],
            video: 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Edit+Store.mp4',
        },
        {
            title: 'Add Store Items',
            steps: [
                'Click "Add Store Item" Start by selecting the option to add a new item to your store.',
                'Enter the Item Name Type the name of the item you want to sell.',
                'Add a Description Provide a short description of the item—include any important details a buyer should know.',
                'Set the Price Enter the price of the item in dollars.',
                'Upload an Item Image Click to upload an image that represents the item. This helps buyers see what they’re purchasing.',
                'Add Item Attributes (Optional) If your item has options (like size or color),toggle the "Attributes" button to enable and add them.',
                'Click "Save Item" Once everything is filled out, click the "Save Item" button to add it to your store.',
            ],
            video: 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Add+store+Items.mp4',
        },
        {
            title: 'Import Store Items',
            steps: [
                'Select Store Item from the Dropdown Choose the store item you want to import from the dropdown list.',
                'Click "Import" After selecting the item, click the "Import" button to add it to your store.',
            ],
            video: 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Import+Store+items.mp4',
        },
        {
            title: 'Inventory',
            steps: [
                "Type the Item Name In the search box, enter the name (or part of the name) of the item you're looking for.",
                'Click "Search" Click the "Search" button to view matching inventory items',
            ],
            video: 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Inventory.mp4',
        },
        {
            title: 'Downloads',
            steps: [
                'Click on "Downloads" Go to the Downloads section from the menu.',
                'Click on "Download QR Code" click the "Download QR Code" button.',
                'Save the QR Code The QR code will be downloaded—save it to your device for printing or sharing.',
            ],
            video: 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Downloads.mp4',
        },
        {
            title: 'Item Attributes',
            steps: [
                'Click Add Store Attributes to create new attributes.',
                'Enter the attribute name and a brief description.',
                'Click Save Attributes to store the changes.',
            ],
            video: 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Item+Attributes.mp4',
        },
        {
            title: 'Promo Codes',
            steps: [
                'Click Add Store Promo Codes to initiate the process.',
                'Complete the required fields.',
                'Select relevant store items from the dropdown menu.',
                'Provide a description for the promo code.',
                'Set the start and end dates for the promo code validity.',
                'Toggle the button to activate the promo code.',
                'Select the type of promo code (e.g., percentage discount or fixed amount).',
                'Choose the applicable range from the dropdown menu.',
                'Click Save Promo Code to create the promo code.',
                'Use the Action tab to make edits to existing promo codes.',
            ],
            video: 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Promo+codes.mp4',
        },
        {
            title: 'Orders',
            steps: [
                'Under the Action tab, click Edit for the specific order you wish to modify.',
                'The order details, including the Order ID, will be displayed.',
                'Update the order information as needed and click Update.',
                'A message indicating “Order Updated Successfully” will confirm that your changes have been saved.',
            ],
            video: 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Orders..mp4',
        },
        {
            title: 'Attribute Fields',
            steps: [
                'Enter the label name for the field.',
                'Provide a description for the field.',
                'Use the toggle button to make the field available if necessary.',
                'Click Save Field to finalize the addition.',
            ],
            video: 'https://gany-content-145505076425.s3.us-east-1.amazonaws.com/00000000-0000-0000-0000-000000000000/video/Item+Attributes.mp4',
        },
    ];
    titles = this.topics.map((topic) => topic.title);
    open() {
        this.selected.set(this.context());
        this.visible.set(true);
    }
    topic() {
        return this.topics.find((topic) => topic.title === this.selected()) ?? this.topics[0];
    }
    static ɵfac = function StoreGuideComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || StoreGuideComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: StoreGuideComponent, selectors: [["app-store-guide"]], inputs: { context: [1, "context"] }, decls: 4, vars: 1, consts: [["ejs-button", "", "type", "button", 1, "web-guide-me", "platform-guide-trigger", 3, "click"], ["aria-hidden", "true", 1, "web-guide-camera"], ["heading", "Guide Me \u2014 Store", 3, "topics", "initialTopic"], ["heading", "Guide Me \u2014 Store", 3, "closed", "topics", "initialTopic"]], template: function StoreGuideComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "button", 0);
            i0.ɵɵlistener("click", function StoreGuideComponent_Template_button_click_0_listener() { return ctx.open(); });
            i0.ɵɵelement(1, "span", 1);
            i0.ɵɵtext(2, " Guide Me\n");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(3, StoreGuideComponent_Conditional_3_Template, 1, 2, "app-guide-dialog", 2);
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.visible() ? 3 : -1);
        } }, dependencies: [ButtonModule, i1.ButtonComponent, GuideDialogComponent], encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(StoreGuideComponent, [{
        type: Component,
        args: [{ selector: 'app-store-guide', imports: [ButtonModule, GuideDialogComponent], template: "<button ejs-button type=\"button\" class=\"web-guide-me platform-guide-trigger\" (click)=\"open()\">\n  <span class=\"web-guide-camera\" aria-hidden=\"true\"></span> Guide Me\n</button>\n\n@if (visible()) {\n  <app-guide-dialog\n    heading=\"Guide Me \u2014 Store\"\n    [topics]=\"topics\"\n    [initialTopic]=\"selected()\"\n    (closed)=\"visible.set(false)\"\n  />\n}\n", styles: ["/* Uses global Store dialog styles. */\n"] }]
    }], null, { context: [{ type: i0.Input, args: [{ isSignal: true, alias: "context", required: false }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(StoreGuideComponent, { className: "StoreGuideComponent", filePath: "src/app/features/store/store-guide.component.ts", lineNumber: 10 }); })();
