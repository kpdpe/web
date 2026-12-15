import { of, firstValueFrom } from 'rxjs';
import {
  ClassService,
  classOrderAmountDue,
  dueClassOrders,
  hasAmountDue,
} from './class.service';
import { ApiClientService } from '../../core/api/api-client.service';

describe('GIVE-2980 Complete Order Email due orders', () => {
  it('treats unpaid orders with a total as having an amount due', () => {
    expect(hasAmountDue({ status_state: 'ordered', total_amount: 50 })).toBe(true);
    expect(hasAmountDue({ status_state: 'pending', total_amount: 25 })).toBe(true);
    expect(hasAmountDue({ status_state: 'pending_payment', total_amount: 10 })).toBe(true);
    expect(hasAmountDue({ status_state: 'pending_settlement', total_amount: 10 })).toBe(true);
    expect(classOrderAmountDue({ status_state: 'ordered', total_amount: 50 })).toBe(50);
  });

  it('matches order statuses without caring about case', () => {
    expect(hasAmountDue({ status_state: 'ORDERED', total_amount: 50 })).toBe(true);
    expect(hasAmountDue({ status_state: 'Paid', total_amount: 50 })).toBe(false);
  });

  it('never chases paid, refunded, or zero-total orders', () => {
    expect(hasAmountDue({ status_state: 'paid', total_amount: 50 })).toBe(false);
    expect(hasAmountDue({ status_state: 'refunded', total_amount: 50 })).toBe(false);
    expect(hasAmountDue({ status_state: 'ordered', total_amount: 0 })).toBe(false);
    expect(hasAmountDue({ status_state: 'ordered' })).toBe(false);
    expect(dueClassOrders([
      { status_state: 'paid', total_amount: 50 },
      { status_state: 'ordered', total_amount: 50 },
      { status_state: 'refunded', total_amount: 50 },
    ])).toEqual([{ status_state: 'ordered', total_amount: 50 }]);
  });

  it('prefers an explicit amount due from the API when one is present', () => {
    expect(hasAmountDue({ status_state: 'paid', total_amount: 50, amount_due: 25 })).toBe(true);
    expect(classOrderAmountDue({ status_state: 'paid', total_amount: 50, amount_due: 25 })).toBe(25);
    expect(hasAmountDue({ status_state: 'ordered', total_amount: 50, amount_due: 0 })).toBe(false);
  });
});

describe('GIVE-2980 send Complete Order Email request', () => {
  it('posts to the send-complete-order-email endpoint', async () => {
    const api = { post: vi.fn(() => of({ sent_count: 2 })) };
    const service = new ClassService(api as unknown as ApiClientService);
    const response = await firstValueFrom(service.sendCompleteOrderEmails('org-1'));
    expect(response).toEqual({ sent_count: 2 });
    expect(api.post).toHaveBeenCalledWith(
      '/organization/org-1/classes/orders/send-complete-order-email',
      {},
    );
  });
});
