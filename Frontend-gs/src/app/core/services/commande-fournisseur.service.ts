import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LigneCommandeFournisseurDto } from '../../models/ligne-commande-fournisseur.models';

export interface CommandeFournisseurDto {
  id?: number;
  code?: string;
  dateCommande?: string;
  etatCommande?: string;
  fournisseur?: { id?: number; nom?: string; prenom?: string };
  idEntreprise?: number;
}

@Injectable({ providedIn: 'root' })
export class CommandeFournisseurService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}${environment.apiRoot}/commandesfournisseurs`;

  save(dto: CommandeFournisseurDto): Observable<CommandeFournisseurDto> {
    return this.http.post<CommandeFournisseurDto>(`${this.baseUrl}/create`, dto);
  }

  findAll(): Observable<CommandeFournisseurDto[]> {
    return this.http.get<CommandeFournisseurDto[]>(`${this.baseUrl}/all`);
  }

  findById(id: number): Observable<CommandeFournisseurDto> {
    return this.http.get<CommandeFournisseurDto>(`${this.baseUrl}/${id}`);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete/${id}`);
  }

  // Patch operations
  updateEtatCommande(idCommande: number, etatCommande: 'EN_PREPARATION' | 'VALIDEE' | 'LIVREE'): Observable<CommandeFournisseurDto> {
    return this.http.patch<CommandeFournisseurDto>(`${this.baseUrl}/update/etat/${idCommande}/${etatCommande}`, {});
  }

  updateQuantite(idCommande: number, idLigneCommande: number, quantite: number): Observable<CommandeFournisseurDto> {
    return this.http.patch<CommandeFournisseurDto>(`${this.baseUrl}/update/quantite/${idCommande}/${idLigneCommande}/${quantite}`, {});
  }

  updateFournisseur(idCommande: number, idFournisseur: number): Observable<CommandeFournisseurDto> {
    return this.http.patch<CommandeFournisseurDto>(`${this.baseUrl}/update/fournisseur/${idCommande}/${idFournisseur}`, {});
  }

  updateArticle(idCommande: number, idLigneCommande: number, idArticle: number): Observable<CommandeFournisseurDto> {
    return this.http.patch<CommandeFournisseurDto>(`${this.baseUrl}/update/article/${idCommande}/${idLigneCommande}/${idArticle}`, {});
  }

  deleteArticle(idCommande: number, idLigneCommande: number): Observable<CommandeFournisseurDto> {
    return this.http.delete<CommandeFournisseurDto>(`${this.baseUrl}/delete/article/${idCommande}/${idLigneCommande}`);
  }

  lignes(idCommande: number): Observable<LigneCommandeFournisseurDto[]> {
    return this.http.get<LigneCommandeFournisseurDto[]>(`${this.baseUrl}/lignesCommande/${idCommande}`);
  }
}
