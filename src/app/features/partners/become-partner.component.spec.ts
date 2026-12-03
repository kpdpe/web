import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { BecomePartnerComponent } from './become-partner.component';

vi.mock(
  '@syncfusion/ej2-angular-buttons',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-dropdowns',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);
vi.mock(
  '@syncfusion/ej2-angular-inputs',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);

describe('Partner application source request contract', () => {
  let page: BecomePartnerComponent;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    page = TestBed.runInInjectionContext(() => new BecomePartnerComponent());
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  function completeContact(): void {
    page.contactForm.patchValue({
      first_name: 'Pat',
      last_name: 'Partner',
      email: 'pat@example.org',
      phone: '5551234567',
    });
  }

  it('requires first name, last name, valid email and phone before any request', () => {
    page.onSubmit();
    expect(page.contactForm.controls.first_name.touched).toBe(true);
    expect(page.contactForm.controls.last_name.invalid).toBe(true);
    expect(page.contactForm.controls.phone.invalid).toBe(true);
    completeContact();
    page.contactForm.controls.email.setValue('invalid');
    page.onSubmit();
    http.expectNone((request) => request.url.endsWith('/user/contactus'));
    expect(page.errorMessage()).toContain('valid business email');
  });

  it('posts every source field once, then restores defaults after success', () => {
    completeContact();
    page.contactForm.patchValue({
      company_name: 'Partner business',
      organization_type: 'Consultant',
      runway: 12,
      nonprofit_clients: 8,
      referral_partnerships: true,
      about_organization: 'Help nonprofits grow.',
    });
    page.onSubmit();
    page.onSubmit();
    const request = http.expectOne((value) => value.url.endsWith('/user/contactus'));
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      username: '',
      subject: 'Become Partner Application',
      first_name: 'Pat',
      last_name: 'Partner',
      email: 'pat@example.org',
      phone: '5551234567',
      job_title: '',
      company_name: 'Partner business',
      website: '',
      linkedin_profile: '',
      country: '',
      state: '',
      organization_type: 'Consultant',
      about_organization: 'Help nonprofits grow.',
      appname: '',
      runway: 12,
      nonprofit_clients: 8,
      referral_partnerships: true,
      consulting_services: false,
      implementation_services: false,
      co_marketing_opportunities: false,
      technology_integrations: false,
      white_label_solutions: false,
      corporate_giving: false,
      community_partnerships: false,
      not_sure_yet: false,
    });
    expect(page.submitting()).toBe(true);
    request.flush({});
    expect(page.submitting()).toBe(false);
    expect(page.isFormSubmitted()).toBe(true);
    expect(page.contactForm.controls.subject.value).toBe('Become Partner Application');
    expect(page.contactForm.controls.referral_partnerships.value).toBe(false);
    expect(page.contactForm.controls.first_name.value).toBe('');
  });

  it('retains application values after failure and permits retry', () => {
    completeContact();
    page.onSubmit();
    http
      .expectOne((value) => value.url.endsWith('/user/contactus'))
      .flush({}, { status: 500, statusText: 'Server error' });
    expect(page.submitting()).toBe(false);
    expect(page.isFormSubmitted()).toBe(false);
    expect(page.contactForm.controls.first_name.value).toBe('Pat');
    expect(page.errorMessage()).toContain('Failed to submit');
    page.onSubmit();
    http.expectOne((value) => value.url.endsWith('/user/contactus')).flush({});
    expect(page.errorMessage()).toBe('');
    expect(page.isFormSubmitted()).toBe(true);
  });
});
