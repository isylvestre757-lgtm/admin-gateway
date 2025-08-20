import { Moment } from 'moment';

export const enum EtatSpecialite {
    ACTIF = 'ACTIF',
    DESACTIF = 'DESACTIF',
    SUPPRIME = 'SUPPRIME'
}

export interface ISpecialitePrestataire {
    id?: number;
    etat?: EtatSpecialite;
    dateCreation?: Moment;
    idUserInsert?: number;
    dateLastUpdate?: Moment;
    idLastUserUpdate?: number;
    specialiteId?: number;
    prestataireId?: number;
}

export class SpecialitePrestataire implements ISpecialitePrestataire {
    constructor(
        public id?: number,
        public etat?: EtatSpecialite,
        public dateCreation?: Moment,
        public idUserInsert?: number,
        public dateLastUpdate?: Moment,
        public idLastUserUpdate?: number,
        public specialiteId?: number,
        public prestataireId?: number
    ) {}
}
