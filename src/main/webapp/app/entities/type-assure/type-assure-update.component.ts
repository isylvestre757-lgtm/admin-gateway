import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITypeAssure } from 'app/shared/model/type-assure.model';
import { TypeAssureService } from './type-assure.service';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { TypeStructureService } from '../type-structure/type-structure.service';
import { JhiAlertService } from 'ng-jhipster/src/service/alert.service';

@Component({
    selector: 'jhi-type-assure-update',
    templateUrl: './type-assure-update.component.html'
})
export class TypeAssureUpdateComponent implements OnInit {
    typeAssure: ITypeAssure;
    isSaving: boolean;

    typestructures: ITypeStructure[];
    typestructure: ITypeStructure;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected typeStructureService: TypeStructureService,
        protected typeAssureService: TypeAssureService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeAssure }) => {
            this.typeAssure = typeAssure;
            this.typeStructureService.query().subscribe(
                (res: HttpResponse<ITypeStructure[]>) => {
                    this.typestructures = res.body;
                    for (const ts of this.typestructures) {
                        if (ts.code === this.typeAssure.codeTypeStructure) {
                            this.typestructure = ts;
                            break;
                        }
                    }
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        });
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    previousState() {
        window.history.back();
    }

    save() {
        if (this.typestructure === undefined || this.typestructure === null || this.typestructure.id === undefined) {
            this.jhiAlertService.error('Vous devez dabord choisir le type de la structure.', null, null);
            return;
        }
        this.isSaving = true;
        this.typeAssure.codeTypeStructure = this.typestructure.code;
        if (this.typeAssure.id !== undefined) {
            this.subscribeToSaveResponse(this.typeAssureService.update(this.typeAssure));
        } else {
            this.subscribeToSaveResponse(this.typeAssureService.create(this.typeAssure));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeAssure>>) {
        result.subscribe((res: HttpResponse<ITypeAssure>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
