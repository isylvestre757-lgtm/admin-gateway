import { IFonctionnalite } from 'app/shared/model//fonctionnalite.model';
import { ICategorie } from './categorie.model';

export interface IAction {
    id?: number;
    code?: string;
    libelle?: string;
    description?: string;
    fonctionnalite?: IFonctionnalite;
    categorie?: ICategorie;
}

export class Action implements IAction {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public description?: string,
        public fonctionnalite?: IFonctionnalite,
        public categorie?: ICategorie
    ) {}
}
