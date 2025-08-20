import { Moment } from 'moment';
import { ILocalite } from 'app/shared/model/localite.model';
import { ITableValeur } from 'app/shared/model/table-valeur.model';

export interface IPopulation {
    id?: number;
    dateInsert?: Moment;
    dateUpdate?: Moment;
    userInsert?: number;
    userUpdate?: number;
    version?: number;
    nbHomme?: number;
    nbFemme?: number;
    nbTotal?: number;
    populCible?: number;
    anneeRecensement?: number;
    localite?: ILocalite;
    zoneGeographique?: ITableValeur;
}

export class Population implements IPopulation {
    constructor(
        public id?: number,
        public dateInsert?: Moment,
        public dateUpdate?: Moment,
        public userInsert?: number,
        public userUpdate?: number,
        public version?: number,
        public nbHomme?: number,
        public nbFemme?: number,
        public nbTotal?: number,
        public populCible?: number,
        public anneeRecensement?: number,
        public localite?: ILocalite,
        public zoneGeographique?: ITableValeur
    ) {}
}
