import { ITypeService } from 'app/shared/model/type-service.model';

export interface IService {
    id?: number;
    code?: string;
    libelle?: string;
    typeService?: ITypeService;
}

export class Service implements IService {
    constructor(public id?: number, public code?: string, public libelle?: string, public typeService?: ITypeService) {}
}
