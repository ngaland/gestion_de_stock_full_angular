export interface LigneCommandeFournisseurDto {
  id?: number;
  article?: { id?: number; codeArticle?: string; designation?: string };
  quantite?: number;
  prixUnitaire?: number;
  idEntreprise?: number;
}
