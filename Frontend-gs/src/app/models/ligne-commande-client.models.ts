export interface LigneCommandeClientDto {
  id?: number;
  article?: { id?: number; codeArticle?: string; designation?: string };
  quantite?: number;
  prixUnitaire?: number;
  idEntreprise?: number;
}
