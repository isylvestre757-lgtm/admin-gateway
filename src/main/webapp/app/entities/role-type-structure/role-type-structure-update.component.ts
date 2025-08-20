import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IRoleTypeStructure } from 'app/shared/model/role-type-structure.model';
import { RoleTypeStructureService } from './role-type-structure.service';
import { IRole } from 'app/shared/model/role.model';
import { RoleService } from 'app/entities/role';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { TypeStructureService } from 'app/entities/type-structure';

@Component({
    selector: 'jhi-role-type-structure-update',
    templateUrl: './role-type-structure-update.component.html'
})
export class RoleTypeStructureUpdateComponent implements OnInit {
    roleTypeStructure: IRoleTypeStructure;
    isSaving: boolean;

    roles: IRole[];

    typestructures: ITypeStructure[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected roleTypeStructureService: RoleTypeStructureService,
        protected roleService: RoleService,
        protected typeStructureService: TypeStructureService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ roleTypeStructure }) => {
            this.roleTypeStructure = roleTypeStructure;
        });
        this.roleService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IRole[]>) => mayBeOk.ok),
                map((response: HttpResponse<IRole[]>) => response.body)
            )
            .subscribe((res: IRole[]) => (this.roles = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.typeStructureService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypeStructure[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypeStructure[]>) => response.body)
            )
            .subscribe((res: ITypeStructure[]) => (this.typestructures = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.roleTypeStructure.id !== undefined) {
            this.subscribeToSaveResponse(this.roleTypeStructureService.update(this.roleTypeStructure));
        } else {
            this.subscribeToSaveResponse(this.roleTypeStructureService.create(this.roleTypeStructure));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IRoleTypeStructure>>) {
        result.subscribe((res: HttpResponse<IRoleTypeStructure>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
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

    trackTypeStructureById(index: number, item: ITypeStructure) {
        return item.id;
    }
}
