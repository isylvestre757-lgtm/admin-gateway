import { ICategorie } from 'app/shared/model/categorie.model';

export interface IProduit {
    id?: number;
    estIdentifiable?: boolean;
    categorie?: ICategorie;
    libelle?: string;
    code?: string;
    qte?: number;
}

export class Produit implements IProduit {
    constructor(
        public id?: number,
        public estIdentifiable?: boolean,
        public code?: string,
        public libelle?: string,
        public categorie?: ICategorie,
        public qte?: number
    ) {
        this.estIdentifiable = this.estIdentifiable || false;
    }
}
