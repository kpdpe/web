import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of, Subject } from 'rxjs';
import { expect, it, vi } from 'vitest';
import { AuthSessionService } from '../../core/auth/auth-session.service';
import { IndividualService } from './individual.service';
import { IndividualTicketStatusComponent } from './individual-ticket-status.component';

// Keep the native button and Angular bindings without loading Syncfusion in jsdom.
vi.mock('@syncfusion/ej2-angular-buttons', async () => ({
  ButtonComponent: (await import('@angular/common')).NgClass,
  ButtonModule: (await import('@angular/common')).CommonModule,
}));

it('admits a sponsorship ticket once and verifies the saved status before hiding Admit', () => {
  const session = signal({ organizationId: 'org' });
  const update = new Subject<unknown>();
  const ready = { ticket_type: 'Gold Sponsor', ticket_status: 'created' };
  const service = {
    getTicketStatus: vi.fn().mockReturnValueOnce(of(ready)).mockReturnValueOnce(of(ready))
      .mockReturnValue(of({ ...ready, ticket_status: 'used' })),
    updateTicketStatus: vi.fn().mockReturnValueOnce(of(null)).mockReturnValue(update),
  };
  TestBed.configureTestingModule({ providers: [
    { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap({ ticketid: 'item_2' }) } } },
    { provide: AuthSessionService, useValue: { session } },
    { provide: IndividualService, useValue: service },
  ] });
  const fixture = TestBed.createComponent(IndividualTicketStatusComponent);
  fixture.detectChanges();
  const page = fixture.nativeElement as HTMLElement;
  const button = page.querySelector('button')!;
  button.click();
  fixture.detectChanges();
  expect(page.querySelector('[role=alert]')?.textContent).toContain('Could not confirm');
  button.click();
  button.click();
  fixture.detectChanges();
  expect(button.disabled).toBe(true);
  expect(service.updateTicketStatus).toHaveBeenCalledTimes(2);
  expect(service.updateTicketStatus).toHaveBeenCalledWith(session(), 'item_2', 'used');
  update.next({});
  update.complete();
  fixture.detectChanges();
  expect(page.textContent).toContain('Ticket is already used');
  expect(page.querySelector('button')).toBeNull();
});
