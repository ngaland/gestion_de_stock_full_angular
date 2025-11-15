import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PhotoService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}${environment.apiRoot}`;

  upload(context: string, id: number, file: File, title: string): Observable<any> {
    const form = new FormData();
    form.append('file', file);
    return this.http.post(`${this.baseUrl}/save/${id}/${encodeURIComponent(title)}/${encodeURIComponent(context)}`, form);
  }
}
