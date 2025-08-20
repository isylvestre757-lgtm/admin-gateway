import { IPrestation } from 'app/shared/model/prestation.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

export interface IExclusionPrestation {
    id?: number;
    prestation?: IPrestation;
    typeAssureur?: ITypeStructure;
}

export class ExclusionPrestation implements IExclusionPrestation {
    constructor(public id?: number, public prestation?: IPrestation, public typeAssureur?: ITypeStructure) {}
}
