import { ITypeStructure } from './type-structure.model';

export interface IRole {
    id?: number;
    code?: string;
    libelle?: string;
    description?: string;
    typeStructureId?: ITypeStructure; //UNIQUEMENT POUR RECUPERATION TYPE_STRUCTURE
}

export class Role implements IRole {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public description?: string,
        public typeStructureId?: ITypeStructure
    ) {}
}
