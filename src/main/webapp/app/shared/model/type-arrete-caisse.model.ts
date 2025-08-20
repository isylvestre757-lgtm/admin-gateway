export interface ITypeArreteCaisse {
    id?: number;
    code?: string;
    libelle?: string;
}

export class TypeArreteCaisse implements ITypeArreteCaisse {
    constructor(public id?: number, public code?: string, public libelle?: string) {}
}
