import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JhiAlertService } from 'ng-jhipster';

import { IPermission } from 'app/shared/model/permission.model';
import { PermissionService } from './permission.service';
import { IRole } from 'app/shared/model/role.model';
import { RoleService } from 'app/entities/role';
import { IAction } from 'app/shared/model/action.model';
import { ActionService } from 'app/entities/action';

@Component({
    selector: 'jhi-permission-update',
    templateUrl: './permission-update.component.html',
    styleUrls: ['./permission.scss']
})
export class PermissionUpdateComponent implements OnInit {
    permission: IPermission;
    isSaving: boolean;

    roles: IRole[];

    actions: IAction[];
    actionsRole: IAction[];
    permissionsRole: IPermission[];
    allPermissionsRole: IPermission[];

    actionsChoisies: IAction[];

    nbreEnregistrement: number;
    nbreSuppression: number;

    allItemsSelected = false;
    nbre = '';

    constructor(
        protected router: Router,
        protected jhiAlertService: JhiAlertService,
        protected permissionService: PermissionService,
        protected roleService: RoleService,
        protected actionService: ActionService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.actionsChoisies = new Array();
        this.activatedRoute.data.subscribe(({ permission }) => {
            this.permission = permission;
        });
        this.roleService.queryList().subscribe(
            (res: HttpResponse<IRole[]>) => {
                this.roles = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        // this.permissionService.query().subscribe(
        //     (res: HttpResponse<IPermission[]>) => {
        //         this.allPermissionsRole = res.body;
        //     },
        //     (res: HttpErrorResponse) => this.onError(res.message)
        // );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.permission.id !== undefined) {
            this.subscribeToSaveResponse(this.permissionService.update(this.permission));
        } else {
            // Enregistrement des nouvelles permissions
            let temoin = false;
            this.nbreEnregistrement = 0;
            for (const action of this.actionsChoisies) {
                this.nbreEnregistrement++;
                temoin = false;
                for (const permission of this.permissionsRole) {
                    if (permission.action.id === action.id) {
                        temoin = true;
                    }
                }
                this.permission.action = action;
                if (!temoin) {
                    this.subscribeToSaveResponse(this.permissionService.create(this.permission));
                }
            }
            // Suppression des permissions désélectionnées
            this.nbreSuppression = 0;
            for (const permission of this.permissionsRole) {
                this.nbreSuppression++;
                temoin = false;
                for (const action of this.actionsChoisies) {
                    if (permission.action.id === action.id) {
                        temoin = true;
                    }
                }
                if (!temoin) {
                    this.subscribeToSaveResponse(this.permissionService.delete(permission.id));
                }
            }
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPermission>>) {
        result.subscribe((res: HttpResponse<IPermission>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        if (this.nbreEnregistrement === this.actionsChoisies.length && this.nbreSuppression === this.permissionsRole.length) {
            this.isSaving = false;
            this.router.navigate(['/permission']);
        }
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackRoleById(index: number, item: IRole) {
        return item.id;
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
    verifAction(idAction) {
        if (typeof this.permissionsRole !== 'undefined' && this.permissionsRole !== null) {
            for (const permission of this.permissionsRole) {
                if (permission.action.id === idAction) {
                    return true;
                }
            }
        }
        return false;
    }

    getPermissionRole(role: IRole) {
        console.log('***', role);
        //    this.actions = [];
        if (role.id !== null) {
            // this.loadActionByCategorie(role.typeStructureId.categorie.id);
            this.actionService.queryCategorie(role.typeStructureId.categorie.id).subscribe(
                (res: HttpResponse<IAction[]>) => {
                    this.actions = res.body;
                    this.permissionService.query().subscribe(
                        (res: HttpResponse<IPermission[]>) => {
                            this.allPermissionsRole = res.body;
                            this.permissionsRole = this.allPermissionsRole.filter(permission => permission.role.id === role.id);
                            for (const permission of this.permissionsRole) {
                                for (const action of this.actions) {
                                    if (permission.action.id === action.id) {
                                        this.actionsChoisies.push(permission.action);
                                        break;
                                    }
                                }
                            }
                        },
                        (res: HttpErrorResponse) => this.onError(res.message)
                    );
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        } else {
            this.permissionsRole = null;
        }
    }

    add(event, action) {
        if (event.target.checked === true) {
            action.isChecked = true;
            this.actionsChoisies.push(action);
        } else {
            this.allItemsSelected = false;
            for (let i = 0; i < this.actionsChoisies.length; i++) {
                if (this.actionsChoisies[i].id === action.id) {
                    action.isChecked = false;
                    this.actionsChoisies.splice(i, 1);
                    break;
                }
            }
        }
        console.log(this.actionsChoisies.length);
        if (this.actionsChoisies.length > 0) {
            this.nbre = '' + this.actionsChoisies.length;
        } else {
            this.nbre = '';
        }
    }

    // loadActionByCategorie(categorieId) {
    //     this.actionService.querySort().subscribe(
    //         (res: HttpResponse<IAction[]>) => {
    //             this.actions = res.body;
    //         },
    //         (res: HttpErrorResponse) => this.onError(res.message)
    //     );
    // }
}
