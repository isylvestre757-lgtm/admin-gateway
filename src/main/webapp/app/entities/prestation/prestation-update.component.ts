import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IPrestation } from 'app/shared/model/prestation.model';
import { PrestationService } from './prestation.service';

@Component({
    selector: 'jhi-prestation-update',
    templateUrl: './prestation-update.component.html'
})
export class PrestationUpdateComponent implements OnInit {
    prestation: IPrestation;
    isSaving: boolean;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected prestationService: PrestationService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ prestation }) => {
            this.prestation = prestation;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.prestation.id !== undefined) {
            //this.subscribeToSaveResponse(this.prestationService.update(this.prestation));
            this.prestationService.update(this.prestation).subscribe(
                (res: HttpResponse<IPrestation>) => {
                    this.onSaveSuccessAndShow('Une Prestation a été modifiée avec succès');
                },
                (res: HttpErrorResponse) => this.onSaveError()
            );
        } else {
            this.prestationService.create(this.prestation).subscribe(
                (res: HttpResponse<IPrestation>) => {
                    this.onSaveSuccessAndShow('Une nouvelle prestation a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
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

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPrestation>>) {
        result.subscribe((res: HttpResponse<IPrestation>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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
}
