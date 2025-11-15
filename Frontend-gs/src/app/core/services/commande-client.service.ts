import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LigneCommandeClientDto } from '../../models/ligne-commande-client.models';

export interface CommandeClientDto {
  id?: number;
  code?: string;
  dateCommande?: string;
  etatCommande?: string;
  client?: { id?: number; nom?: string; prenom?: string };
  idEntreprise?: number;
}

@Injectable({ providedIn: 'root' })
export class CommandeClientService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiBaseUrl}${environment.apiRoot}/commandesclients`;

  save(dto: CommandeClientDto): Observable<CommandeClientDto> {
    return this.http.post<CommandeClientDto>(`${this.baseUrl}/create`, dto);
  }

  findAll(): Observable<CommandeClientDto[]> {
    return this.http.get<CommandeClientDto[]>(`${this.baseUrl}/all`);
  }

  findById(id: number): Observable<CommandeClientDto> {
    return this.http.get<CommandeClientDto>(`${this.baseUrl}/${id}`);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/delete/${id}`);
  }

   // Patch operations
   updateEtatCommande(idCommande: number, etatCommande: 'EN_PREPARATION' | 'VALIDEE' | 'LIVREE'): Observable<CommandeClientDto> {
     return this.http.patch<CommandeClientDto>(`${this.baseUrl}/update/etat/${idCommande}/${etatCommande}`, {});
   }

   updateQuantite(idCommande: number, idLigneCommande: number, quantite: number): Observable<CommandeClientDto> {
     return this.http.patch<CommandeClientDto>(`${this.baseUrl}/update/quantite/${idCommande}/${idLigneCommande}/${quantite}`, {});
   }

   updateClient(idCommande: number, idClient: number): Observable<CommandeClientDto> {
     return this.http.patch<CommandeClientDto>(`${this.baseUrl}/update/client/${idCommande}/${idClient}`, {});
   }

   updateArticle(idCommande: number, idLigneCommande: number, idArticle: number): Observable<CommandeClientDto> {
     return this.http.patch<CommandeClientDto>(`${this.baseUrl}/update/article/${idCommande}/${idLigneCommande}/${idArticle}`, {});
   }

   deleteArticle(idCommande: number, idLigneCommande: number): Observable<CommandeClientDto> {
     return this.http.delete<CommandeClientDto>(`${this.baseUrl}/delete/article/${idCommande}/${idLigneCommande}`);
   }

   lignes(idCommande: number): Observable<LigneCommandeClientDto[]> {
     return this.http.get<LigneCommandeClientDto[]>(`${this.baseUrl}/lignesCommande/${idCommande}`);
   }
}
