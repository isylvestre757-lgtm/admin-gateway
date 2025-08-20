import { IPointFacturation } from './point-facturation.model';
import { ICategorie } from './categorie.model';

export class UserDTO {
    id?: number;
    login?: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    imageUrl?: string;
    activated?: boolean;
    langKey?: string;
    createdBy?: string;
    createdDate?: Date;
    lastModifiedBy?: string;
    lastModifiedDate?: Date;
    authorities?: [];
    password?: string;
    codeStructure?: string;
    structureId?: number;
    codeRole?: string;
    codeRoleMetier?: string;
    personneId?: number;
    pointFacturation?: IPointFacturation;
    categorieId?: number;
}
