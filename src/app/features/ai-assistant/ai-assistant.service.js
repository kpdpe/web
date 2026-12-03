import { organizationIdFor } from '../../core/auth/auth-session.service';
import { Injectable } from '@angular/core';
import { catchError, of, switchMap } from 'rxjs';
import * as i0 from "@angular/core";
import * as i1 from "../../core/api/api-client.service";
export class AiAssistantService {
    api;
    constructor(api) {
        this.api = api;
    }
    createSession(session, request) {
        return this.api.post(`/organization/${this.organizationId(session)}/chats`, request);
    }
    getRecentConversations(session) {
        return this.api.get(`/organization/${this.organizationId(session)}/chats/conversations/recent`);
    }
    getConversation(session, conversationId) {
        return this.api.get(`/organization/${this.organizationId(session)}/chats/conversations/${encodeURIComponent(conversationId)}`);
    }
    getSessionStatus(session, sessionId) {
        return this.api.get(`/organization/${this.organizationId(session)}/chats/${encodeURIComponent(sessionId)}/status`);
    }
    deleteConversation(session, conversationId) {
        return this.api.delete(`/organization/${this.organizationId(session)}/chats/conversations/${encodeURIComponent(conversationId)}`);
    }
    searchConversations(session, query) {
        return this.api.post(`/organization/${this.organizationId(session)}/chats/conversations/search`, { query });
    }
    getScheduledOutreach(session) {
        return this.api.get(`/organization/${this.organizationId(session)}/chats/scheduled-outreach`);
    }
    getCompletedOutreachAssets(session, conversationId) {
        return this.api.get(`/organization/${this.organizationId(session)}/chats/conversations/${encodeURIComponent(conversationId)}/outreach-assets`);
    }
    runSql(sql) {
        return this.api
            .post('data/sql/trigger', { sql_statement: sql, data_source: 'postgres' })
            .pipe(switchMap((executionKey) => this.pollSqlResult(executionKey)));
    }
    organizationId(session) {
        return organizationIdFor(session);
    }
    pollSqlResult(executionKey) {
        return this.api.get(`data/sql/${executionKey}/result`).pipe(switchMap((response) => response?.execution_status === 'running' ? this.pollSqlResult(executionKey) : of(response)), catchError((error) => {
            throw error;
        }));
    }
    static ɵfac = function AiAssistantService_Factory(__ngFactoryType__) { /* @ts-ignore */
    return new (__ngFactoryType__ || AiAssistantService)(i0.ɵɵinject(i1.ApiClientService)); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineInjectable({ token: AiAssistantService, factory: AiAssistantService.ɵfac, providedIn: 'root' });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(AiAssistantService, [{
        type: Injectable,
        args: [{ providedIn: 'root' }]
    }], () => [{ type: i1.ApiClientService }], null); })();
