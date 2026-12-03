vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-grids',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-navigations',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-popups',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-calendars',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () => new Proxy({}, { has: () => true, get: (_t, n) => (n === 'then' ? undefined : class {}) }),
);
import { TestBed } from '@angular/core/testing';
import { of, Subject } from 'rxjs';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { EventTicketTypeEditPage } from './event-ticket-type-edit.page';
import { EventService } from './event.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Saved duplicate attribute compatibility', () => {
  it.each([true, false])('retains the saved ID when attributes arrive first: %s', attributesFirst => {
    const attributes = new Subject<unknown>();
    const details = new Subject<unknown>();
    const update = vi.fn(() => of({success:true}));
    const original = {ticket_attribute_id:'custom-table',name:'Table of 8',max_capacity:0};
    TestBed.configureTestingModule({providers:[
      {provide: AuthSessionService,useValue:{session:()=>({accountType:'organization',accountId:'org',organizationId:'org'})}},
      {provide: ActivatedRoute,useValue:{snapshot:{paramMap:convertToParamMap({eventid:'event',tickettypeid:'ticket'})}}},
      {provide: Router,useValue:{navigate:vi.fn()}},
      {provide: EventService,useValue:{
        getOrganizationEventAttributes:()=>attributes,
        getOrganizationEventPriceCategories:()=>of([]),
        getOrganizationEventTicketTypeDetails:()=>details,
        getOrganizationEventAttributeDetails:()=>of(original),
        updateOrganizationEventTicketType:update,
      }},
    ]});
    const page=TestBed.runInInjectionContext(()=>new EventTicketTypeEditPage());
    page.ngOnInit();
    const loadAttributes=()=>attributes.next([{ticket_attribute_id:'default-table',name:'Table of 8 ',default:true,max_capacity:8}]);
    const loadDetails=()=>details.next({ticket_attribute_id:'custom-table',max_capacity:10,min_allowed:1,max_allowed:10,price:10});
    if(attributesFirst){loadAttributes();loadDetails();}else{loadDetails();loadAttributes();}
    expect(page.attributes()).toHaveLength(1);
    expect(page.attributes()[0].ticket_attribute_id).toBe('custom-table');
    expect(page.ticketTypeForm.controls.ticket_attribute_id.value).toBe('custom-table');
    page.saveTicketType();
    expect(update).toHaveBeenCalledWith('event','ticket',expect.objectContaining({ticket_type:expect.objectContaining({ticket_attribute_id:'custom-table'})}));
  });
});
