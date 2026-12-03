import { DEFAULT_STORE_IMAGE, DEFAULT_STORE_PRODUCT_IMAGE } from './journey-image';
import { DropDownListModule } from '@syncfusion/ej2-angular-dropdowns';
import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { DialogModule } from '@syncfusion/ej2-angular-popups';
import { GridModule, RowDDService, RowDragEventArgs } from '@syncfusion/ej2-angular-grids';
import { TextBoxModule, NumericTextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { ImageFieldComponent } from '../../shared/image-field/image-field.component';
import { readImageFile } from '../../shared/image-field/read-image-file';

type Prize = Record<string, any>;
@Component({
  selector: 'app-journey-inventory, app-raffle-prizes',
  imports: [DropDownListModule, CurrencyPipe, FormsModule, ButtonModule, SwitchModule, DialogModule, GridModule, TextBoxModule, NumericTextBoxModule, ImageFieldComponent],
  providers: [RowDDService],
  templateUrl: './raffle-prizes.component.html',
  styleUrl: './raffle-prizes.component.css',
})
export class RafflePrizesComponent {
  @Input() channel: 'raffle' | 'auction' | 'store' = 'raffle';
  get store(): boolean { return this.channel === 'store'; }
  get priceField(): string { return this.store ? 'price' : 'estimated_value'; }
  get quantityField(): string { return this.store ? 'number_on_hand' : 'quantity'; }
  get auction(): boolean { return this.channel === 'auction'; }
  get itemLabel(): string { return this.store ? 'Store Item' : this.auction ? 'Auction Item' : 'Prize'; }
  get heading(): string { return this.store ? 'Store Items' : this.auction ? 'Auction Items' : 'Raffle Prizes'; }
  readonly standardCategories = [
    'Travel & Experiences', 'Dining', 'Art', 'Jewelry', 'Electronics', 'Gift Baskets',
    'Services', 'Sports & Recreation', 'Entertainment', 'Home & Garden',
    'Health & Wellness', 'Fashion & Accessories', 'Collectibles', 'Books & Education',
    'Food & Wine', 'Pet Supplies & Experiences', 'Other',
  ];
  get categoryOptions(): string[] {
    const current = String(this.draft?.['category'] || '').trim();
    return current && !this.standardCategories.includes(current)
      ? [...this.standardCategories, current] : this.standardCategories;
  }
  get donorField(): string { return this.auction ? 'donor_name' : 'sponsored_by'; }
  @Input() storeAttributes: Prize[] = [];
  @Input() attributesLoading = false;
  @Input() attributeError = '';
  @Output() readonly retryAttributes = new EventEmitter<void>();
  readonly attributeFields = { text: 'name', value: 'name' };
  selectAttribute(name: string): void {
    if (this.busy || !this.draft || this.attributeEditors.length >= 2) return;
    const source = this.storeAttributes.find(attribute => attribute['name'] === name);
    if (!source || this.attributeEditors.some(attribute => attribute.name === name)) return;
    this.attributeEditors.push({ name, options: (source['fields'] || []).map((field: Prize) => field['label']).join(', '), source: JSON.parse(JSON.stringify(source)) });
    this.draft['has_attributes'] = true;
    this.prepareInventory();
  }
  get availableAttributes(): Prize[] { return this.storeAttributes.filter(source => !this.attributeEditors.some(attribute => attribute.name === source['name'])); }
  @Input() prizes: Prize[] = [];
  @Input() busy = false;
  @Input() drawingLevel = 'event';
  prizeLevelTicketing = false;
  @Output() readonly changed = new EventEmitter<{ prizes: Prize[]; drawingLevel: string }>();
  @Output() readonly editingChange = new EventEmitter<boolean>();
  draft: Prize | null = null;
  editIndex: number | null = null;
  deleteIndex: number | null = null;
  private readonly preparingImage = signal(false);
  get imageLoading(): boolean { return this.preparingImage(); }
  set imageLoading(value: boolean) { this.preparingImage.set(value); }
  error = '';
  get totalValue(): number { return this.prizes.reduce((sum, p) => sum + Number(p['estimated_value'] || 0) * Number(p['quantity'] || 1), 0); }
  image(prize: Prize): string {
    const uploadedImage = String(prize['image'] || '').trim();
    if (uploadedImage) return 'data:image/jpeg;base64,' + uploadedImage;
    const source = String(prize['image_url'] || '').trim() || this.storedImageUrl(String(prize['image_uri'] || ''));
    // Older Store items used the Store banner as their placeholder. Use the product asset instead.
    return this.store && (!source || source === DEFAULT_STORE_IMAGE) ? DEFAULT_STORE_PRODUCT_IMAGE : source;
  }
  private storedImageUrl(uri: string): string {
    const match = /^s3:\/\/([a-z0-9.-]+)\/(.+)$/i.exec(uri);
    return match ? `https://${match[1]}.s3.amazonaws.com/${match[2]}` : '';
  }
  open(index: number | null = null): void {
    if (this.busy) return;
    this.inventoryCache.clear(); this.showAllInventory = false; this.error = ''; this.editIndex = index; this.editingChange.emit(true);
    this.prizeLevelTicketing = this.drawingLevel === 'prize';
    this.draft = index === null && this.store ? { client_item_id: crypto.randomUUID(), name: '', description: '', price: 0, number_on_hand: 0, manage_inventory: false, require_shipping_address: true, storefront_item_attributes: [] } : index === null ? { name: '', description: '', estimated_value: 0, quantity: 1, sponsored_by: '', starting_bid: 0, reserve_price: 0, bid_increment: 1 } : JSON.parse(JSON.stringify(this.prizes[index]));
    this.attributeEditors = (this.draft?.['storefront_item_attributes'] || []).map((a: Prize) => ({ excluded: (a['fields'] || []).filter((f: Prize) => f['available'] === false).map((f: Prize) => f['label']), source: JSON.parse(JSON.stringify(a)), name: a['name'], options: (a['fields'] || []).map((f: Prize) => f['label']).join(', ') }));
    if (this.store && this.draft) this.draft['has_attributes'] = this.attributeEditors.length > 0;
  }
  cancel(): void { if (!this.busy) { this.draft = null; this.error = ''; this.editingChange.emit(false); } }
  save(): void {
    if (!this.draft || this.busy || this.imageLoading) return;
    const value = Number(this.draft[this.priceField]); const quantity = Number(this.draft[this.quantityField]);
    if (!String(this.draft['name'] || '').trim() || this.draft[this.priceField] == null || !Number.isFinite(value) || (this.store ? value <= 0 || Math.abs(value * 100 - Math.round(value * 100)) > .000001 : !Number.isInteger(value) || value < 0) || !Number.isInteger(quantity) || quantity < (this.store ? 0 : 1)) {
      this.error = this.store ? 'Enter an item name, a positive price with up to two decimal places, and nonnegative whole-number inventory.' : 'Enter a prize name, a whole-dollar value of zero or more, and a whole-number quantity of at least one.'; return;
    }
    if (this.prizes.some((p, i) => i !== this.editIndex && String(p['name']).trim().toLowerCase() === String(this.draft!['name']).trim().toLowerCase())) {
      this.error = 'Each item must have a different name.'; return;
    }
    if (this.auction && ['starting_bid', 'reserve_price', 'bid_increment'].some(key =>
      !Number.isInteger(Number(this.draft![key])) || Number(this.draft![key]) < (key === 'bid_increment' ? 1 : 0))) {
      this.error = 'Enter whole-dollar bids and a positive bid increment.'; return;
    }
    if (this.store && !this.applyAttributes()) return;
    if (this.store && (this.draft['inventory_field_items'] || []).some((row: Prize) => !Number.isInteger(row['number_on_hand']) || row['number_on_hand'] < 0)) { this.error = 'Use nonnegative whole numbers for option inventory.'; return; }
    const prize = { ...this.draft, name: String(this.draft['name']).trim(), [this.priceField]: value, [this.quantityField]: quantity };
    const next = [...this.prizes];
    if (this.editIndex === null) next.push(prize); else next[this.editIndex] = prize;
    if (next.reduce((sum, p) => sum + String(p['image'] || '').length, 0) > 4000000) { this.error = 'Save this draft before adding more images.'; return; }
    this.draft = null; this.editingChange.emit(false); this.emit(next, this.prizeLevelTicketing ? 'prize' : 'event');
  }
  attributeEditors: { name: string; options: string; source?: Prize; excluded?: string[]; editing?: boolean }[] = [];
  addAttribute(): void { if (!this.busy && this.attributeEditors.length < 2) { this.attributeEditors.push({ name: '', options: '', editing: true }); if (this.draft) this.draft['has_attributes'] = true; } }
  removeAttribute(index: number): void { if (!this.busy) { this.attributeEditors.splice(index, 1); if (this.draft && !this.attributeEditors.length) { this.draft['storefront_item_attributes'] = []; this.draft['inventory_field_items'] = []; } else this.prepareInventory(); } }
  optionLabels(attribute: { options: string }): string[] { return [...new Set(attribute.options.split(',').map(v => v.trim()).filter(Boolean))]; }
  toggleOption(index: number, label: string): void {
    if (this.busy) return;
    const attribute = this.attributeEditors[index];
    const excluded = attribute.excluded || [];
    if (!excluded.includes(label) && this.optionLabels(attribute).filter(value => !excluded.includes(value)).length <= 1) { this.error = 'Keep at least one available option per attribute.'; return; }
    attribute.excluded = excluded.includes(label) ? excluded.filter(value => value !== label) : [...excluded, label];
    this.prepareInventory();
  }
  private inventoryCache = new Map<string, Prize>();
  private inventoryKey(row: Prize): string { return JSON.stringify([...(row['key_values'] || [])].sort((a, b) => String(a.key).localeCompare(String(b.key)))); }
  showAllInventory = false;
  get inventoryRows(): Prize[] { const rows = this.draft?.['inventory_field_items'] || []; return this.showAllInventory ? rows : rows.slice(0, 4); }

  applyAttributes(): boolean {
    if (!this.draft) return false;
    if (this.draft['has_attributes'] && !this.attributeEditors.length) { this.error = 'Select an attribute or turn off Has Attributes.'; return false; }
    const attributes = (this.draft['has_attributes'] === false ? [] : this.attributeEditors).map(a => ({ ...a.source, name: a.name.trim(), fields: [...new Set(a.options.split(',').map(v => v.trim()).filter(Boolean))].map(label => ({ label, available: !(a.excluded || []).includes(label), number_on_hand: 0 })) }));
    if (attributes.some(a => !a.name || !a.fields.length) || new Set(attributes.map(a => a.name.toLowerCase())).size !== attributes.length) {
      this.error = 'Give each option group a different name and at least one comma-separated option.'; return false;
    }
    if (attributes.reduce((total, a) => total * a.fields.length, 1) > 100) { this.error = 'Use no more than 100 option combinations per item.'; return false; }
    this.draft['storefront_item_attributes'] = attributes;
    this.draft['has_attributes'] = attributes.length > 0;
    let combinations: { key: string; value: string }[][] = [[]];
    for (const attribute of attributes) combinations = combinations.flatMap(combination => attribute.fields.filter(field => field.available).map(field => [...combination, { key: attribute.name, value: field.label }]));
    for (const row of this.draft['inventory_field_items'] || []) this.inventoryCache.set(this.inventoryKey(row), { ...row });
    const previous = [...this.inventoryCache.values()];
    this.draft['inventory_field_items'] = attributes.length ? combinations.map(key_values => ({ key_values, threshold: 0, number_on_hand: previous.find((row: Prize) => (row['key_values'] || []).length === key_values.length && key_values.every(field => row['key_values'].some((saved: Prize) => saved['key'] === field.key && saved['value'] === field.value)))?.['number_on_hand'] || 0 })) : [];
    return true;
  }
  variantLabel(row: Prize): string { return (row['key_values'] || []).map((field: Prize) => field['value']).join(' / '); }
  prepareInventory(): void { if (!this.applyAttributes()) return; this.error = ''; }
  itemImageFailed(event: Event): void {
    const image = event.target as HTMLImageElement;
    if (this.store && image.src !== new URL(DEFAULT_STORE_PRODUCT_IMAGE, document.baseURI).href) image.src = DEFAULT_STORE_PRODUCT_IMAGE;
    else image.hidden = true;
  }
  private emit(prizes: Prize[], drawingLevel = this.drawingLevel): void { this.changed.emit({ prizes: prizes.map((p, i) => ({ ...p, display_order: i + 1 })), drawingLevel }); }
  indexOfPrize(prize: Prize): number { return this.prizes.findIndex(p => p === prize || (prize['prize_id'] && p['prize_id'] === prize['prize_id']) || p['name'] === prize['name']); }
  move(from: number, to: number): void {
    if (this.busy || !Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to < 0 || from >= this.prizes.length || to >= this.prizes.length || from === to) return;
    const next = [...this.prizes]; const [prize] = next.splice(from, 1); next.splice(to, 0, prize); this.emit(next);
  }
  drop(event: RowDragEventArgs): void { event.cancel = true; this.move(Number(event.fromIndex), Number(event.dropIndex)); }
  askDelete(index: number): void { if (!this.busy) { this.deleteIndex = index; this.editingChange.emit(true); } }
  cancelDelete(): void { if (!this.busy) { this.deleteIndex = null; this.editingChange.emit(false); } }
  confirmDelete(): void {
    if (this.busy || this.deleteIndex === null) return;
    const next = this.prizes.filter((_, i) => i !== this.deleteIndex); this.deleteIndex = null; this.editingChange.emit(false); this.emit(next);
  }
  removeImage(): void {
    if (this.busy || !this.draft) return;
    this.draft = { ...this.draft, image: '', image_url: this.store ? DEFAULT_STORE_IMAGE : '', image_uri: this.store ? 's3://gany-content-145505076425/00000000-0000-0000-0000-000000000000/image/shop/default_shop_image.png' : '' };
  }
  selectImage(file: File): void {
    if (!this.draft || this.busy || this.imageLoading) return;
    if (!['image/jpeg', 'image/png'].includes(file.type) || file.size > 5 * 1024 * 1024) { this.error = 'Choose a JPG or PNG image up to 5 MB.'; return; }
    const draft = this.draft;
    this.imageLoading = true;
    this.error = '';
    let finished = false;
    const finish = (message = '') => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      if (this.draft === draft) this.error = message;
      this.imageLoading = false;
    };
    const timeout = setTimeout(() => finish('Image preparation timed out. Please select the image again.'), 15000);
    try {
      readImageFile(file, selected => {
        if (finished || this.draft !== draft) { finish(); return; }
        const image = new Image();
        image.onerror = () => finish('Unable to read this image. Please select another JPG or PNG.');
        image.onload = () => {
          if (finished || this.draft !== draft) { finish(); return; }
          try {
            const canvas = document.createElement('canvas');
            const scale = Math.min(1, 1200 / Math.max(image.width, image.height));
            canvas.width = Math.max(1, Math.round(image.width * scale));
            canvas.height = Math.max(1, Math.round(image.height * scale));
            const context = canvas.getContext('2d');
            if (!context) { finish('Unable to prepare this image.'); return; }
            context.fillStyle = '#fff';
            context.fillRect(0, 0, canvas.width, canvas.height);
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            let quality = .85;
            let data = canvas.toDataURL('image/jpeg', quality);
            while (data.length > 400000 && quality > .25) {
              quality -= .1;
              data = canvas.toDataURL('image/jpeg', quality);
            }
            if (data.length > 400000) { finish('Choose a smaller image.'); return; }
            draft['image'] = data.split(',')[1];
            draft['image_url'] = '';
            draft['image_uri'] = '';
            finish();
          } catch {
            finish('Unable to prepare this image. Please select another JPG or PNG.');
          }
        };
        image.src = selected.dataUrl;
      }, { error: message => finish(message) });
    } catch {
      finish('Unable to read this image. Please select it again.');
    }
  }
}
