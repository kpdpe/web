import { GuideDialogComponent } from '../../shared/ui/guide-dialog.component';
import { Component, input, signal } from '@angular/core';
import { ButtonModule } from '@syncfusion/ej2-angular-buttons';
@Component({
  selector: 'app-store-guide',
  imports: [ButtonModule, GuideDialogComponent],
  templateUrl: './store-guide.component.html',
  styleUrl: './store-guide.component.css',
})
export class StoreGuideComponent {
  readonly context = input('Add Store');
  readonly visible = signal(false);
  readonly selected = signal('Add Store');
  readonly topics = [
    {
      title: 'Add Store',
      steps: [
        'Enter the store name and complete all required fields.',
        'Select the associated campaign from the dropdown menu.',
        'Provide a concise description of the store.',
        'Upload the store logo by dragging and dropping an image or selecting one from your device.',
        'Click Save Store to save the information. A confirmation message, “Store Created Successfully,” will be displayed.',
      ],
      video:
        'https://resources.gogiveanywhere.com/videos/guide-me/Add%20Store.mp4',
    },
    {
      title: 'Edit Store',
      steps: [
        'Navigate to the Action tab and click Edit next to the store you wish to modify.',
        'Update the store details as needed.',
        "Use the toggle button to set the store's visibility on the webpage.",
        'Click Save Store to apply the changes. A message confirming “Store Updated Successfully” will appear.',
      ],
      video:
        'https://resources.gogiveanywhere.com/videos/guide-me/Edit%20Store.mp4',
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
      video:
        'https://resources.gogiveanywhere.com/videos/guide-me/Add%20store%20Items.mp4',
    },
    {
      title: 'Import Store Items',
      steps: [
        'Select Store Item from the Dropdown Choose the store item you want to import from the dropdown list.',
        'Click "Import" After selecting the item, click the "Import" button to add it to your store.',
      ],
      video:
        'https://resources.gogiveanywhere.com/videos/guide-me/Import%20Store%20items.mp4',
    },
    {
      title: 'Inventory',
      steps: [
        "Type the Item Name In the search box, enter the name (or part of the name) of the item you're looking for.",
        'Click "Search" Click the "Search" button to view matching inventory items',
      ],
      video:
        'https://resources.gogiveanywhere.com/videos/guide-me/Inventory.mp4',
    },
    {
      title: 'Downloads',
      steps: [
        'Click on "Downloads" Go to the Downloads section from the menu.',
        'Click on "Download QR Code" click the "Download QR Code" button.',
        'Save the QR Code The QR code will be downloaded—save it to your device for printing or sharing.',
      ],
      video:
        'https://resources.gogiveanywhere.com/videos/guide-me/Downloads.mp4',
    },
    {
      title: 'Item Attributes',
      steps: [
        'Click Add Store Attributes to create new attributes.',
        'Enter the attribute name and a brief description.',
        'Click Save Attributes to store the changes.',
      ],
      video:
        'https://resources.gogiveanywhere.com/videos/guide-me/Item%20Attributes.mp4',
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
      video:
        'https://resources.gogiveanywhere.com/videos/guide-me/Promo%20codes.mp4',
    },
    {
      title: 'Orders',
      steps: [
        'Under the Action tab, click Edit for the specific order you wish to modify.',
        'The order details, including the Order ID, will be displayed.',
        'Update the order information as needed and click Update.',
        'A message indicating “Order Updated Successfully” will confirm that your changes have been saved.',
      ],
      video:
        'https://resources.gogiveanywhere.com/videos/guide-me/Orders..mp4',
    },
    {
      title: 'Attribute Fields',
      steps: [
        'Enter the label name for the field.',
        'Provide a description for the field.',
        'Use the toggle button to make the field available if necessary.',
        'Click Save Field to finalize the addition.',
      ],
      video:
        'https://resources.gogiveanywhere.com/videos/guide-me/Item%20Attributes.mp4',
    },
  ];
  readonly titles = this.topics.map((topic) => topic.title);
  open(): void {
    this.selected.set(this.context());
    this.visible.set(true);
  }
  topic() {
    return this.topics.find((topic) => topic.title === this.selected()) ?? this.topics[0];
  }
}
