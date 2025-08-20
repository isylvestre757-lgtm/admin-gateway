export interface ICategorieOperation {
    id?: number;
    code?: string;
    libelle?: string;
}

export class CategorieOperation implements ICategorieOperation {
    constructor(public id?: number, public code?: string, public libelle?: string) {}
}
