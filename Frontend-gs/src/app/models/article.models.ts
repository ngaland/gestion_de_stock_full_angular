export interface ArticleDto {
  id?: number;
  codeArticle?: string;
  designation?: string;
  prixUnitaireHt?: number;
  tauxTva?: number;
  prixUnitaireTtc?: number;
  photo?: string;
  idEntreprise?: number;
  category?: {
    id?: number;
    code?: string;
    designation?: string;
    idEntreprise?: number;
  };
}
