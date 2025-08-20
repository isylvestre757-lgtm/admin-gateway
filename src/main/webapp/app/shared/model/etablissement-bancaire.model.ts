import { ILocalite } from './localite.model';

export interface IEtablissementBancaire {
    id?: number;
    sigle?: string;
    libelle?: string;
    adresse?: string;
    telephone?: string;
    regionId?: number;
    departementId?: number;
    communeId?: number;
}

export class EtablissementBancaire implements IEtablissementBancaire {
    constructor(
        public id?: number,
        public sigle?: string,
        public libelle?: string,
        public adresse?: string,
        public telephone?: string,
        public regionId?: number,
        public departementId?: number,
        public communeId?: number
    ) {}
}
