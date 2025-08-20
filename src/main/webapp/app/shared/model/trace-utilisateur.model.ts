import { Moment } from 'moment';
import { Structure } from './structure.model';
import { Role } from './role.model';
import { Personne } from './personne.model';
import { UserDTO } from './userDTO.model';

export interface ITraceUtilisateur {
    id?: number;
    userId?: number;
    user?: UserDTO;
    personneId?: number;
    personne?: Personne;
    structureId?: number;
    structure?: Structure;
    roleId?: number;
    role?: Role;
    action?: string;
    tableName?: string;
    userInsert?: number;
    dateInsert?: Moment;
    dateLastUpdate?: Moment;
}

export class TraceUtilisateur implements ITraceUtilisateur {
    constructor(
        public id?: number,
        public userId?: number,
        public user?: UserDTO,
        public personneId?: number,
        public personne?: Personne,
        public structureId?: number,
        public structure?: Structure,
        public roleId?: number,
        public role?: Role,
        public action?: string,
        public tableName?: string,
        public userInsert?: number,
        public dateInsert?: Moment,
        public dateLastUpdate?: Moment
    ) {}
}
