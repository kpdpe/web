import { normalizeAiImageSources } from '../../shared/image-field/channel-image-source';
import { runSqlQuery } from '../../core/api/sql-query';
import { organizationIdFor } from '../../core/auth/auth-session.service';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { AuthSession } from '../../core/auth/auth-session.service';

export interface AiBlock {
  readonly type?: string;
  readonly data?: Record<string, unknown>;
  readonly text?: string;
}

export interface AiMessage {
  readonly role?: string;
  readonly content?: string;
  readonly blocks?: readonly AiBlock[];
  readonly session_id?: string;
  readonly state?: string;
  readonly percent?: number;
  readonly isloading?: boolean;
  readonly create_date?: string;
}

export interface AiConversation {
  readonly conversation_id?: string;
  readonly session_id?: string;
  readonly title?: string;
  readonly recent_messages?: readonly AiMessage[];
  readonly journey_completion_state?: string;
  readonly journey_completed_at?: string;
  readonly create_date?: string;
}

export interface AiConversationList {
  readonly conversations?: readonly AiConversation[];
}

export interface AiSessionResponse {
  readonly session_id?: string;
  readonly conversation_id?: string;
  readonly session_state?: string;
  readonly state?: string;
  readonly percent?: number;
  readonly output?: string;
  readonly blocks?: readonly AiBlock[];
  readonly conversation?: AiConversation;
}

export interface ScheduledOutreachResponse {
  readonly outreach_schedule?: readonly Record<string, unknown>[];
}

export interface AiSqlResponse {
  readonly execution_status?: string;
  readonly data_set?: readonly Record<string, unknown>[];
}

@Injectable({ providedIn: 'root' })
export class AiAssistantService {
  constructor(private readonly api: ApiClientService) {}

  createSession(
    session: AuthSession,
    request: Record<string, unknown>,
  ): Observable<AiSessionResponse> {
    return this.api.post<AiSessionResponse, object>(
      `/organization/${this.organizationId(session)}/chats`,
      normalizeAiImageSources(request),
    );
  }

  getRecentConversations(session: AuthSession): Observable<AiConversationList> {
    return this.api.get<AiConversationList>(
      `/organization/${this.organizationId(session)}/chats/conversations/recent`,
    );
  }

  getConversation(
    session: AuthSession,
    conversationId: string,
  ): Observable<{ readonly conversation?: AiConversation }> {
    return this.api.get<{ readonly conversation?: AiConversation }>(
      `/organization/${this.organizationId(session)}/chats/conversations/${encodeURIComponent(conversationId)}`,
    );
  }

  getSessionStatus(session: AuthSession, sessionId: string): Observable<AiSessionResponse> {
    return this.api.get<AiSessionResponse>(
      `/organization/${this.organizationId(session)}/chats/${encodeURIComponent(sessionId)}/status`,
    );
  }

  deleteConversation(
    session: AuthSession,
    conversationId: string,
  ): Observable<Record<string, unknown>> {
    return this.api.delete<Record<string, unknown>>(
      `/organization/${this.organizationId(session)}/chats/conversations/${encodeURIComponent(conversationId)}`,
    );
  }

  searchConversations(
    session: AuthSession,
    query: string,
  ): Observable<AiConversationList & { readonly items?: readonly AiConversation[] }> {
    return this.api.post<
      AiConversationList & { readonly items?: readonly AiConversation[] },
      object
    >(`/organization/${this.organizationId(session)}/chats/conversations/search`, { query });
  }

  getScheduledOutreach(session: AuthSession): Observable<ScheduledOutreachResponse> {
    return this.api.get<ScheduledOutreachResponse>(
      `/organization/${this.organizationId(session)}/chats/scheduled-outreach`,
    );
  }

  getCompletedOutreachAssets(
    session: AuthSession,
    conversationId: string,
  ): Observable<ScheduledOutreachResponse> {
    return this.api.get<ScheduledOutreachResponse>(
      `/organization/${this.organizationId(session)}/chats/conversations/${encodeURIComponent(conversationId)}/outreach-assets`,
    );
  }

  getOrganizationProfile(session: AuthSession): Observable<Record<string, unknown>> {
    return this.api.get<Record<string, unknown>>('/organization/' + this.organizationId(session) + '/profile');
  }

  runSql(sql: string): Observable<AiSqlResponse> {
    return runSqlQuery(this.api, sql);
  }

  private organizationId(session: AuthSession): string {
    return organizationIdFor(session);
  }
}
