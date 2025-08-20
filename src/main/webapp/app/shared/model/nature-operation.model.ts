import { ICompte } from 'app/shared/model/compte.model';
import { ITypePlanComptable } from './type-plan-comptable.model';
import { ITypeMoyenPaiement } from './type-moyen-paiement.model';
import { ICategorieOperation } from './categorie-operation.model';

export const enum SensNatureOperation {
    ENTREE = 'ENTREE',
    SORTIE = 'SORTIE'
}
export interface INatureOperation {
    id?: number;
    code?: string;
    libelle?: string;
    sens?: SensNatureOperation;
    comptePrincipal?: ICompte;
    compteSecondaire?: ICompte;
    typePlanComptable?: ITypePlanComptable;
    typeMoyenPaiement?: ITypeMoyenPaiement;
    categorieOperation?: ICategorieOperation;
}

export class NatureOperation implements INatureOperation {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public sens?: SensNatureOperation,
        public comptePrincipal?: ICompte,
        public compteSecondaire?: ICompte,
        public typePlanComptable?: ITypePlanComptable,
        public typeMoyenPaiement?: ITypeMoyenPaiement,
        public categorieOperation?: ICategorieOperation
    ) {}
}
