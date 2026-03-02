import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isAuthenticatedSignal = signal<boolean>(false);
  
  isAuthenticated = this.isAuthenticatedSignal.asReadonly();

  constructor(private router: Router) {
    // Check localStorage for saved auth state
    const savedAuth = localStorage.getItem('mt_auth');
    if (savedAuth === 'true') {
      this.isAuthenticatedSignal.set(true);
    }
  }

  login(email: string, password: string): boolean {
    // Mock authentication - always successful
    this.isAuthenticatedSignal.set(true);
    localStorage.setItem('mt_auth', 'true');
    return true;
  }

  register(data: any): boolean {
    // Mock registration - always successful
    this.isAuthenticatedSignal.set(true);
    localStorage.setItem('mt_auth', 'true');
    return true;
  }

  logout(): void {
    this.isAuthenticatedSignal.set(false);
    localStorage.removeItem('mt_auth');
    this.router.navigate(['/auth/login']);
  }

  resetPassword(email: string): boolean {
    // Mock password reset
    return true;
  }
}
