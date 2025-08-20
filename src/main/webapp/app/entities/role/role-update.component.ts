import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { IRole } from 'app/shared/model/role.model';
import { RoleService } from './role.service';

import { IAction } from 'app/shared/model/action.model';
import { ActionService } from 'app/entities/action';

import { JhiAlertService } from 'ng-jhipster';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { ICategorie } from 'app/shared/model/categorie.model';
import { TypeStructureService } from '../type-structure';
import { CategorieService } from '../categorie';

@Component({
    selector: 'jhi-role-update',
    templateUrl: './role-update.component.html'
})
export class RoleUpdateComponent implements OnInit {
    role: IRole;
    isSaving: boolean;
    typestructures: ITypeStructure[];
    typestructuresCategorie: ITypeStructure[];
    categories: ICategorie[];
    v_typestructure: ITypeStructure;
    v_categorie: number;
    actions: IAction[];
    actionsChoisies: IAction[];
    typeStructure: ITypeStructure;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected roleService: RoleService,
        protected actionService: ActionService,
        protected activatedRoute: ActivatedRoute,
        protected typestructureService: TypeStructureService,
        protected categorieService: CategorieService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ role }) => {
            this.role = role;
        });
        this.actionService.query().subscribe(
            (res: HttpResponse<IAction[]>) => {
                this.actions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.typestructureService.query().subscribe(
            (res: HttpResponse<ITypeStructure[]>) => {
                this.typestructures = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                if (this.role.id !== undefined) {
                    //Recherche TypeStructureRole
                    this.typestructureService.queryTypeStructureRole({ idRole: this.role.id }).subscribe(
                        (res: HttpResponse<ITypeStructure>) => {
                            this.typeStructure = res.body;
                            this.v_categorie = this.typeStructure.categorie.id;
                            this.getTypestructuresCategorie(this.typeStructure.categorie.id);
                            this.v_typestructure = this.typeStructure;
                        },
                        (res: HttpErrorResponse) => this.onError(res.message)
                    );
                }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.categorieService.query().subscribe(
            (res: HttpResponse<ICategorie[]>) => {
                this.categories = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    previousState() {
        window.history.back();
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    save() {
        this.isSaving = true;
        console.log('CATEGORIE : ' + this.v_categorie);
        console.log('TYPE STRUCTURE : ' + this.v_typestructure);
        this.role.typeStructureId = this.v_typestructure;

        if (this.role.id !== undefined) {
            this.subscribeToSaveResponse(this.roleService.update(this.role));
        } else {
            this.subscribeToSaveResponse(this.roleService.create(this.role));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IRole>>) {
        result.subscribe((res: HttpResponse<IRole>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    trackActionById(index: number, item: IAction) {
        return item.id;
    }

    getSelected(selectedVals: Array<any>, option: any) {
        if (selectedVals) {
            for (let i = 0; i < selectedVals.length; i++) {
                if (option.id === selectedVals[i].id) {
                    return selectedVals[i];
                }
            }
        }
        return option;
    }

    getTypestructuresCategorie(id: number) {
        this.typestructuresCategorie = this.typestructures.filter(typestructure => typestructure.categorie.id === id);
    }

    trackCategorieById(index: number, item: ICategorie) {
        return item.id;
    }

    trackTypeStructureById(index: number, item: ITypeStructure) {
        return item.id;
    }
}
