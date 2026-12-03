import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';

export interface PersonalizationTheme {
  readonly name?: string;
  readonly type?: string;
  readonly header_background_color?: string;
  readonly header_text_color?: string;
  readonly ribbon_background_color?: string;
  readonly ribbon_text_color?: string;
  readonly accent_background_color?: string;
  readonly active_button_background_color?: string;
  readonly inactive_button_text_color?: string;
  readonly active_button_text_color?: string;
  readonly social_media_button_background_color?: string;
  readonly footer_background_color?: string;
  readonly footer_text_color?: string;
}

export interface PersonalizationSettings {
  readonly selected_theme?: PersonalizationTheme | string;
  readonly custom_brand_themes?: Record<string, PersonalizationTheme>;
  readonly selected_page_layout?: string;
  readonly selected_footer_layout?: string;
  readonly footer_columns?: Record<string, FooterColumn>;
  readonly selected_content_layout?: string;
  readonly selected_contactt_layout?: string;
  readonly custom_notification_emails?: Record<string, NotificationEmail>;
}

export interface FooterColumn {
  readonly header?: string;
  readonly items?: readonly FooterColumnItem[];
}

export interface FooterColumnItem {
  readonly label?: string;
  readonly link?: string;
  readonly column?: number;
  readonly row?: number;
}

export interface NotificationEmail {
  readonly name?: string;
  readonly subject?: string;
  readonly email_content?: string;
  readonly customize?: boolean;
}

export interface OrganizationPersonalization {
  readonly brand_themes?: Record<string, PersonalizationTheme>;
  readonly notification_emails?: Record<string, NotificationEmail>;
  readonly personalization_settings?: PersonalizationSettings;
  readonly layouts?: {
    readonly page?: readonly string[];
    readonly footer?: readonly string[];
    readonly content?: readonly string[];
    readonly contact?: readonly string[];
  };
  readonly [key: string]: unknown;
}

export interface PersonalizationResponse {
  readonly organization_personalization?: OrganizationPersonalization;
}

@Injectable({ providedIn: 'root' })
export class PersonalizationService {
  constructor(private readonly api: ApiClientService) {}

  getPersonalizationData(organizationId: string): Observable<PersonalizationResponse> {
    return this.api.get<PersonalizationResponse>(`/organization/${organizationId}/personalize`);
  }

  updatePersonalization(organizationId: string, organizationPersonalization: OrganizationPersonalization): Observable<Record<string, unknown>> {
    return this.api.put<Record<string, unknown>, { organization_id: string; organization_personalization: OrganizationPersonalization }>(
      `/organization/${organizationId}/personalize`,
      {
        organization_id: organizationId,
        organization_personalization: organizationPersonalization,
      },
    );
  }
}
