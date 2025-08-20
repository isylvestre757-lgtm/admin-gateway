import { Moment } from 'moment';
//import { ILocalite } from 'app/shared/model/localite.model';
import { ITypeLocalite } from 'app/shared/model/type-localite.model';
import { TableValeur } from './table-valeur.model';

export interface ILocalite {
    id?: number;
    code?: string;
    libelle?: string;
    niveau?: number;
    insertDate?: Moment;
    updateDate?: Moment;
    insertUserId?: number;
    updateUserId?: number;
    version?: number;
    ordre?: number;
    estParDefaut?: boolean;
    localiteRattachement?: ILocalite;
    pays?: TableValeur;
    type?: ITypeLocalite;
}

export class Localite implements ILocalite {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public niveau?: number,
        public insertDate?: Moment,
        public updateDate?: Moment,
        public insertUserId?: number,
        public updateUserId?: number,
        public version?: number,
        public ordre?: number,
        public estParDefaut?: boolean,
        public localiteRattachement?: ILocalite,
        public pays?: TableValeur,
        public type?: ITypeLocalite
    ) {
        this.estParDefaut = this.estParDefaut || false;
    }
}
