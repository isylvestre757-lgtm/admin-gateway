import { Moment } from 'moment';
import { IPrestataire } from '../prestataire.model';

export const enum EtatSpecialite {
    ACTIF = 'ACTIF',
    DESACTIF = 'DESACTIF',
    SUPPRIME = 'SUPPRIME'
}

export interface ISpecialite {
    id?: number;
    code?: string;
    libelle?: string;
    etat?: EtatSpecialite;
    dateCreation?: Moment;
    idUserInsert?: number;
    dateLastUpdate?: Moment;
    idLastUserUpdate?: number;
    dateDelete?: Moment;
    idLastUserDelete?: number;
    prestataireSpecialites?: IPrestataire[];
    isChecked?: boolean | null;
}

export class Specialite implements ISpecialite {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public etat?: EtatSpecialite,
        public dateCreation?: Moment,
        public idUserInsert?: number,
        public dateLastUpdate?: Moment,
        public idLastUserUpdate?: number,
        public dateDelete?: Moment,
        public idLastUserDelete?: number,
        public prestataireSpecialites?: IPrestataire[],
        public isChecked?: boolean | null
    ) {}
}
