import { inject } from '@angular/core';
import { AuthSessionService } from './auth-session.service';
export const authTokenInterceptor = (request, next) => {
    const token = inject(AuthSessionService).token;
    if (!token || request.headers.has('Authorization')) {
        return next(request);
    }
    return next(request.clone({
        setHeaders: {
            Authorization: `Bearer ${token}`,
            'X-Authorization-SP': token,
        },
    }));
};
