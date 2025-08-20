import { IModule } from 'app/shared/model//module.model';

export interface IFonctionnalite {
    id?: number;
    code?: string;
    libelle?: string;
    description?: string;
    ordre?: number;
    module?: IModule;
    active?: boolean;
    icon?: string;
    routerLink?: string;
}

export class Fonctionnalite implements IFonctionnalite {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public description?: string,
        public ordre?: number,
        public module?: IModule,
        public active?: boolean,
        public icon?: string,
        public routerLink?: string
    ) {}
}
