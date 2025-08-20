import { IAppli } from 'app/shared/model//appli.model';

export interface IModule {
    id?: number;
    code?: string;
    libelle?: string;
    description?: string;
    ordre?: number;
    appli?: IAppli;
}

export class Module implements IModule {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public description?: string,
        public ordre?: number,
        public appli?: IAppli
    ) {}
}
