import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { TypePlanComptableService } from './type-plan-comptable.service';
import { JhiEventManager, JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-type-plan-comptable-update',
    templateUrl: './type-plan-comptable-update.component.html'
})
export class TypePlanComptableUpdateComponent implements OnInit {
    typePlanComptable: ITypePlanComptable;
    isSaving: boolean;

    constructor(
        protected typePlanComptableService: TypePlanComptableService,
        protected activatedRoute: ActivatedRoute,
        protected eventManager: JhiEventManager,
        protected jhiAlertService: JhiAlertService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typePlanComptable }) => {
            this.typePlanComptable = typePlanComptable;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typePlanComptable.id !== undefined) {
            //this.subscribeToSaveResponse(this.typePlanComptableService.update(this.typePlanComptable));

            this.typePlanComptableService.update(this.typePlanComptable).subscribe(
                (res: HttpResponse<ITypePlanComptable>) => {
                    // this.eventManager.broadcast({
                    //     name: 'typePlanComptableUpdate',
                    //     content: 'Mise à jour Type plan comptable effectué.'
                    // });

                    // this.onSaveSuccess();
                    this.onSaveSuccessAndShow('Mise à jour Type plan comptable effectué.');
                },
                (res: HttpErrorResponse) => this.onSaveError()
            );
        } else {
            // this.subscribeToSaveResponse(this.typePlanComptableService.create(this.typePlanComptable));
            this.typePlanComptableService.create(this.typePlanComptable).subscribe(
                (res: HttpResponse<ITypePlanComptable>) => {
                    this.onSaveSuccessAndShow('Un Type plan comptable a été crée avec succès.');
                },
                (res: HttpErrorResponse) => this.onSaveError()
            );
        }
    }

    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypePlanComptable>>) {
        result.subscribe((res: HttpResponse<ITypePlanComptable>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
