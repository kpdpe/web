vi.mock('@syncfusion/ej2-angular-inputs', () => ({ TextBoxModule: class {}, TextBoxComponent: class {} }));
vi.mock('@syncfusion/ej2-angular-dropdowns', () => ({ DropDownListModule: class {}, DropDownListComponent: class {} }));
import { createTemplateAction } from './crm-template-action';
import { CrmTemplateActionFieldsComponent } from './crm-template-action-fields.component';

describe('CRM action URL', () => {
  it('allows Custom, retains the saved URL and locks predefined destinations', () => {
    const fields = new CrmTemplateActionFieldsComponent();
    fields.options = [
      { action_id: 'a', name: 'Custom', action_url: ' ' },
      { action_id: 'b', name: 'Donation', action_url: 'https://example.org/give' },
    ];
    fields.action = createTemplateAction({ trackable: true });
    expect(fields.urlReadOnly).toBe(true);
    fields.select('a');
    expect(fields.urlReadOnly).toBe(false);
    expect(fields.action.controls.action_url.invalid).toBe(true);
    fields.action.controls.action_url.setValue('https://example.org/garden');
    fields.action = createTemplateAction(fields.action.getRawValue());
    expect(fields.urlReadOnly).toBe(false);
    expect(fields.action.controls.action_url.value).toBe('https://example.org/garden');
    fields.disabled = true;
    expect(fields.urlReadOnly).toBe(true);
    fields.disabled = false;
    fields.select('b');
    expect(fields.urlReadOnly).toBe(true);
    expect(fields.action.controls.action_url.value).toBe('https://example.org/give');
    fields.action = createTemplateAction();
    expect(fields.urlReadOnly).toBe(false);
  });
});
