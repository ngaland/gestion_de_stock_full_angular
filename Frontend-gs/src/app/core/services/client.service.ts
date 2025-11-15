import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ClientDto } from '../../models/client.models';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}${environment.apiRoot}/clients`;

  save(dto: ClientDto): Observable<ClientDto> {
    return this.http.post<ClientDto>(`${this.baseUrl}/create`, dto);
  }

  findAll(): Observable<ClientDto[]> {
    return this.http.get<ClientDto[]>(`${this.baseUrl}/all`);
  }

  findById(id: number): Observable<ClientDto> {
    return this.http.get<ClientDto>(`${this.baseUrl}/${id}`);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete/${id}`);
  }
}
