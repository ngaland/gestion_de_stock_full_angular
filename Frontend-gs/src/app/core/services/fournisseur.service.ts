import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { FournisseurDto } from '../../models/fournisseur.models';

@Injectable({ providedIn: 'root' })
export class FournisseurService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}${environment.apiRoot}/fournisseurs`;

  save(dto: FournisseurDto): Observable<FournisseurDto> {
    return this.http.post<FournisseurDto>(`${this.baseUrl}/create`, dto);
  }

  findAll(): Observable<FournisseurDto[]> {
    return this.http.get<FournisseurDto[]>(`${this.baseUrl}/all`);
  }

  findById(id: number): Observable<FournisseurDto> {
    return this.http.get<FournisseurDto>(`${this.baseUrl}/${id}`);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete/${id}`);
  }
}
