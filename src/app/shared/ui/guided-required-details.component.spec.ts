import { TestBed } from '@angular/core/testing';
import { SimpleChange } from '@angular/core';
import { GuidedRequiredDetailsComponent } from './guided-required-details.component';
vi.mock('@syncfusion/ej2-angular-buttons', () => ({ SwitchModule: class {}, SwitchComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {}, NumericTextBoxModule: class {}, NumericTextBoxComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {}, MultiSelectModule: class {}, MultiSelectComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-calendars', () => ({ DatePickerModule: class {}, DatePickerComponent: class {}, DateTimePickerModule: class {}, DateTimePickerComponent: class {} }));

describe('Guided More details', () => {
  it('uses requested fields and defaults, validates, and retains input across busy changes', () => {
    TestBed.configureTestingModule({});
    const section = TestBed.runInInjectionContext(() => new GuidedRequiredDetailsComponent());
    section.data = { ui: { fields: [
      { name: 'event_type', type: 'select', required: true, options: [{ label: 'Gala', value: 'gala' }] },
      { name: 'attendance_goal', type: 'number', required: true, default_value: 100, validation: { min: 1 } },
      { name: 'notes', required: true },
    ] } };
    section.ngOnChanges({ data: new SimpleChange(null, section.data, true) });
    expect(section.fields.map(field => field.name)).toEqual(['event_type', 'attendance_goal', 'notes']);
    expect(section.values()).toBeNull();
    section.form.patchValue({ event_type: 'gala', notes: '   ' });
    expect(section.values()).toBeNull();
    section.form.patchValue({ notes: 'Outdoor dinner' });
    expect(section.values()).toEqual({ event_type: 'gala', attendance_goal: 100, notes: 'Outdoor dinner' });
    section.busy = true;
    section.ngOnChanges({ busy: new SimpleChange(false, true, false) });
    expect(section.values()).toBeNull();
    section.busy = false;
    expect(section.values()?.['notes']).toBe('Outdoor dinner');
    section.form.patchValue({ attendance_goal: 0 });
    expect(section.values()).toBeNull();
  });
  it('serializes calendar input without UTC date shifts and accepts an explicit false answer', () => {
    TestBed.configureTestingModule({});
    const section = TestBed.runInInjectionContext(() => new GuidedRequiredDetailsComponent());
    section.data = { ui: { fields: [
      { name: 'event_date', type: 'datetime', value: '2026-12-25T19:30:00', required: true },
      { name: 'outdoors', type: 'boolean', value: false, required: true },
    ] } };
    section.ngOnChanges({ data: new SimpleChange(null, section.data, true) });
    expect(section.values()).toEqual({ event_date: '2026-12-25T19:30:00', outdoors: false });
  });

  it.each(['0001-01-01T00:00:00', '1-1-0001', ''])('keeps optional end date %s blank and null', value => {
    TestBed.configureTestingModule({});
    const section = TestBed.runInInjectionContext(() => new GuidedRequiredDetailsComponent());
    section.data = { ui: { fields: [{name:'end_date',type:'date',value,required:false}] } };
    section.ngOnChanges({data:new SimpleChange(null,section.data,true)});
    expect(section.form.get('end_date')?.value).toBeNull();
    expect(section.values()).toEqual({end_date:null});
  });
});
