import { Injector } from '@angular/core';
import { OperationsAccessService } from './operations-access.service';
import { validationErrorMessage } from '../api/api-error';
import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { appEnvironment } from '../config/app-environment';
import { AuthSessionService } from './auth-session.service';

export const authTokenInterceptor: HttpInterceptorFn = (request, next) => {
  const baseUrl = appEnvironment.apiBaseUrl.replace(/\/$/, '');
  if (request.url !== baseUrl && !request.url.startsWith(`${baseUrl}/`)) return next(request);

  const injector = inject(Injector);
  const sessions = inject(AuthSessionService);
  const token = sessions.token;
  const authenticatedRequest =
    token && !request.headers.has('Authorization')
      ? request.clone({
          setHeaders: { Authorization: `Bearer ${token}`, 'X-Authorization-SP': token },
        })
      : request;
  const path = request.url.slice(baseUrl.length).split('?')[0];
  // Incorrect credentials and MFA codes are login errors, not session expiry.
  const isLoginRequest =
    path === '/login' || path.startsWith('/login/') || path.startsWith('/password/');

  return next(authenticatedRequest).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse && token && token === sessions.token && path.startsWith('/operations/') && path !== '/operations/access' &&
          (error.status === 403 || (error.status === 400 && validationErrorMessage(error, '').includes('Operations module access denied')))) {
        void injector.get(OperationsAccessService).revalidate();
      }
      const incorrectCurrentPassword = request.method === 'PUT' && path === '/password'
        && validationErrorMessage(error, '') === 'Incorrect current password.';
      if (
        error instanceof HttpErrorResponse &&
        error.status === 401 &&
        token &&
        !isLoginRequest &&
        !incorrectCurrentPassword &&
        authenticatedRequest.headers.get('Authorization') === `Bearer ${token}`
      ) {
        sessions.expireSession(token);
      }
      return throwError(() => error);
    }),
  );
};
