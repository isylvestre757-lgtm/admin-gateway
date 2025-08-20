import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { INatureOperation } from 'app/shared/model/nature-operation.model';
import { NatureOperationService } from './nature-operation.service';
import { ICompte } from 'app/shared/model/compte.model';
import { CompteService } from 'app/entities/compte';
import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { TypePlanComptableService } from '../type-plan-comptable/type-plan-comptable.service';
import { ITypeMoyenPaiement } from 'app/shared/model/type-moyen-paiement.model';
import { TypeMoyenPaiementService } from '../type-moyen-paiement/type-moyen-paiement.service';
import { CategorieOperationService } from '../categorie-operation';
import { ICategorieOperation } from 'app/shared/model/categorie-operation.model';

@Component({
    selector: 'jhi-nature-operation-update',
    templateUrl: './nature-operation-update.component.html'
})
export class NatureOperationUpdateComponent implements OnInit {
    natureOperation: INatureOperation;
    isSaving: boolean;

    comptes: ICompte[];
    typeplancomptables: ITypePlanComptable[];
    typemoyenpaiements: ITypeMoyenPaiement[];
    comptesPlans: ICompte[];
    categorieoperations: ICategorieOperation[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected natureOperationService: NatureOperationService,
        protected compteService: CompteService,
        protected typePlanComptableService: TypePlanComptableService,
        protected typeMoyenPaiementService: TypeMoyenPaiementService,
        protected categorieOperationService: CategorieOperationService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ natureOperation }) => {
            this.natureOperation = natureOperation;
            //console.log(' ####### ####### ######  ', this.natureOperation);
            if (this.natureOperation.typePlanComptable != undefined)
                this.getCompteIfFeuilleByTPC(this.natureOperation.typePlanComptable.id);
        });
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
        this.typeMoyenPaiementService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypeMoyenPaiement[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypeMoyenPaiement[]>) => response.body)
            )
            .subscribe(
                (res: ITypeMoyenPaiement[]) => (this.typemoyenpaiements = res),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.categorieOperationService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ICategorieOperation[]>) => mayBeOk.ok),
                map((response: HttpResponse<ICategorieOperation[]>) => response.body)
            )
            .subscribe(
                (res: ICategorieOperation[]) => (this.categorieoperations = res),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.natureOperation.id !== undefined) {
            // this.subscribeToSaveResponse(this.natureOperationService.update(this.natureOperation));
            this.natureOperationService.update(this.natureOperation).subscribe(
                (res: HttpResponse<INatureOperation>) => {
                    this.onSaveSuccessAndShow("Mise à jour Nature d'opération effectuée.");
                },
                (res: HttpErrorResponse) => this.onSaveError()
            );
        } else {
            // this.subscribeToSaveResponse(this.natureOperationService.create(this.natureOperation));
            this.natureOperationService.create(this.natureOperation).subscribe(
                (res: HttpResponse<INatureOperation>) => {
                    this.onSaveSuccessAndShow("Une Type nature d'opération a été crée avec succès.");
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

    /* RECUPERATION DES COMPTES BY TYPE PLAN COMPTABLE */
    getCompteIfFeuilleByTPC(idTypePlanComptable: number) {
        this.compteService.findCompteIfFeuilleByTPC(idTypePlanComptable).subscribe(
            (res: HttpResponse<ICompte[]>) => {
                this.comptesPlans = [];
                this.comptesPlans = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<INatureOperation>>) {
        result.subscribe((res: HttpResponse<INatureOperation>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackCompteById(index: number, item: ICompte) {
        return item.id;
    }

    trackTypePlanComptableById(index: number, item: ITypePlanComptable) {
        return item.id;
    }

    trackTypeMoyenPaiementById(index: number, item: ITypeMoyenPaiement) {
        return item.id;
    }

    trackCategorieOperationById(index: number, item: ICategorieOperation) {
        return item.id;
    }
}
