import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { TypeLocalite } from './type-localite.model';
import { ILocalite } from './localite.model';
import { UserDTO } from './userDTO.model';
import { IDistrict } from './district.model';

export interface IStructure {
    id?: number;
    code?: string;
    libelle?: string;
    adresse?: string;
    telephone?: string;
    email?: string;
    champIntervention?: TypeLocalite;
    region?: ILocalite;
    departement?: ILocalite;
    commune?: ILocalite;
    type?: ITypeStructure;
    typeStructureGererCode?: string;
    userInfos?: UserDTO;
    horaire?: string;
    siteWeb?: string;
    sigle?: string;
    fax?: string;
    longitude?: number;
    latitude?: number;
    contactNom?: string;
    contactTelephone?: string;
    contactEmail?: string;
    district?: IDistrict;
}

export class Structure implements IStructure {
    constructor(
        public id?: number,
        public code?: string,
        public libelle?: string,
        public adresse?: string,
        public telephone?: string,
        public email?: string,
        public champIntervention?: TypeLocalite,
        public region?: ILocalite,
        public departement?: ILocalite,
        public commune?: ILocalite,
        public type?: ITypeStructure,
        public typeStructureGererCode?: string,
        public userInfos?: UserDTO,
        public horaire?: string,
        public siteWeb?: string,
        public sigle?: string,
        public fax?: string,
        public longitude?: number,
        public latitude?: number,
        public contactNom?: string,
        public contactTelephone?: string,
        public contactEmail?: string,
        public district?: IDistrict
    ) {}
}
