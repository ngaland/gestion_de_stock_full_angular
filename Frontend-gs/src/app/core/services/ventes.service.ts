import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LigneVenteDto } from '../../models/ligne-vente.models';

export interface VentesDto {
  id?: number;
  code?: string;
  dateVente?: string;
  commentaire?: string;
  idEntreprise?: number;
  ligneVentes?: LigneVenteDto[];
}

@Injectable({ providedIn: 'root' })
export class VentesService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}${environment.apiRoot}/ventes`;

  findAll(): Observable<VentesDto[]> {
    return this.http.get<VentesDto[]>(`${this.baseUrl}/all`);
  }

  save(dto: VentesDto): Observable<VentesDto> {
    return this.http.post<VentesDto>(`${this.baseUrl}/create`, dto);
  }

  findById(id: number): Observable<VentesDto> {
    return this.http.get<VentesDto>(`${this.baseUrl}/${id}`);
  }

  findByCode(code: string): Observable<VentesDto> {
    return this.http.get<VentesDto>(`${this.baseUrl}/${encodeURIComponent(code)}`);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete/${id}`);
  }
}
