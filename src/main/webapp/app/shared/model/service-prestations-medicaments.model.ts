import { ITypeStructure } from 'app/shared/model//type-structure.model';
import { IServiceOffert } from './service-offert.model';
import { IMedicament } from './medicament.model';
import { IPrestation } from './prestation.model';

export interface IServicePrestationsMedicaments {
    service?: IServiceOffert;
    medicaments?: IMedicament[];
    prestations?: IPrestation[];
}

export class ServicePrestationsMedicaments implements IServicePrestationsMedicaments {
    constructor(public service?: IServiceOffert, public medicaments?: IMedicament[], public prestations?: IPrestation[]) {}
}
