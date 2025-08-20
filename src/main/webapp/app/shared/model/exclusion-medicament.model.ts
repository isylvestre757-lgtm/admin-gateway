import { IMedicament } from 'app/shared/model/medicament.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

export interface IExclusionMedicament {
    id?: number;
    medicament?: IMedicament;
    typeAssureur?: ITypeStructure;
}

export class ExclusionMedicament implements IExclusionMedicament {
    constructor(public id?: number, public medicament?: IMedicament, public typeAssureur?: ITypeStructure) {}
}
