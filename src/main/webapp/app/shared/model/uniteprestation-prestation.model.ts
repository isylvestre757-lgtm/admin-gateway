import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';
import { IPrestation } from 'app/shared/model/prestation.model';

export interface IUniteprestationPrestation {
    id?: number;
    uniteprestation?: IUnitePrestation;
    prestation?: IPrestation;
}

export class UniteprestationPrestation implements IUniteprestationPrestation {
    constructor(public id?: number, public uniteprestation?: IUnitePrestation, public prestation?: IPrestation) {}
}
