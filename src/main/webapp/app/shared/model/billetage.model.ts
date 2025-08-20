import { ITypeBilletage } from 'app/shared/model/type-billetage.model';

export interface IBilletage {
    id?: number;
    code?: string;
    libelle?: string;
    typeBilletage?: ITypeBilletage;
    nbrebilletage?: number;
    isChecked?: boolean;
}

export class Billetage implements IBilletage {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public typeBilletage?: ITypeBilletage,
        public nbrebilletage?: number,
        public isChecked?: boolean
    ) {}
}
