import { IPrestataire } from 'app/shared/model/prestataire.model';

export interface IPointFacturation {
    id?: number;
    code?: string;
    libelle?: string;
    prestataire?: IPrestataire;
}

export class PointFacturation implements IPointFacturation {
    constructor(public id?: number, public code?: string, public libelle?: string, public prestataire?: IPrestataire) {}
}
