// Shell tests stub the third-party menu; its browser rendering is checked separately.
vi.mock('@syncfusion/ej2-angular-navigations', async()=>{
  const {Component,NgModule}=await import('@angular/core');
  class MenuStub {} Component({selector:'ejs-menu',standalone:true,inputs:['items','showItemOnClick','cssClass'],template:'<ng-content />'})(MenuStub);
  class MenuModule {} NgModule({imports:[MenuStub],exports:[MenuStub]})(MenuModule);
  return {MenuModule,MenuComponent:MenuStub};
});
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('applies the shared page canvas to workspace routes but not public marketing pages', () => {
    const fixture = TestBed.createComponent(App);
    for (const route of ['/dashboard', '/campaign', '/crm', '/account/profile', '/individualdashboard', '/growth/marketing']) {
      fixture.componentInstance['setRouteMode'](route);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('main.platform-page')).toBeTruthy();
    }
    fixture.componentInstance['setRouteMode']('/pricing');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('main.platform-page')).toBeFalsy();
  });

  for (const url of ['/social/connections/callback?error=access_denied', '/account/socialplatforms/callback?error=access_denied']) {
    it(`keeps the same public callback shell on ${url}`, () => {
      const fixture = TestBed.createComponent(App);
      fixture.componentInstance['setRouteMode'](url);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('app-site-header')).toBeTruthy();
    });
  }

  it('should render the public site shell', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-site-header')).toBeTruthy();
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
    expect(compiled.querySelector('app-site-footer')).toBeTruthy();
  });

  it('should retain the footer with the management header on workspace routes', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance['setRouteMode']('/dashboard');
    fixture.detectChanges();
    await fixture.whenStable();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-site-header')).toBeFalsy();
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
    expect(compiled.querySelector('app-site-footer')).toBeTruthy();
  });

  for (const url of ['/billing', '/billing?sub_upg=true', '/addbank', '/addbank?returnUrl=%2Findividualdashboard', '/addbank#bank', '/addbank;source=wallet', '/addcard', '/paymentsources']) {
    it(`should hide the public header on ${url}`, () => {
      const fixture = TestBed.createComponent(App);
      fixture.componentInstance['setRouteMode'](url);
      fixture.detectChanges();
      expect(fixture.nativeElement.querySelector('app-site-header')).toBeFalsy();
    });
  }

  it('should keep the AI Assistant fullscreen without a footer', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.componentInstance['setRouteMode']('/ai-assistant');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('app-site-footer')).toBeFalsy();
    expect(fixture.nativeElement.querySelector('app-organization-workspace-header')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-workspace-account-menu')).toBeTruthy();
    fixture.componentInstance['setRouteMode']('/ai-assistant/existing-conversation');
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('app-organization-workspace-header')).toBeTruthy();
  });

});
