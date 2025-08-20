import { INatureOperation } from 'app/shared/model/nature-operation.model';
import { ICompteSchema } from 'app/shared/model/compte-schema.model';

export interface ISchemaComptable {
    id?: number;
    mouvement?: string;
    natureOperation?: INatureOperation;
    compteSchema?: ICompteSchema;
    ordre?: number;
}

export class SchemaComptable implements ISchemaComptable {
    constructor(
        public id?: number,
        public mouvement?: string,
        public natureOperation?: INatureOperation,
        public compteSchema?: ICompteSchema,
        public ordre?: number
    ) {}
}
