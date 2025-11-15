import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

// Usage: route.data = { roles: ['ADMIN', 'MANAGER'] }
export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const required: string[] = (route.data?.['roles'] as string[]) || [];
  if (!required.length) return true;
  const userRoles = auth.getRoles();
  const allowed = required.some(r => userRoles.includes(r));
  if (!allowed) {
    router.navigate(['/dashboard']);
    return false;
  }
  return true;
};
