export interface ITypeBilletage {
    id?: number;
    code?: string;
    libelle?: string;
}

export class TypeBilletage implements ITypeBilletage {
    constructor(public id?: number, public code?: string, public libelle?: string) {}
}
