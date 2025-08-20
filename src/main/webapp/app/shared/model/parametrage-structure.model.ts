import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { IStructure } from 'app/shared/model/structure.model';

export interface IParametrageStructure {
    id?: number;
    valeur?: string;
    tableValeur?: ITableValeur;
    // structure?: IStructure;
    structure?: number;
}

export class ParametrageStructure implements IParametrageStructure {
    constructor(public id?: number, public valeur?: string, public tableValeur?: ITableValeur, public structure?: number) {}
}
