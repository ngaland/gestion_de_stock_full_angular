import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { EntrepriseDto } from '../../models/entreprise.models';

@Injectable({ providedIn: 'root' })
export class EntrepriseService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBaseUrl + environment.apiRoot;

  save(dto: EntrepriseDto): Observable<EntrepriseDto> {
    return this.http.post<EntrepriseDto>(`${this.baseUrl}/entreprises/create`, dto);
  }
}
