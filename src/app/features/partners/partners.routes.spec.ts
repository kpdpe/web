import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './partners.routes';

@Component({ template: '' })
class InertPartnerPage {}

describe('Partners public route recognition', () => {
  it('keeps the landing page and recognizes each dedicated source path with query and fragment', async () => {
    const loaders = routes.map(() => vi.fn(async () => InertPartnerPage));
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: 'partners',
            children: routes.map((route, index) => ({ ...route, loadComponent: loaders[index] })),
          },
        ]),
      ],
    });
    const harness = await RouterTestingHarness.create();
    const router = TestBed.inject(Router);
    for (const [index, route] of routes.entries()) {
      const path = route.path === ':slug' ? 'existing-partner-link' : route.path;
      const url = `/partners${path ? '/' + path : ''}?ref=partner&organizationid=org#details`;
      await harness.navigateByUrl(url, InertPartnerPage);
      expect(router.url).toBe(url);
      expect(loaders[index]).toHaveBeenCalled();
      expect(router.routerState.snapshot.root.firstChild?.firstChild?.routeConfig?.path).toBe(
        route.path,
      );
    }
    expect(routes.map((route) => route.path)).toEqual([
      '',
      'partnership-program',
      'whypartner',
      'become-partner',
      ':slug',
    ]);
    expect(routes.every((route) => !route.canActivate && !route.redirectTo)).toBe(true);
  });
});
