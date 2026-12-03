import { TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { provideRouter, RouterLink } from '@angular/router';
import { describe, expect, it, vi } from 'vitest';
import { WhypartnerComponent } from './whypartner.component';

// Node cannot load these CommonJS/ESM wrappers directly. This test checks the
// Angular template's text-input contract; actual expansion is browser-verified.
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
  '@syncfusion/ej2-angular-navigations',
  () =>
    new Proxy(
      {},
      {
        has: () => true,
        get: (_target, name) => (name === 'then' ? undefined : class {}),
      },
    ),
);

describe('Why Partner FAQ', () => {
  it('supplies source FAQ text as strings instead of Angular template objects', async () => {
    await TestBed.configureTestingModule({
      imports: [WhypartnerComponent],
      providers: [provideRouter([])],
    })
      .overrideComponent(WhypartnerComponent, {
        set: { imports: [RouterLink], schemas: [NO_ERRORS_SCHEMA] },
      })
      .compileComponents();
    const fixture = TestBed.createComponent(WhypartnerComponent);
    fixture.detectChanges();
    await fixture.whenStable();
    const faq: HTMLElement = fixture.nativeElement.querySelector('#partnerFAQ');
    const questions = [...faq.querySelectorAll<HTMLElement>('e-accordionitem')];
    expect(questions.map((question) => question.getAttribute('header'))).toEqual([
      'Who can become a partner?',
      'Is there a cost to join?',
      'Do I need nonprofit fundraising experience?',
      'Who supports the customer after they join?',
      'How do partners earn revenue?',
    ]);
    expect(questions.map((question) => question.getAttribute('content'))).toEqual([
      'Consultants, agencies, nonprofit associations, technology companies, community organizations, and businesses that help nonprofits grow.',
      'No. There is no cost to apply or become a GiveAnywhere Partner.',
      'No. We provide onboarding, training, and ongoing support to help every partner succeed.',
      'GiveAnywhere provides platform onboarding, customer support, and continuous product innovation. Partners may also offer their own consulting or managed services.',
      'Partners earn recurring revenue according to their partnership agreement and the value they create for the organizations they support.',
    ]);
    expect(faq.querySelector('ng-template')).toBeNull();
    fixture.destroy();
  });
});
