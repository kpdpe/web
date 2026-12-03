import { isSystemStoreAttribute } from './store.service';
import { channelSupportNavigation } from '../../core/auth/channel-support-navigation';
import { CAMPAIGN_EDITOR_CONTEXT } from '../../core/auth/campaign-editor-context';
import { CampaignSupportBannerComponent } from '../../core/auth/campaign-support-banner.component';
import { showControlError } from '../../shared/forms/control-state';
import { saveChannelRequest } from '../../shared/forms/channel-editor';
import { sessionMatches } from '../../core/auth/auth-session.service';
import { stringValue } from '../../shared/forms/value-conversion';
import { StoreNavigationComponent } from './store-navigation.component';
import { StoreGuideComponent } from './store-guide.component';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { AccountWorkspaceHeaderComponent } from '../../shared/layout/account-workspace-header.component';
import { GridModule } from '@syncfusion/ej2-angular-grids';
import { NgClass } from '@angular/common';
import { computed, Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonModule, SwitchModule } from '@syncfusion/ej2-angular-buttons';
import { NumericTextBoxModule, TextBoxModule } from '@syncfusion/ej2-angular-inputs';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { objectFromApi, StoreAttribute, StoreAttributeField, StoreService } from './store.service';
import { errorMessage } from '../../core/api/api-error';

interface MutableAttributeField {
  label: string;
  description: string;
  available: boolean;
  number_on_hand: number;
}

@Component({
  selector: 'app-store-attribute-edit-page',
  imports: [CampaignSupportBannerComponent,
    StoreNavigationComponent,
    StoreGuideComponent,
    AccountWorkspaceHeaderComponent,
    GridModule,
    ButtonModule,
    NgClass,
    NumericTextBoxModule,
    ReactiveFormsModule,
    RouterLink,
    SwitchModule,
    TextBoxModule,
  ],
  templateUrl: './store-attribute-edit.page.html',
  styleUrl: './store-attribute-edit.page.css',
})
export class StoreAttributeEditPage implements OnInit {
  readonly supportContext = inject(CAMPAIGN_EDITOR_CONTEXT, { optional: true });
  readonly supportRoute = channelSupportNavigation();
  readonly fieldGridRows = computed(() =>
    this.fields().map((field, editIndex) => ({ ...field, editIndex })),
  );
  private readonly fb = inject(FormBuilder);
  private readonly sessions = inject(AuthSessionService);
  private readonly storeService = inject(StoreService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly statusMessage = signal('');
  readonly statusType = signal<'info' | 'error' | 'success'>('info');
  readonly fields = signal<readonly MutableAttributeField[]>([]);
  readonly saving = signal(false);
  readonly loaded = signal(true);
  attributeId = '';

  readonly attributeForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    description: ['', [Validators.required, Validators.pattern(/\S/)]],
  });

  ngOnInit(): void {
    this.attributeId = stringValue(this.route.snapshot.paramMap.get('attributeid'));
    if (this.attributeId) {
      this.loaded.set(false);
      this.loadAttribute();
    } else {
      this.addField();
    }
  }

  showFieldError(field: 'name' | 'description'): boolean {
    return showControlError(this.attributeForm.controls[field]);
  }

  addField(): void {
    this.fields.set([
      ...this.fields(),
      { label: '', description: '', available: true, number_on_hand: 0 },
    ]);
  }

  removeField(index: number): void {
    this.fields.set(this.fields().filter((_, fieldIndex) => fieldIndex !== index));
  }

  updateField(
    index: number,
    field: 'label' | 'description',
    event: Event | { value?: unknown },
  ): void {
    const value = isSyncfusionValueEvent(event)
      ? stringValue(event.value)
      : event.target instanceof HTMLInputElement
        ? event.target.value
        : '';
    this.fields.set(
      this.fields().map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item,
      ),
    );
  }

  updateFieldSwitch(index: number, event: { checked?: boolean }): void {
    this.fields.set(
      this.fields().map((item, itemIndex) =>
        itemIndex === index ? { ...item, available: event.checked === true } : item,
      ),
    );
  }

  updateFieldNumber(index: number, event: { value?: number | string }): void {
    const value = Number(event.value ?? 0);
    this.fields.set(
      this.fields().map((item, itemIndex) =>
        itemIndex === index
          ? { ...item, number_on_hand: Number.isFinite(value) ? value : 0 }
          : item,
      ),
    );
  }

  saveAttribute(): void {
    const requestSession = this.sessions.session();
    if (this.saving() || !this.loaded()) return;
    if (this.attributeForm.invalid) {
      this.attributeForm.markAllAsTouched();
      return;
    }
    const organizationId = this.organizationId();
    if (!organizationId) {
      this.setStatus('error', 'No organization context is available.');
      return;
    }
    const fields = this.fields().filter(field => field.label.trim() || field.description.trim());
    if (fields.some((field) => !field.label.trim() || !field.description.trim())) {
      this.setStatus('error', 'Every attribute field requires a label and description.');
      return;
    }
    const value = this.attributeForm.getRawValue();
    const request = {
      storefront_item_attribute_id: this.attributeId || undefined,
      name: value.name,
      description: value.description,
      attribute_fields: fields.map((field) => ({
        label: field.label,
        name: field.label,
        description: field.description,
        available: field.available,
        number_on_hand: field.number_on_hand,
      })),
    };
    const request$ = this.attributeId
      ? this.storeService.updateOrganizationStoreAttribute(
          organizationId,
          this.attributeId,
          request,
        )
      : this.storeService.saveOrganizationStoreAttribute(organizationId, request);

    saveChannelRequest({
      saving: this.saving,
      request: () => request$,
      next: () => {
        this.setStatus(
          'success',
          this.attributeId ? 'Attribute updated successfully.' : 'Attribute saved successfully.',
        );
        void this.router.navigate(this.supportRoute(['/store/attributes']), { state: { attributeSaved: this.attributeId ? 'updated' : 'created' } });
      },
      error: (error: unknown) =>
        this.setStatus('error', errorMessage(error, 'Unable to save attribute.', true)),
      current: () =>
        requestSession !== null && sessionMatches(requestSession, this.sessions.session()),
    });
  }

  private loadAttribute(): void {
    const organizationId = this.organizationId();
    if (!organizationId) {
      return;
    }
    this.setStatus('info', 'Loading attribute...');
    this.storeService
      .getOrganizationStoreAttributeDetails(organizationId, this.attributeId)
      .subscribe({
        next: (response) => {
          const attribute = objectFromApi<StoreAttribute>(
            response,
            'attribute',
            'storeItemAttribute',
          );
          if (isSystemStoreAttribute(attribute)) {
            this.setStatus('error', 'System attributes cannot be edited.');
            return;
          }
          if (!attribute.name) {
            this.setStatus('error', 'Details were not returned. Please return to the list.');
            return;
          }
          this.loaded.set(true);
          this.attributeForm.patchValue({
            name: stringValue(attribute.name),
            description: stringValue(attribute.description),
          });
          const fields = (attribute.attribute_fields ?? attribute.fields ?? []).map(
            (field: StoreAttributeField) => ({
              label: stringValue(field.label ?? field.name),
              description: stringValue(field.description),
              available: field.available !== false,
              number_on_hand: Number(field.number_on_hand ?? 0),
            }),
          );
          this.fields.set(
            fields.length
              ? fields
              : [
                  {
                    label: '',
                    description: '',
                    available: true,
                    number_on_hand: 0,
                  },
                ],
          );
          this.setStatus('info', '');
        },
        error: (error: unknown) =>
          this.setStatus('error', errorMessage(error, 'Unable to load attribute.', true)),
      });
  }

  private organizationId(): string {
    const session = this.sessions.session();
    return stringValue((this.supportContext?.value.organization.organization_id ?? organizationIdFor(session)));
  }

  private setStatus(type: 'info' | 'error' | 'success', message: string): void {
    this.statusType.set(type);
    this.statusMessage.set(message);
  }
}

function isSyncfusionValueEvent(event: Event | { value?: unknown }): event is { value?: unknown } {
  return 'value' in event;
}
