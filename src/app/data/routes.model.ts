import { Routes } from '@angular/router';

export interface NavigationItem {
  readonly label: string;
  readonly path: string;
}

export const primaryNavigation: readonly NavigationItem[] = [
  { label: 'Home', path: '/home' },
  { label: 'Platform', path: '/solutions' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Partners', path: '/partners' },
  { label: 'Resources', path: '/resources' },
  { label: 'About Us', path: '/about' },
];

export interface FooterNavigationGroup {
  readonly heading: string;
  readonly items: readonly NavigationItem[];
}

export const secondaryNavigation: readonly NavigationItem[] = [
  { label: 'Nonprofit Spotlight', path: '/nonprofit-spotlight' },
  { label: 'Contact', path: '/contact' },
];

export const footerNavigationGroups: readonly FooterNavigationGroup[] = [
  {
    heading: 'Platform',
    items: [
      { label: 'Home', path: '/home' },
      { label: 'Platform', path: '/solutions' },
      { label: 'Pricing', path: '/pricing' },
      { label: 'Start Free', path: '/register' },
      { label: 'Login', path: '/login' },
    ],
  },
  {
    heading: 'Company',
    items: [
      { label: 'Partners', path: '/partners' },
      { label: 'Resources', path: '/resources' },
      { label: 'Nonprofit Spotlight', path: '/nonprofit-spotlight' },
      { label: 'Testimonials', path: '/testimonials' },
      { label: 'About Us', path: '/about' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  {
    heading: 'Resources',
    items: [
      { label: 'Published Articles', path: '/articles' },
      { label: 'Blog', path: '/blog' },
      { label: 'Newsletters', path: '/newsletters' },
      { label: 'Guides', path: '/guides' },
    ],
  },
  {
    heading: 'Legal',
    items: [
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Data Deletion Policy', path: '/data-deletion-policy' },
      { label: 'Terms and Conditions', path: '/termsofservice' },
    ],
  },
];

export const legacyRedirects: Routes = [
  { path: 'aboutUs', redirectTo: 'about', pathMatch: 'full' },
  { path: 'aboutus', redirectTo: 'about', pathMatch: 'full' },
  { path: 'contactUs', redirectTo: 'contact', pathMatch: 'full' },
  { path: 'contactus', redirectTo: 'contact', pathMatch: 'full' },
  { path: 'privacyPolicy', redirectTo: 'privacy-policy', pathMatch: 'full' },
  { path: 'privacypolicy', redirectTo: 'privacy-policy', pathMatch: 'full' },
  { path: 'dataDeletionPolicy', redirectTo: 'data-deletion-policy', pathMatch: 'full' },
  { path: 'datadeletionpolicy', redirectTo: 'data-deletion-policy', pathMatch: 'full' },
  { path: 'platform', redirectTo: 'solutions', pathMatch: 'full' },
  { path: 'features', redirectTo: 'solutions', pathMatch: 'full' },
  { path: 'blogs', redirectTo: 'blog', pathMatch: 'full' },
  { path: 'partner-program', redirectTo: 'partners', pathMatch: 'full' },
  { path: 'spotlight', redirectTo: 'nonprofit-spotlight', pathMatch: 'full' },
  { path: 'how-it-works', redirectTo: 'nonprofit-spotlight', pathMatch: 'full' },
  { path: 'signup', redirectTo: 'register', pathMatch: 'full' },
  { path: 'sign-up', redirectTo: 'register', pathMatch: 'full' },
  { path: 'terms', redirectTo: 'termsofservice', pathMatch: 'full' },
  { path: 'tour', redirectTo: 'solutions', pathMatch: 'full' },
];
