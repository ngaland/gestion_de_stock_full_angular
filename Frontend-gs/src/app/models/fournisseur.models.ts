export interface FournisseurDto {
  id?: number;
  nom?: string;
  prenom?: string;
  adresse?: {
    adresse1?: string;
    adresse2?: string;
    ville?: string;
    codePostale?: string;
    pays?: string;
  };
  photo?: string;
  mail?: string;
  numTel?: string;
  idEntreprise?: number;
}
