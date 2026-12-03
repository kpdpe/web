import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { ImageFieldComponent } from './image-field.component';
import { FilePickerComponent } from '../ui/file-picker.component';
import { LocationFieldsComponent } from '../location-fields/location-fields.component';
import { channelDetailsRequest, channelLocationRequest } from '../forms/channel-editor';

describe('shared image rendering and interactions', () => {
  it('preserves module labels, preview text, responsive wrapper classes and deletion behavior', async () => {
    const fixture = TestBed.createComponent(ImageFieldComponent);
    fixture.componentRef.setInput('label', 'Item Image');
    fixture.componentRef.setInput('imageAlt', 'Store item image');
    fixture.componentRef.setInput('wrapperClass', 'form-group mb-2 col-lg-6 col-sm-6 col-12');
    fixture.componentRef.setInput('previewUrl', '/saved-image.png');
    fixture.detectChanges();
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.classList.contains('col-lg-6')).toBe(true);
    expect(host.classList.contains('col-sm-6')).toBe(true);
    expect(host.querySelector('label')?.textContent).toBe('Item Image');
    expect(host.querySelector('img')?.alt).toBe('Store item image');
    const picker = fixture.debugElement.query(By.directive(FilePickerComponent))
      .componentInstance as FilePickerComponent;
    const open = vi.spyOn(picker, 'click').mockImplementation(() => {});
    const removed = vi.fn();
    fixture.componentInstance.removed.subscribe(removed);
    (host.querySelector('[aria-label="Delete image"]') as HTMLButtonElement).click();
    expect(removed).toHaveBeenCalledOnce();
    expect(open).not.toHaveBeenCalled();
  });

  it('renders the Auction upload button as a sibling of the delete button', async () => {
    const fixture = TestBed.createComponent(ImageFieldComponent);
    fixture.componentRef.setInput('buttonPicker', true);
    fixture.componentRef.setInput('previewUrl', '/saved-image.png');
    fixture.detectChanges();
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('button button')).toBeNull();
    expect(host.querySelectorAll('.platform-image-control > button').length).toBe(2);
    const picker = fixture.debugElement.query(By.directive(FilePickerComponent))
      .componentInstance as FilePickerComponent;
    const open = vi.spyOn(picker, 'click').mockImplementation(() => {});
    (host.querySelector('[aria-label="Upload image"]') as HTMLButtonElement).click();
    expect(open).toHaveBeenCalledOnce();
  });

  it('allows keyboard selection and emits dropped files only for configured Store controls', async () => {
    const fixture = TestBed.createComponent(ImageFieldComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const host = fixture.nativeElement as HTMLElement;
    const picker = fixture.debugElement.query(By.directive(FilePickerComponent))
      .componentInstance as FilePickerComponent;
    const open = vi.spyOn(picker, 'click').mockImplementation(() => {});
    const wrapper = host.querySelector('[role="button"]') as HTMLElement;
    wrapper.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(open).toHaveBeenCalledOnce();
    const selected = vi.fn();
    fixture.componentInstance.selected.subscribe(selected);
    const file = new File(['image'], 'image.png');
    const drop = {
      preventDefault: vi.fn(),
      dataTransfer: { files: [file] },
    } as unknown as DragEvent;
    fixture.componentInstance.drop(drop);
    expect(selected).not.toHaveBeenCalled();
    fixture.componentRef.setInput('allowDrop', true);
    fixture.componentInstance.drop(drop);
    expect(selected).toHaveBeenCalledWith(file);
    expect(drop.preventDefault).toHaveBeenCalledOnce();
  });
});

describe('shared location rendering', () => {
  it.each([false, true])(
    'preserves location controls and column order with cityFirst=%s',
    async (cityFirst) => {
      const form = new FormBuilder().nonNullable.group({
        location_name: ['Venue'],
        street_1: ['Address'],
        street_2: [''],
        state: ['CA'],
        city: ['Irvine'],
        postal_code: ['92620'],
        country_code: ['US'],
      });
      const fixture = TestBed.createComponent(LocationFieldsComponent);
      fixture.componentRef.setInput('form', form);
      fixture.componentRef.setInput('cityFirst', cityFirst);
      fixture.detectChanges();
      await fixture.whenStable();
      const host = fixture.nativeElement as HTMLElement;
      const labels = [...host.querySelectorAll('label')].map((label) => label.textContent?.trim());
      expect(labels).toEqual([
        'Location Name',
        'Street 1',
        'Street 2 (optional)',
        'City',
        'ZIP code',
        'State',
        'Country',
      ]);
      form.controls.city.setValue('Austin');
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();
      await vi.waitFor(() => {
        // Syncfusion schedules DOM dataBind outside Angular's stability tracking.
        expect(
          (host.querySelector('ejs-textbox[formControlName="city"] input') as HTMLInputElement)
            .value,
        ).toBe('Austin');
      });
    },
  );
});

it('preserves channel request trimming, empty-campaign and empty-street policies', () => {
  const details = {
    name: ' Name ',
    description: ' Description ',
    video_url: ' video ',
    campaign_id: '',
  };
  expect(channelDetailsRequest(details)).toEqual({ ...details, campaign_id: undefined });
  expect(channelDetailsRequest(details, { trimText: true, omitEmptyCampaign: false })).toEqual({
    name: 'Name',
    description: 'Description',
    video_url: 'video',
    campaign_id: '',
  });
  const address = {
    street_1: ' Street ',
    street_2: '',
    state: ' CA ',
    city: ' City ',
    postal_code: ' 12345 ',
  };
  expect(channelLocationRequest(address)).toEqual(address);
  expect(channelLocationRequest(address, { emptyStreet2AsNull: true }).street_2).toBeNull();
  expect(channelLocationRequest(address, { trimText: true, emptyStreet2AsNull: true })).toEqual({
    street_1: 'Street',
    street_2: null,
    state: 'CA',
    city: 'City',
    postal_code: '12345',
  });
});
