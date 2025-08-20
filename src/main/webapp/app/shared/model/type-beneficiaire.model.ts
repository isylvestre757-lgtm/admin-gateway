import { IStructure } from './structure.model';

export interface ITypeBeneficiaire {
    id?: number;
    code?: string;
    libelle?: string;
    structure?: IStructure;
    tauxCotisation?: number;
    partBeneficaire?: number;
    partGeneral?: number;
    partEtat?: number;
}

export class TypeBeneficiaire implements ITypeBeneficiaire {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public structure?: IStructure,
        public tauxCotisation?: number,
        public partBeneficaire?: number,
        public partGeneral?: number,
        public partEtat?: number
    ) {}
}
