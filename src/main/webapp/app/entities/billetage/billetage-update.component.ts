import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IBilletage } from 'app/shared/model/billetage.model';
import { BilletageService } from './billetage.service';
import { ITypeBilletage } from 'app/shared/model/type-billetage.model';
import { TypeBilletageService } from 'app/entities/type-billetage';

@Component({
    selector: 'jhi-billetage-update',
    templateUrl: './billetage-update.component.html'
})
export class BilletageUpdateComponent implements OnInit {
    billetage: IBilletage;
    isSaving: boolean;

    typebilletages: ITypeBilletage[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected billetageService: BilletageService,
        protected typeBilletageService: TypeBilletageService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ billetage }) => {
            this.billetage = billetage;
        });
        this.typeBilletageService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypeBilletage[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypeBilletage[]>) => response.body)
            )
            .subscribe((res: ITypeBilletage[]) => (this.typebilletages = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.billetage.id !== undefined) {
            // this.subscribeToSaveResponse(this.billetageService.update(this.billetage));
            this.billetageService.update(this.billetage).subscribe(
                (res: HttpResponse<ITypeBilletage>) => {
                    this.onSaveSuccessAndShow('Un billetage a été modifié avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            // this.subscribeToSaveResponse(this.billetageService.create(this.billetage));
            this.billetageService.create(this.billetage).subscribe(
                (res: HttpResponse<ITypeBilletage>) => {
                    this.onSaveSuccessAndShow('Un billetage a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IBilletage>>) {
        result.subscribe((res: HttpResponse<IBilletage>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackTypeBilletageById(index: number, item: ITypeBilletage) {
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
