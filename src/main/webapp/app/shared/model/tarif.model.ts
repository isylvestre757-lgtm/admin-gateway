import { IPrestataire } from 'app/shared/model/prestataire.model';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { ITarif } from 'app/shared/model/tarif.model';
import { IPrestation } from './prestation.model';

export interface ITarif {
    id?: number;
    tarifMin?: number;
    tarifMax?: number;
    estFixe?: boolean;
    estUnitaire?: boolean;
    prestataire?: IPrestataire;
    typePrestataire?: ITypePrestataire;
    tarif?: ITarif;
    prestation?: IPrestation;
}

export class Tarif implements ITarif {
    constructor(
        public id?: number,
        public tarifMin?: number,
        public tarifMax?: number,
        public estFixe?: boolean,
        public estUnitaire?: boolean,
        public prestataire?: IPrestataire,
        public typePrestataire?: ITypePrestataire,
        public tarif?: ITarif,
        public prestation?: IPrestation
    ) {
        this.estFixe = this.estFixe || false;
        this.estUnitaire = this.estUnitaire || false;
    }
}
