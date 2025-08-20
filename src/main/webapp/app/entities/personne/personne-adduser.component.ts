import { Component, OnInit, SystemJsNgModuleLoader } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { JhiAlertService } from 'ng-jhipster';

import { IPersonne } from 'app/shared/model/personne.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { ICategorie } from 'app/shared/model/categorie.model';
import { StructureService } from 'app/entities/structure';
import { TypeStructureService } from 'app/entities/type-structure';
import { CategorieService } from 'app/entities/categorie';
import { PersonneService } from './personne.service';
import { Observable, from } from 'rxjs';
import { UserService, IUser, User, StateStorageService } from 'app/core';
import { UserDTO } from 'app/shared/model/userDTO.model';
import { userInfo } from 'os';
import { IRole } from 'app/shared/model/role.model';
import { RoleService } from '../role/role.service';
import { IUserInfos, UserInfos } from 'app/shared/dto/userInfos';
import { IPointFacturation } from 'app/shared/model/point-facturation.model';
import { PointFacturationService } from '../point-facturation';

@Component({
    selector: 'jhi-personne-adduser',
    templateUrl: './personne-adduser.component.html'
})
export class PersonneAddUserComponent implements OnInit {
    personne: IPersonne;
    isSaving: boolean;
    isUpdate: boolean;
    structures: IStructure[];
    structuresTypestructure: IStructure[];
    typestructures: ITypeStructure[];
    typestructuresCategorie: ITypeStructure[];
    categories: ICategorie[];
    authorities: any[];
    v_login: string;
    v_email: string;
    v_structure: IStructure;
    v_typestructure: number;
    v_categorie: number;
    v_role: string;
    user: UserDTO;
    nb_comptes: number;

    roles: IRole[];
    rolesTypestructure: IRole[];
    comptes: IUser[];

    currentAccount: User;
    users: User[];
    error: any;
    success: any;

    pointFacturations: IPointFacturation[];
    v_pointFacturation: IPointFacturation;

    findStr: IStructure;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected personneService: PersonneService,
        protected roleService: RoleService,
        protected structureService: StructureService,
        protected typestructureService: TypeStructureService,
        private stateStorageService: StateStorageService,
        protected categorieService: CategorieService,
        private userService: UserService,
        protected activatedRoute: ActivatedRoute,
        private router: Router,
        protected pointFacturationService: PointFacturationService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.isUpdate = false;
        this.currentAccount = new User();
        this.currentAccount.login = this.stateStorageService.getUserInfos().login;
        this.activatedRoute.data.subscribe(({ personne }) => {
            this.personne = personne;
        });

        this.structureService.queryAll().subscribe(
            (res: HttpResponse<IStructure[]>) => {
                this.structures = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.typestructureService.query().subscribe(
            (res: HttpResponse<ITypeStructure[]>) => {
                this.typestructures = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.categorieService.query().subscribe(
            (res: HttpResponse<ICategorie[]>) => {
                this.categories = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.authorities = [];
        this.userService.authorities().subscribe(authorities => {
            this.authorities = authorities;
        });
        this.roleService.query().subscribe(
            (res: HttpResponse<IRole[]>) => {
                this.roles = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        if (this.personne !== undefined) {
            this.personneService.getNbreUserByPersonne(this.personne.id).subscribe(
                (res: HttpResponse<number>) => {
                    this.nb_comptes = res.body;
                    //console.log('nb_comptes: ' + res.body);
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );

            this.personneService.getListAffectationsByPersonne(this.personne.id).subscribe(
                (res: HttpResponse<IUserInfos[]>) => {
                    this.comptes = res.body;
                    if (this.comptes.length === 0) this.comptes = null;
                    //console.log('list_comptes: ' + res.body);
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        }
    }

    previousState() {
        window.history.back();
    }

    refreshState() {
        this.router.routeReuseStrategy.shouldReuseRoute = function() {
            return false;
        };

        const currentUrl = this.router.url + '?';

        this.router.navigateByUrl(currentUrl).then(() => {
            this.router.navigated = false;
            this.router.navigate([this.router.url]);
        });
    }

    save() {
        /* console.log('PERSONNE : ' + this.personne.id);
        console.log('LOGIN : ' + this.v_login);
        console.log('CATEGORIE : ' + this.v_categorie);
        console.log('TYPE STRUCTURE : ' + this.v_typestructure);
        console.log('STRUCTURE : ' + this.v_structure);*/
        this.user = new UserDTO();
        this.user.personneId = this.personne.id;
        this.user.login = this.v_login;
        if (this.v_structure != null) {
            this.user.codeStructure = '' + this.v_structure.code;
            this.user.structureId = this.v_structure.id;
        }
        this.user.email = this.v_email;
        this.user.codeRole = 'ROLE_USER';
        this.user.firstName = this.personne.prenom;
        this.user.lastName = this.personne.nom;
        this.user.codeRoleMetier = this.v_role;
        this.user.pointFacturation = this.v_pointFacturation;
        this.user.categorieId = this.v_categorie;
        this.isSaving = true;
        console.log(this.user);
        if (this.personne.id !== undefined) {
            if (this.isUpdate) {
                this.subscribeToSaveResponse(this.personneService.updateUser(this.user));
            } else {
                this.subscribeToSaveResponse(this.personneService.addUser(this.user));
            }
        }
    }

    editUser(compte: UserInfos) {
        this.findStructure(compte.idStructure);
        this.isUpdate = true;
        this.v_login = compte.login;
        this.v_email = compte.email;
        this.v_categorie = compte.idCategorieStructure;
        this.v_typestructure = compte.idTypeStructure;
        this.v_role = compte.codeRoleMetier;
        this.getTypestructuresCategorie(this.v_categorie);
        this.getStructuresTypestructure(this.v_typestructure);
        //this.findPointPrestationByUserId(compte.id);
    }
    reinitForm() {
        this.isUpdate = false;
        this.v_login = '';
        this.v_email = '';
        this.v_categorie = null;
        this.v_typestructure = null;
        this.v_structure = null;
        this.v_role = null;
        this.typestructuresCategorie = [];
        this.structuresTypestructure = [];
        this.rolesTypestructure = [];
        this.v_pointFacturation = null;
        this.pointFacturations = [];
    }
    getTypestructuresCategorie(id: number) {
        this.structuresTypestructure = [];
        this.rolesTypestructure = [];
        this.typestructuresCategorie = this.typestructures.filter(typestructure => typestructure.categorie.id === id);
    }

    getStructuresTypestructure(id: number) {
        //Filtrer Structures
        this.structuresTypestructure = this.structures.filter(structure => structure.type.id === id);
        //Filtrer Roles
        this.personneService.queryRoles({ idTypeStructure: id }).subscribe(
            (res: HttpResponse<IRole[]>) => {
                this.rolesTypestructure = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    setActive(userInfos, isActivated) {
        this.user = {
            id: userInfos.id,
            login: userInfos.login,
            email: userInfos.email,
            activated: isActivated
        };

        this.userService.update(this.user).subscribe(response => {
            if (response.status === 200) {
                this.error = null;
                this.success = 'OK';
                //this.loadAll();
            } else {
                this.success = null;
                this.error = 'ERROR';
            }
        });

        this.refreshState();
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPersonne>>) {
        result.subscribe((res: HttpResponse<IPersonne>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.isUpdate = false;
        this.refreshState();
    }

    protected onSaveError() {
        this.isSaving = false;
        this.isUpdate = false;
    }
    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
    trackCategorieById(index: number, item: ICategorie) {
        return item.id;
    }
    trackStructureById(index: number, item: IStructure) {
        return item.id;
    }
    trackTypeStructureById(index: number, item: ITypeStructure) {
        return item.id;
    }

    trackPointFacturationById(index: number, item: IPointFacturation) {
        return item.id;
    }

    trackRoleById(index: number, item: IRole) {
        return item.id;
    }

    trackUserById(index: number, item: IUser) {
        return item.id;
    }

    getStructure(str: IStructure) {
        console.log(str);
        this.pointFacturations = null;
        this.loadPointFacturation(str.id);
    }

    loadPointFacturation(strutureId) {
        this.personneService.getPointFacturation(strutureId).subscribe((res: HttpResponse<IPointFacturation[]>) => {
            if (res.body.length !== 0) {
                this.pointFacturations = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                // console.log(this.pointFacturations);
            }
        });
    }

    findStructure(id: number) {
        this.structureService.find(id).subscribe((res: HttpResponse<IStructure>) => {
            if (res.body != null) {
                this.v_structure = res.body;
            }
        });
    }

    findPointPrestationByUserId(userId) {
        this.pointFacturationService.findPointFacturationByUserID(userId).subscribe((res: HttpResponse<IPointFacturation>) => {
            if (res.body != null) {
                this.v_pointFacturation = res.body;
            }
        });
    }
}
