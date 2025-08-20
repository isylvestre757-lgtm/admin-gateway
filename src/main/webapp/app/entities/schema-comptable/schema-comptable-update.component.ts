import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { ISchemaComptable } from 'app/shared/model/schema-comptable.model';
import { SchemaComptableService } from './schema-comptable.service';
import { INatureOperation } from 'app/shared/model/nature-operation.model';
import { NatureOperationService } from 'app/entities/nature-operation';
import { ICompteSchema } from 'app/shared/model/compte-schema.model';
import { CompteSchemaService } from 'app/entities/compte-schema';
import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { TypePlanComptableService } from '../type-plan-comptable/type-plan-comptable.service';

@Component({
    selector: 'jhi-schema-comptable-update',
    templateUrl: './schema-comptable-update.component.html'
})
export class SchemaComptableUpdateComponent implements OnInit {
    schemaComptable: ISchemaComptable;
    isSaving: boolean;

    natureoperations: INatureOperation[];
    naturesOpeFiltresTPC: INatureOperation[];

    compteschemas: ICompteSchema[];
    typeplancomptables: ITypePlanComptable[];

    typePlanComptableOptionId: any;
    constructor(
        protected jhiAlertService: JhiAlertService,
        protected schemaComptableService: SchemaComptableService,
        protected natureOperationService: NatureOperationService,
        protected compteSchemaService: CompteSchemaService,
        protected typePlanComptableService: TypePlanComptableService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ schemaComptable }) => {
            console.log(' !!!!!!!!!! ', this.schemaComptable);
            this.schemaComptable = schemaComptable;
        });
        /* this.natureOperationService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<INatureOperation[]>) => mayBeOk.ok),
                map((response: HttpResponse<INatureOperation[]>) => response.body)
            )
            .subscribe(
                (res: INatureOperation[]) => {
                    this.natureoperations = res;
                    if (this.schemaComptable.natureOperation != undefined) {
                        this.getNatureOperationByTPC(this.schemaComptable.natureOperation.typePlanComptable.id);
                        this.typePlanComptableOptionId = this.schemaComptable.natureOperation.typePlanComptable.id;
                    }
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            ); */

        this.compteSchemaService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ICompteSchema[]>) => mayBeOk.ok),
                map((response: HttpResponse<ICompteSchema[]>) => response.body)
            )
            .subscribe((res: ICompteSchema[]) => (this.compteschemas = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.typePlanComptableService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypePlanComptable[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypePlanComptable[]>) => response.body)
            )
            .subscribe(
                (res: ITypePlanComptable[]) => (this.typeplancomptables = res),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.schemaComptable.id !== undefined) {
            // this.subscribeToSaveResponse(this.schemaComptableService.update(this.schemaComptable));
            this.schemaComptableService.update(this.schemaComptable).subscribe(
                (res: HttpResponse<ICompteSchema>) => {
                    this.onSaveSuccessAndShow('Un Schéma Comptable a été modifié avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            // this.subscribeToSaveResponse(this.schemaComptableService.create(this.schemaComptable));
            this.schemaComptableService.create(this.schemaComptable).subscribe(
                (res: HttpResponse<ICompteSchema>) => {
                    this.onSaveSuccessAndShow('Un Schéma Comptable a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        }
    }

    getNatureOperationByTPC(typePlanComptableOptionId: number) {
        this.naturesOpeFiltresTPC = [];
        this.natureOperationService
            .findNOByTypePlanComptable(typePlanComptableOptionId)
            .pipe(
                filter((mayBeOk: HttpResponse<INatureOperation[]>) => mayBeOk.ok),
                map((response: HttpResponse<INatureOperation[]>) => response.body)
            )
            .subscribe(
                (res: INatureOperation[]) => {
                    this.naturesOpeFiltresTPC = res;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ISchemaComptable>>) {
        result.subscribe((res: HttpResponse<ISchemaComptable>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackNatureOperationById(index: number, item: INatureOperation) {
        return item.id;
    }

    trackCompteSchemaById(index: number, item: ICompteSchema) {
        return item.id;
    }

    trackTypePlanComptableById(index: number, item: ITypePlanComptable) {
        return item.id;
    }

    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }
}
