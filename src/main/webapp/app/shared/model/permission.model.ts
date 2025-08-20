import { IRole } from 'app/shared/model//role.model';
import { IAction } from 'app/shared/model//action.model';

export interface IPermission {
    id?: number;
    statut?: boolean;
    role?: IRole;
    action?: IAction;
}

export class Permission implements IPermission {
    constructor(public id?: number, public statut?: boolean, public role?: IRole, public action?: IAction) {
        this.statut = this.statut || false;
    }
}
