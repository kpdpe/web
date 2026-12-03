import { legacyRedirects, primaryNavigation, secondaryNavigation, footerNavigationGroups } from './routes.model';

describe('routes model', () => {
  it('keeps the approved primary marketing navigation order', () => {
    expect(primaryNavigation.map((item) => item.label)).toEqual([
      'Home',
      'Platform',
      'Pricing',
      'Partners',
      'Resources',
      'About Us',
    ]);

    expect(primaryNavigation.map((item) => item.path)).toEqual([
      '/home',
      '/solutions',
      '/pricing',
      '/partners',
      '/resources',
      '/about',
    ]);
  });

  it('keeps secondary routes out of the primary navigation', () => {
    expect(secondaryNavigation.map((item) => item.label)).toEqual(['Nonprofit Spotlight', 'Contact']);
  });

  it('preserves key legacy public route redirects', () => {
    expect(legacyRedirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ path: 'aboutus', redirectTo: 'about' }),
        expect.objectContaining({ path: 'contactus', redirectTo: 'contact' }),
        expect.objectContaining({ path: 'spotlight', redirectTo: 'nonprofit-spotlight' }),
        expect.objectContaining({ path: 'signup', redirectTo: 'register' }),
        expect.objectContaining({ path: 'sign-up', redirectTo: 'register' }),
      ]),
    );
  });
});

it('keeps Nonprofit Spotlight and Testimonials as separate Company footer destinations', () => {
  const company = footerNavigationGroups.find(group => group.heading === 'Company');
  expect(company?.items).toEqual(expect.arrayContaining([
    { label: 'Nonprofit Spotlight', path: '/nonprofit-spotlight' },
    { label: 'Testimonials', path: '/testimonials' },
  ]));
});
