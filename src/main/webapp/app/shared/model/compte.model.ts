import { ICompte } from 'app/shared/model/compte.model';
import { IClasse } from 'app/shared/model/classe.model';
import { ITypeCompte } from 'app/shared/model/type-compte.model';
import { ITypePlanComptable } from './type-plan-comptable.model';
import { ICategorieCompte } from './categorie-compte.model';

export interface ICompte {
    id?: number;
    numero?: string;
    libelle?: string;
    feuille?: boolean;
    compteAffilie?: ICompte;
    classe?: IClasse;
    typeCompte?: ITypeCompte;
    typePlanComptable?: ITypePlanComptable;
    isChecked?: boolean;
    categorieCompte?: ICategorieCompte;
}

export class Compte implements ICompte {
    constructor(
        public id?: number,
        public numero?: string,
        public libelle?: string,
        public feuille?: boolean,
        public compteAffilie?: ICompte,
        public classe?: IClasse,
        public typeCompte?: ITypeCompte,
        public typePlanComptable?: ITypePlanComptable,
        public isChecked?: boolean,
        public categorieCompte?: ICategorieCompte
    ) {
        this.feuille = this.feuille || false;
    }
}
