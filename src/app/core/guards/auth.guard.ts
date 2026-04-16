import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const token    = localStorage.getItem('token');
    const userJson = localStorage.getItem('user');

    if (!token || !userJson) {
      this.router.navigate(['/auth/login']);
      return false;
    }

    // Role-based guard — usage: data: { role: 'Admin' }
    const expectedRole = route.data?.['role'];
    if (expectedRole) {
      const user = JSON.parse(userJson);
      // roleId 1 = Admin, roleId 2 = Customer
      const isAdmin = user.roleId === 1;
      if (expectedRole === 'Admin' && !isAdmin) {
        this.router.navigate(['/']);
        return false;
      }
    }

    return true;
  }
}