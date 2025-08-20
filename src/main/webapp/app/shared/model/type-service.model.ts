export const enum Categorie {
    MEDICAMENT = 'MEDICAMENT',
    PRESTATION = 'PRESTATION'
}

export interface ITypeService {
    id?: number;
    code?: string;
    libelle?: string;
    categorie?: Categorie;
}

export class TypeService implements ITypeService {
    constructor(public id?: number, public code?: string, public libelle?: string, public categorie?: Categorie) {}
}
