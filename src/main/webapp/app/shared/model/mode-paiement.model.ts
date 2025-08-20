import { IPartenaireCtm } from 'app/shared/model//partenaire-ctm.model';

export interface IModePaiement {
    id?: number;
    code?: string;
    name?: string;
    parametres?: string;
    partenaire?: IPartenaireCtm;
}

export class ModePaiement implements IModePaiement {
    constructor(
        public id?: number,
        public code?: string,
        public name?: string,
        public parametres?: string,
        public partenaire?: IPartenaireCtm
    ) {}
}
