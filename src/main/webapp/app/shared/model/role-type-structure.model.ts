import { IRole } from 'app/shared/model/role.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';

export interface IRoleTypeStructure {
    id?: number;
    role?: IRole;
    typeStructure?: ITypeStructure;
}

export class RoleTypeStructure implements IRoleTypeStructure {
    constructor(public id?: number, public role?: IRole, public typeStructure?: ITypeStructure) {}
}
