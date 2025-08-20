import { IProduit } from 'app/shared/model/produit.model';
import { IPrestation } from './prestation.model';

export interface IPrestationProduit {
    id?: number;
    quantite?: number;
    prestationId?: number;
    prestation?: IPrestation;
    produit?: IProduit;
}

export class PrestationProduit implements IPrestationProduit {
    constructor(
        public id?: number,
        public quantite?: number,
        public prestationId?: number,
        public prestation?: IPrestation,
        public produit?: IProduit
    ) {}
}
