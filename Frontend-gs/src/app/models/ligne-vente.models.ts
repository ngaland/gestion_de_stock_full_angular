export interface LigneVenteDto {
  id?: number;
  vente?: { id?: number; code?: string };
  article?: { id?: number; codeArticle?: string; designation?: string };
  quantite?: number;
  prixUnitaire?: number;
  idEntreprise?: number;
}
