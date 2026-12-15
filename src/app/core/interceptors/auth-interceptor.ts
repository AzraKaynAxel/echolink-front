import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService)
  const token: string | null = authService.getToken();

  if (token &&
      req.url.startsWith('http://localhost:8080/api/v1') &&
      !req.url.endsWith('/auth/login') &&
      !req.url.endsWith('/auth/register')) {
    
    /** HTTP requests are immutable (they do not change), so we use `clone()` to include the token in the header */
    const reqAvecToken = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(reqAvecToken);
  }
  return next(req);
};
