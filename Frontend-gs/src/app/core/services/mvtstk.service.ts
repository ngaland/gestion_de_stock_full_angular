import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface MvtStkDto {
  id?: number;
  dateMvt?: string;
  quantite?: number;
  article?: { id?: number };
  typeMvt?: 'ENTREE' | 'SORTIE' | 'CORRECTION_POS' | 'CORRECTION_NEG' | string;
  sourceMvt?: string;
  idEntreprise?: number;
}

@Injectable({ providedIn: 'root' })
export class MvtStkService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}${environment.apiRoot}/mvtstk`;

  stockReelArticle(idArticle: number): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/stockreel/${idArticle}`);
  }

  mvtStkArticle(idArticle: number): Observable<MvtStkDto[]> {
    return this.http.get<MvtStkDto[]>(`${this.baseUrl}/filter/article/${idArticle}`);
  }

  entree(dto: MvtStkDto): Observable<MvtStkDto> {
    return this.http.post<MvtStkDto>(`${this.baseUrl}/entree`, dto);
  }

  sortie(dto: MvtStkDto): Observable<MvtStkDto> {
    return this.http.post<MvtStkDto>(`${this.baseUrl}/sortie`, dto);
  }

  correctionPos(dto: MvtStkDto): Observable<MvtStkDto> {
    return this.http.post<MvtStkDto>(`${this.baseUrl}/correctionpos`, dto);
  }

  correctionNeg(dto: MvtStkDto): Observable<MvtStkDto> {
    return this.http.post<MvtStkDto>(`${this.baseUrl}/correctionneg`, dto);
  }
}
