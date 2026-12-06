import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { catchError, map, of } from 'rxjs';
import { AdminService } from './admin.service';

export const loginGuard: CanActivateFn = route => {
  const router = inject(Router);
  const admin = inject(AdminService);
  if (!admin.token) return router.createUrlTree(['/admin']);
  return admin.checkSession().pipe(
    map(({ adminName }) => route.paramMap.get('adminName') === adminName || router.createUrlTree(['/admin', adminName])),
    catchError(() => of(router.createUrlTree(['/admin'])))
  );
};
