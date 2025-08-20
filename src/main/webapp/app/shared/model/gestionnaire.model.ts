import { ITypeStructure } from 'app/shared/model//type-structure.model';

export interface IGestionnaire {
    id?: number;
    code?: string;
    libelle?: string;
    type?: ITypeStructure;
}

export class Gestionnaire implements IGestionnaire {
    constructor(public id?: number, public code?: string, public libelle?: string, public type?: ITypeStructure) {}
}
