export interface ICompteTreeTable {
    compteId?: number;
    classeCompte?: string;
    typeCompte?: string;
    numero?: string;
    libelle?: string;
    feuille?: boolean;
    compteAffilie?: string;
    compteAffilieId?: number;
}

export class CompteTreeTable implements ICompteTreeTable {
    constructor(
        public compteId?: number,
        public classeCompte?: string,
        public typeCompte?: string,
        public numero?: string,
        public libelle?: string,
        public feuille?: boolean,
        public compteAffilie?: string,
        public compteAffilieId?: number
    ) {}
}
