import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ChangePasswordDto {
  id: number;
  motDePasse: string;
  confirmMotDePasse: string;
}

export interface UtilisateurDtoMin {
  id?: number;
  email?: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}${environment.apiRoot}/utilisateurs`;

  changePassword(dto: ChangePasswordDto): Observable<any> {
    return this.http.post(`${this.baseUrl}/update/password`, dto);
  }

  findByEmail(email: string): Observable<UtilisateurDtoMin> {
    return this.http.get<UtilisateurDtoMin>(`${this.baseUrl}/find/${encodeURIComponent(email)}`);
  }
}
