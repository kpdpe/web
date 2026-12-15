import { storedPublication, externalPost } from './channel-performance';
import { measured, MailEvidence } from './email-performance';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { ApiClientService } from '../../core/api/api-client.service';
import { arrayFromApi, assertApiSuccess, objectFromApi } from '../../core/api/api-response';
import { CrmOutreachService } from '../crm/crm-outreach.service';
import { smsInsightsQuery } from '../crm/sms-insights.model';
import { normalizeSocialPost } from '../crm/social-post.model';
import { Batch, Row, emailBatch, smsBatch, socialBatch } from './communication.model';

@Injectable({ providedIn: 'root' })
export class CommunicationService {
  private api = inject(ApiClientService);
  private outreach = inject(CrmOutreachService);

  async email(org: string, send = '', cursor = '') {
    const mode = send ? 'recipients' : 'batches';
    const path = (send || 'start') + (cursor ? '~' + cursor : '');
    if (!/^[\w-]{1,128}(~[\w-]{1,128})?$/.test(path)) throw Error('Invalid email key');
    const result = objectFromApi<Row>(
      assertApiSuccess(
        await firstValueFrom(
          this.api.get<unknown>(
            'organization/' + encodeURIComponent(org) + '/crm/emails/sent/' + mode + '/' + path,
          ),
        ),
      ),
    );
    if (!Array.isArray(result[mode])) throw Error('Email report unavailable');
    return { rows: result[mode] as Row[], cursor: String(result['next_cursor'] || '') };
  }
  async list(channel: string, org: string, from: string, to: string, active: () => boolean) {
    const batches: Batch[] = [];
    let cursor = '';
    for (let page = 0; page < 50 && active(); page++) {
      if (channel === 'Email') {
        const result = await this.email(org, '', cursor);
        batches.push(...result.rows.map(emailBatch));
        cursor = result.cursor;
      } else if (channel === 'SMS') {
        const query = smsInsightsQuery({ from_utc: from, to_utc: to, view: 'batches' });
        const res = objectFromApi<Row>(
          assertApiSuccess(await firstValueFrom(this.api.get<unknown>('sms/analytics?' + query))),
        );
        const rows = (res['analytics'] as Row)?.['batches'];
        if (!Array.isArray(rows) || res['contract'] !== 'cohort_v1' || !res['outcome_before_utc'])
          throw Error('Missing SMS batches');
        batches.push(...rows.map((r) => smsBatch(r, from, to, String(res['outcome_before_utc']))));
      } else {
        const result = await firstValueFrom(this.outreach.getSocialPosts(org));
        batches.push(
          ...arrayFromApi<Row>(result, 'social_posts', 'posts', 'items')
            .map(socialBatch)
            .filter((b) => b.status !== 'draft'),
        );
      }
      if (!cursor) break;
    }
    return { rows: batches, partial: !!cursor };
  }
  async emailEvidence(org: string, b: Batch, mode: 'performance' | 'content') {
    if (!/^[a-zA-Z0-9_-]{1,128}$/.test(b.id)) throw Error('Invalid send');
    return objectFromApi<Row>(
      assertApiSuccess(
        await firstValueFrom(
          this.api.get<unknown>(
            'organization/' + encodeURIComponent(org) + '/crm/emails/sent/' + mode + '/' + b.id,
          ),
        ),
      ),
    );
  }
  async outcome(org: string, b: Batch): Promise<Batch> {
    if (b.channel === 'Social') {
      const analytics = await this.socialMetrics(org, b.id);
      if (!analytics) throw Error('Social metrics unavailable');
      return storedPublication(b, analytics);
    }
    try {
      const v = await this.emailEvidence(org, b, 'performance');
      const row = measured(b, v as unknown as MailEvidence);
      if (row.mail) return row;
    } catch {
      /* Older installations expose only the outcomes endpoint. */
    }
    if (!/^[a-zA-Z0-9_-]{1,128}$/.test(b.id)) throw Error('Invalid send');
    const r = objectFromApi<Row>(
      assertApiSuccess(
        await firstValueFrom(
          this.api.get<unknown>(
            'organization/' + encodeURIComponent(org) + '/crm/emails/sent/outcomes/' + b.id,
          ),
        ),
      ),
    );
    if (!r['observed'] || Number(r['observed']) < (b.messages ?? 0))
      throw Error('Incomplete delivery data');
    const issues = (b.issues ?? 0) + Number(r['issues']);
    return {
      ...b,
      delivered: Number(r['delivered']),
      opens: (r['opened'] as number) ?? null,
      clicks: (r['clicked'] as number) ?? null,
      issues,
      status: issues ? 'Issues' : r['delivered'] === b.messages ? 'Delivered' : b.status,
    };
  }
  async details(org: string, b: Batch, cursor = ''): Promise<{ rows: Row[]; cursor: string }> {
    if (b.channel === 'Email') return this.email(org, b.id, cursor);
    if (b.channel === 'SMS' && b.smsQuery) {
      const result = await firstValueFrom(
        this.outreach.getSmsInsights({ ...b.smsQuery, next_token: cursor }),
      );
      const messages = result.messages ?? result.analytics?.messages;
      if (!messages) throw Error('Missing activity');
      return {
        rows: messages.map((m) => ({
          id: m.message_id,
          supporter_key: (m as unknown as Row)['supporter_key'],
          status: m.delivery_status,
          sent: m.sent_at_utc,
          tracking: m.tracking_status,
          clicked: m.clicked,
          last_click_utc: m.last_click_utc,
          clicks: m.landing_events,
          donations: m.donations,
        })),
        cursor: result.next_token,
      };
    }
    const post = normalizeSocialPost(
      await firstValueFrom(this.outreach.getSocialPostStatus(org, encodeURIComponent(b.id))),
    );
    const rows = (post['deliveries'] as Row[]).map((d) => ({
      platform: d['platform'] ?? d['Platform'],
      status: d['status'] ?? d['Status'],
      published: d['published_date_utc'] ?? d['PublishedDateUtc'],
      url: externalPost(d['external_post_url'] ?? d['ExternalPostUrl']),
      attempted: d['last_update'] ?? d['LastUpdate'],
      post: d['external_post_id'] ?? d['ExternalPostID'],
      issue:
        (d['error_code'] ?? d['ErrorCode']) === '190'
          ? 'Authorization issue'
          : (d['error_code'] ?? d['ErrorCode']),
      account: d['account_name'] ?? d['AccountName'] ?? d['TargetAccountID'],
    }));
    return { rows: rows.length ? rows : b.activity, cursor: '' };
  }
  async socialMetrics(org: string, id: string) {
    const result = await firstValueFrom(
      this.outreach.getSocialPostAnalytics(org, encodeURIComponent(id)),
    );
    const a = { ...objectFromApi<Row>(result), ...normalizeSocialPost(result) };
    if (!a['engagement'] && !a['summary']) return undefined;
    return { ...(a['engagement'] as Row), summary: a['summary'] } as Row;
  }
  async smsContent(org: string, id: string) {
    const r = objectFromApi<Row>(
      await firstValueFrom(this.outreach.getTextMessage(org, encodeURIComponent(id))),
      'send_text_message',
      'text_message',
      'message',
      'data',
    );
    return String(r['body'] || r['Body'] || '');
  }
}
