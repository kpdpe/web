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
import { describe, expect, it, vi } from 'vitest';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { EventTicketTypeEditPage } from './event-ticket-type-edit.page';
import { EventService } from './event.service';
import { AuthSessionService } from '../../core/auth/auth-session.service';

describe('Saved duplicate attribute compatibility', () => {
  it('saves General Admission when replacing Top 100 on an existing ticket', () => {
    const admissionId = '00000000-0000-0000-0000-000000000000';
    const attributes = [
      { ticket_attribute_id: admissionId, name: 'General Admission', default: true, max_capacity: 100 },
      { ticket_attribute_id: 'top-100', name: 'Top 100', max_capacity: 100 },
    ];
    const update = vi.fn(() => of({}));
    TestBed.configureTestingModule({ providers: [
      { provide: AuthSessionService, useValue: { session: () => ({ accountType: 'organization', accountId: 'org', organizationId: 'org' }) } },
      { provide: ActivatedRoute, useValue: { snapshot: { paramMap: convertToParamMap({ eventid: 'event', tickettypeid: 'ticket' }) } } },
      { provide: Router, useValue: { navigate: vi.fn() } },
      { provide: EventService, useValue: {
        getOrganizationEventAttributes: () => of(attributes),
        getOrganizationEventPriceCategories: () => of([]),
        getOrganizationEventTicketTypeDetails: () => of({ ticket_attribute_id: 'top-100', max_capacity: 100, min_allowed: 1, max_allowed: 10, price: 10 }),
        updateOrganizationEventTicketType: update,
      } },
    ] });
    const page = TestBed.runInInjectionContext(() => new EventTicketTypeEditPage());
    page.ngOnInit();
    expect(page.attributes().some(attribute => attribute.ticket_attribute_id === admissionId)).toBe(true);
    page.onAttributeChange({ value: admissionId });
    expect(page.selectedAttributeName()).toBe('General Admission');
    expect(page.attributes().filter(attribute => attribute.ticket_attribute_id === admissionId)).toHaveLength(1);
    page.saveTicketType();
    expect(update).toHaveBeenCalledWith('event', 'ticket', expect.objectContaining({
      ticket_type: expect.objectContaining({ ticket_attribute_id: admissionId, name: 'General Admission' }),
    }));
  });
  it('hides default attributes while editing a ticket type with a non-default attribute', () => {
    const attributes = [
      { ticket_attribute_id: 'default-table', name: 'Table of 8', default: true },
      { ticket_attribute_id: 'custom-table', name: 'Custom Table' },
    ];
    TestBed.configureTestingModule({providers:[
      {provide: AuthSessionService,useValue:{session:()=>({accountType:'organization',accountId:'org',organizationId:'org'})}},
      {provide: ActivatedRoute,useValue:{snapshot:{paramMap:convertToParamMap({eventid:'event',tickettypeid:'ticket'})}}},
      {provide: Router,useValue:{navigate:vi.fn()}},
      {provide: EventService,useValue:{
        getOrganizationEventAttributes:()=>of(attributes),
        getOrganizationEventPriceCategories:()=>of([]),
        getOrganizationEventTicketTypeDetails:()=>of({
          ticket_attribute_id:'custom-table',
          max_capacity:10,
          min_allowed:1,
          max_allowed:10,
          price:10,
        }),
      }},
    ]});
    const page=TestBed.runInInjectionContext(()=>new EventTicketTypeEditPage());

    page.ngOnInit();

    expect(page.attributes().map(attribute => attribute.ticket_attribute_id)).toEqual(['custom-table']);

    page.ticketTypeForm.controls.ticket_attribute_id.setValue('default-table');
    page.onAttributeChange({ value: 'default-table', itemData: attributes[0] });

    expect(page.ticketTypeForm.controls.ticket_attribute_id.value).toBe('custom-table');
  });

  it('keeps the existing default attribute visible and allows switching to a custom attribute', () => {
    const defaultAttribute = {
      ticket_attribute_id: 'default-table',
      name: 'Table of 8',
      default: true,
    };
    const customAttribute = {
      ticket_attribute_id: 'custom-table',
      name: 'Table of 8',
      default: false,
    };
    TestBed.configureTestingModule({providers:[
      {provide: AuthSessionService,useValue:{session:()=>({accountType:'organization',accountId:'org',organizationId:'org'})}},
      {provide: ActivatedRoute,useValue:{snapshot:{paramMap:convertToParamMap({eventid:'event',tickettypeid:'ticket'})}}},
      {provide: Router,useValue:{navigate:vi.fn()}},
      {provide: EventService,useValue:{
        getOrganizationEventAttributes:()=>of([defaultAttribute, customAttribute]),
        getOrganizationEventPriceCategories:()=>of([]),
        getOrganizationEventTicketTypeDetails:()=>of({
          ticket_attribute_id:'default-table',
          ticket_attribute:defaultAttribute,
          max_capacity:10,
          min_allowed:1,
          max_allowed:10,
          price:10,
        }),
      }},
    ]});
    const page=TestBed.runInInjectionContext(()=>new EventTicketTypeEditPage());

    page.ngOnInit();
    page.onAttributeOptionsBound();

    expect(page.attributes().map(attribute => attribute.ticket_attribute_id))
      .toEqual(['default-table', 'custom-table']);
    expect(page.attributes().map(attribute => attribute.displayName))
      .toEqual(['Table of 8 (Current default)', 'Table of 8 (Custom)']);
    expect(page.ticketTypeForm.controls.ticket_attribute_id.value).toBe('default-table');
    expect(page.selectedAttributeName()).toBe('Table of 8');

    page.ticketTypeForm.controls.ticket_attribute_id.setValue('custom-table');
    page.onAttributeChange({
      value: 'custom-table',
      itemData: customAttribute,
    });

    expect(page.ticketTypeForm.controls.ticket_attribute_id.value).toBe('custom-table');
    expect(page.selectedAttributeName()).toBe('Table of 8');
    expect(page.attributes().map(attribute => attribute.ticket_attribute_id)).toEqual(['custom-table']);
  });

  it('keeps default attributes available when adding a ticket type', () => {
    TestBed.configureTestingModule({providers:[
      {provide: AuthSessionService,useValue:{session:()=>({accountType:'organization',accountId:'org',organizationId:'org'})}},
      {provide: ActivatedRoute,useValue:{snapshot:{paramMap:convertToParamMap({eventid:'event'})}}},
      {provide: Router,useValue:{navigate:vi.fn()}},
      {provide: EventService,useValue:{
        getOrganizationEventAttributes:()=>of([
          {ticket_attribute_id:'default-table',name:'Table of 8',default:true},
        ]),
        getOrganizationEventPriceCategories:()=>of([]),
      }},
    ]});
    const page=TestBed.runInInjectionContext(()=>new EventTicketTypeEditPage());

    page.ngOnInit();

    expect(page.attributes().map(attribute => attribute.ticket_attribute_id)).toEqual(['default-table']);
  });

  it('loads the ticket before price categories and applies category IDs when options arrive', () => {
    const categories = new Subject<unknown>();
    const details = new Subject<unknown>();
    TestBed.configureTestingModule({providers:[
      {provide: AuthSessionService,useValue:{session:()=>({accountType:'organization',accountId:'org',organizationId:'org'})}},
      {provide: ActivatedRoute,useValue:{snapshot:{paramMap:convertToParamMap({eventid:'event',tickettypeid:'ticket'})}}},
      {provide: Router,useValue:{navigate:vi.fn()}},
      {provide: EventService,useValue:{
        getOrganizationEventAttributes:()=>of([]),
        getOrganizationEventPriceCategories:()=>categories,
        getOrganizationEventTicketTypeDetails:()=>details,
      }},
    ]});
    const page=TestBed.runInInjectionContext(()=>new EventTicketTypeEditPage());

    page.ngOnInit();
    details.next({
      ticket_attribute_id:'admission',
      ticket_attribute:{ticket_attribute_id:'admission',name:'General Admission',label:'GA'},
      price_categories:[{price_category_id:'adult',name:'Adult',price:25}],
      max_capacity:20,
      min_allowed:1,
      max_allowed:0,
      price:0,
      has_price_categories:true,
    });

    expect(page.ticketTypeForm.controls.ticket_attribute_id.value).toBe('admission');
    expect(page.selectedAttributeName()).toBe('General Admission');
    expect(page.selectedAttributeLabel()).toBe('GA');
    expect(page.ticketTypeForm.controls.price_categories.value).toEqual([]);

    categories.next([{price_category_id:'adult',name:'Adult'}]);

    expect(page.ticketTypeForm.controls.price_categories.value).toEqual(['adult']);
  });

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
