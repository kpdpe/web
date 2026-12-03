import { firstValueFrom } from 'rxjs';
import { ApiClientService } from './core/api/api-client.service';
import { assertApiSuccess } from './core/api/api-response';
import { SocialAttributionService } from './core/query-params/social-attribution.service';
import {
  ApplicationConfig,
  inject,
  provideAppInitializer,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, Router, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { authTokenInterceptor } from './core/auth/auth-token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideAppInitializer(() => {
      const api = inject(ApiClientService);
      inject(SocialAttributionService).initialize(inject(Router), body =>
        firstValueFrom(api.post('social/posts/clicks', body)).then(assertApiSuccess), body =>
        firstValueFrom(api.post('sms/clicks', body)).then(assertApiSuccess));
    }),
    provideHttpClient(withInterceptors([authTokenInterceptor])),
    provideRouter(
      routes,
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
    ),
  ],
};
