import { ApplicationConfig } from '@angular/core';
import { HttpInterceptorFn, provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, withHashLocation, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { sessionInterceptor } from './services/admin.service';

import { apiOrigin } from './api-origin';

const resolveApiOrigin: HttpInterceptorFn = (request, next) => {
  if (!apiOrigin || !request.url.startsWith('/api/')) return next(request);
  return next(request.clone({ url: apiOrigin + request.url }));
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withHashLocation(), withInMemoryScrolling({
      scrollPositionRestoration: 'enabled',
      anchorScrolling: 'enabled'
    })),
    provideHttpClient(withInterceptors([sessionInterceptor, resolveApiOrigin]))
  ]
};
