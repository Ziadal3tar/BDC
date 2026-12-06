import { HttpClient, HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, tap, throwError } from 'rxjs';
import { Admin, MessageResult } from './api.models';

const storageKey = 'bdc.adminSession';
interface LoginResult { token: string; expiresAt: string; adminName: string; }

@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/user';

  get token() {
    try {
      const session: LoginResult | null = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null');
      return session && Date.parse(session.expiresAt) > Date.now() ? session.token : null;
    } catch { return null; }
  }

  clearSession() { sessionStorage.removeItem(storageKey); }

  logIn(data: { adminName: string; adminPassword: string }) {
    return this.http.post<LoginResult>(`${this.baseUrl}/logIn`, data)
      .pipe(tap(session => sessionStorage.setItem(storageKey, JSON.stringify(session))));
  }

  checkSession() { return this.http.get<{ adminName: string }>(`${this.baseUrl}/session`); }
  signOut() { return this.http.delete<void>(`${this.baseUrl}/session`); }

  addAdmin(data: { adminName: string; adminPassword: string }) {
    return this.http.post<MessageResult>(`${this.baseUrl}/addUser`, data);
  }

  removeAdmin(id: string) { return this.http.delete<MessageResult>(`${this.baseUrl}/removeUser/${id}`); }
  allAdmins() { return this.http.get<{ allUser: Admin[] }>(`${this.baseUrl}/allUser`); }
}

export const sessionInterceptor: HttpInterceptorFn = (request, next) => {
  const admin = inject(AdminService);
  const token = request.url.startsWith('/api/') && !request.url.endsWith('/logIn') ? admin.token : null;
  if (!token) return next(request);

  return next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401 && admin.token === token) admin.clearSession();
      return throwError(() => error);
    })
  );
};
