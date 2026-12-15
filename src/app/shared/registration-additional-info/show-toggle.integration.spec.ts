import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { createIntakeForm, intakePayload } from '../intake-editor/intake-form';
import { RegistrationAdditionalInfoComponent, RegistrationField } from './registration-additional-info.component';

describe('rendered question toggle persistence', () => {
  for (const key of ['enabled', 'required'] as const) {
    for (const initial of [true, false]) {
      it(`saves ${key} in both directions starting from ${initial}`, async () => {
        TestBed.configureTestingModule({
          providers: [
            provideHttpClient(),
            provideHttpClientTesting(),
            {
              provide: AuthSessionService,
              useValue: { session: () => ({ accountType: 'organization', accountId: 'org-1', organizationId: 'org-1' }) },
            },
          ],
        });
        const form = createIntakeForm(new FormBuilder(), 'campaign');
        form.controls.additionalInformationEnabled.setValue(true);
        const fields: RegistrationField[] = [{
          datafield_id: 'question-1', label: 'Comments', type: 'Text',
          required: false, enabled: true, display_order: 1, [key]: initial,
        }];
        form.controls.additionalInformationFields.setValue(fields);
        const fixture = TestBed.createComponent(RegistrationAdditionalInfoComponent);
        fixture.componentRef.setInput('source', 'campaign');
        fixture.componentRef.setInput('moduleId', 'campaign-1');
        fixture.componentRef.setInput('enabled', true);
        fixture.componentRef.setInput('draftFields', fields);
        const published = vi.fn((changes: RegistrationField[]) => {
          form.controls.additionalInformationFields.setValue(changes);
          fixture.componentRef.setInput('draftFields', changes);
        });
        fixture.componentInstance.draftFieldsChange.subscribe(published);
        fixture.detectChanges();
        await fixture.whenStable();

        for (const selected of [!initial, initial]) {
          published.mockClear();
          const selector = key === 'enabled'
            ? '.campaign-question-toggle input'
            : '.campaign-question-row ejs-checkbox input';
          const control: HTMLInputElement = fixture.nativeElement.querySelector(selector);
          expect(control).toBeTruthy();
          // Real input clicks deliver both the Syncfusion output and a native
          // bubbling change event. The latter must not overwrite the selection.
          control.click();
          fixture.detectChanges();
          await fixture.whenStable();
          expect(published).toHaveBeenCalledTimes(1);
          expect(fixture.componentInstance.fields()[0][key]).toBe(selected);
          const payload = intakePayload(form, null, 'campaign');
          const saved = JSON.parse(JSON.stringify(payload)) as {
            additional_information: { fields: RegistrationField[] };
          };
          expect(saved.additional_information.fields[0][key]).toBe(selected);

          fixture.componentRef.setInput('readOnly', true);
          fixture.detectChanges();
          await fixture.whenStable();
          fixture.componentRef.setInput('draftFields', saved.additional_information.fields);
          fixture.componentRef.setInput('readOnly', false);
          fixture.detectChanges();
          await fixture.whenStable();
          expect(fixture.componentInstance.fields()[0][key]).toBe(selected);
          expect(control.checked).toBe(selected);
        }
        fixture.destroy();
      });
    }
  }
});
