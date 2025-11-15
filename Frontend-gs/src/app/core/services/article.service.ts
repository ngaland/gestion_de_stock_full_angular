import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ArticleDto } from '../../models/article.models';
import { LigneVenteDto } from '../../models/ligne-vente.models';
import { LigneCommandeClientDto } from '../../models/ligne-commande-client.models';
import { LigneCommandeFournisseurDto } from '../../models/ligne-commande-fournisseur.models';

@Injectable({ providedIn: 'root' })
export class ArticleService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}${environment.apiRoot}`;

  findAll(): Observable<ArticleDto[]> {
    return this.http.get<ArticleDto[]>(`${this.baseUrl}/articles/all`);
  }

  save(dto: ArticleDto): Observable<ArticleDto> {
    return this.http.post<ArticleDto>(`${this.baseUrl}/articles/create`, dto);
  }

  findById(id: number): Observable<ArticleDto> {
    return this.http.get<ArticleDto>(`${this.baseUrl}/articles/${id}`);
  }

  findByCode(code: string): Observable<ArticleDto> {
    return this.http.get<ArticleDto>(`${this.baseUrl}/articles/filter/${code}`);
  }

  findAllByCategory(idCategory: number): Observable<ArticleDto[]> {
    return this.http.get<ArticleDto[]>(`${this.baseUrl}/articles/filter/category/${idCategory}`);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/articles/delete/${id}`);
  }

  historiqueVentes(idArticle: number): Observable<LigneVenteDto[]> {
    return this.http.get<LigneVenteDto[]>(`${this.baseUrl}/articles/historique/vente/${idArticle}`);
  }

  historiqueCommandeClient(idArticle: number): Observable<LigneCommandeClientDto[]> {
    return this.http.get<LigneCommandeClientDto[]>(`${this.baseUrl}/articles/historique/commandeclient/${idArticle}`);
  }

  historiqueCommandeFournisseur(idArticle: number): Observable<LigneCommandeFournisseurDto[]> {
    return this.http.get<LigneCommandeFournisseurDto[]>(`${this.baseUrl}/articles/historique/commandefournisseur/${idArticle}`);
  }
}
