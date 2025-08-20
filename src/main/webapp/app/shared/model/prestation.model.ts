export interface IPrestation {
    id?: number;
    code?: string;
    libelle?: string;
}

export class Prestation implements IPrestation {
    constructor(public id?: number, public code?: string, public libelle?: string) {}
}
