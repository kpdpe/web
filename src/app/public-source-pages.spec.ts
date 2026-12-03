import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Routes } from '@angular/router';
import { routes as solutionRoutes } from './features/solutions/solutions.routes';
import { routes as featureRoutes } from './features/feature/feature.routes';
import { NewuiRecurringdonationComponent } from './features/feature-pages/newui-recurringdonation/newui-recurringdonation.component';

async function loadPublicComponents(routes: Routes): Promise<Type<unknown>[]> {
  const components: Type<unknown>[] = [];
  for (const route of routes) {
    if (route.loadChildren) {
      const childRoutes = await (route.loadChildren as () => Promise<Routes>)();
      components.push(...(await loadPublicComponents(childRoutes)));
    } else if (route.loadComponent) {
      components.push(await (route.loadComponent as () => Promise<Type<unknown>>)());
    }
  }
  return components;
}

describe('Source public marketing pages', () => {
  it('renders all 34 source pages with their source stylesheet and asset paths', async () => {
    // The existing target Platform landing is retained separately, not counted as a port.
    const sourceSolutionRoutes = solutionRoutes.filter((route) => route.path !== '');
    const components = [
      ...(await loadPublicComponents(sourceSolutionRoutes)),
      ...(await loadPublicComponents(featureRoutes)),
      NewuiRecurringdonationComponent,
    ];
    expect(components).toHaveLength(34);
    expect(new Set(components).size).toBe(34);

    for (const component of components) {
      TestBed.resetTestingModule();
      await TestBed.configureTestingModule({
        imports: [component],
        providers: [provideRouter([])],
      }).compileComponents();
      const fixture = TestBed.createComponent(component);
      fixture.detectChanges();
      const page = fixture.nativeElement as HTMLElement;

      expect(page.textContent?.trim().length, component.name).toBeGreaterThan(20);
      expect(
        page.querySelector('link[rel="stylesheet"]')?.getAttribute('href'),
        component.name,
      ).toBe('/assets/web-source/css/public-pages.css');
      for (const image of page.querySelectorAll('img')) {
        expect(image.getAttribute('src'), component.name).toMatch(/^\/assets\/web-source\//);
      }
      expect(page.querySelector('[style], style'), component.name).toBeNull();
      fixture.destroy();
    }
  });
});
