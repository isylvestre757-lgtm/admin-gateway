import { IUnitePrestation } from './unite-prestation.model';
import { IMedicament } from './medicament.model';
import { IPrestation } from './prestation.model';

export interface IUnitePrestationsMedicaments {
    unite?: IUnitePrestation;
    //medicaments?: IMedicament[];
    prestations?: IPrestation[];
}

export class UnitePrestationsMedicaments implements IUnitePrestationsMedicaments {
    constructor(
        public unite?: IUnitePrestation,
        //public medicaments?: IMedicament[],
        public prestations?: IPrestation[]
    ) {}
}
