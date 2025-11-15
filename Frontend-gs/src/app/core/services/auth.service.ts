import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthenticationRequest, AuthenticationResponse } from '../../models/auth.models';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private baseUrl = environment.apiBaseUrl + environment.apiRoot;

  login(payload: AuthenticationRequest): Observable<AuthenticationResponse> {
    return this.http.post<AuthenticationResponse>(`${this.baseUrl}/auth/authenticate`, payload).pipe(
      tap(res => {
        if (res?.accessToken) {
          try { if (typeof localStorage !== 'undefined') localStorage.setItem('access_token', res.accessToken); } catch {}
        }
      })
    );
  }

  logout(): void {
    try { if (typeof localStorage !== 'undefined') localStorage.removeItem('access_token'); } catch {}
    this.router.navigate(['/']);
  }

  isAuthenticated(): boolean {
    try { if (typeof localStorage !== 'undefined') return !!localStorage.getItem('access_token'); } catch {}
    return false;
  }

  getToken(): string | null {
    try { if (typeof localStorage !== 'undefined') return localStorage.getItem('access_token'); } catch {}
    return null;
  }

  private decodeJwtPayload(token: string): any | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const json = typeof atob !== 'undefined' ? atob(payload) : Buffer.from(payload, 'base64').toString('utf-8');
      return JSON.parse(json);
    } catch {
      return null;
    }
  }

  getCurrentEmail(): string | null {
    const token = this.getToken();
    if (!token) return null;
    const payload = this.decodeJwtPayload(token);
    if (!payload) return null;
    return payload.email || payload.sub || payload.username || null;
  }

  getEntrepriseId(): number | null {
    const token = this.getToken();
    if (!token) return null;
    const payload = this.decodeJwtPayload(token);
    const raw = payload?.idEntreprise;
    if (raw == null) return null;
    const n = typeof raw === 'string' ? parseInt(raw, 10) : Number(raw);
    return Number.isFinite(n) ? n : null;
  }

  getRoles(): string[] {
    const token = this.getToken();
    if (!token) return [];
    const payload = this.decodeJwtPayload(token) || {};
    const val = (payload.roles ?? payload.authorities) as any;
    if (!val) return [];
    if (Array.isArray(val)) return val.map((x) => String(x));
    if (typeof val === 'string') return val.split(',').map((s) => s.trim()).filter(Boolean);
    return [];
  }
}
