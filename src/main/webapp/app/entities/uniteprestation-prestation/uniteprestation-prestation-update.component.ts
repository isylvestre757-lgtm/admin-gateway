import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IUniteprestationPrestation } from 'app/shared/model/uniteprestation-prestation.model';
import { UniteprestationPrestationService } from './uniteprestation-prestation.service';
import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';
import { UnitePrestationService } from 'app/entities/unite-prestation';
import { IPrestation } from 'app/shared/model/prestation.model';
import { PrestationService } from 'app/entities/prestation';

@Component({
    selector: 'jhi-uniteprestation-prestation-update',
    templateUrl: './uniteprestation-prestation-update.component.html'
})
export class UniteprestationPrestationUpdateComponent implements OnInit {
    uniteprestationPrestation: IUniteprestationPrestation;
    isSaving: boolean;

    uniteprestations: IUnitePrestation[];

    prestations: IPrestation[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected uniteprestationPrestationService: UniteprestationPrestationService,
        protected unitePrestationService: UnitePrestationService,
        protected prestationService: PrestationService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ uniteprestationPrestation }) => {
            this.uniteprestationPrestation = uniteprestationPrestation;
        });
        this.unitePrestationService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IUnitePrestation[]>) => mayBeOk.ok),
                map((response: HttpResponse<IUnitePrestation[]>) => response.body)
            )
            .subscribe((res: IUnitePrestation[]) => (this.uniteprestations = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.prestationService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IPrestation[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPrestation[]>) => response.body)
            )
            .subscribe((res: IPrestation[]) => (this.prestations = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.uniteprestationPrestation.id !== undefined) {
            this.subscribeToSaveResponse(this.uniteprestationPrestationService.update(this.uniteprestationPrestation));
        } else {
            this.subscribeToSaveResponse(this.uniteprestationPrestationService.create(this.uniteprestationPrestation));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IUniteprestationPrestation>>) {
        result.subscribe(
            (res: HttpResponse<IUniteprestationPrestation>) => this.onSaveSuccess(),
            (res: HttpErrorResponse) => this.onSaveError()
        );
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

    trackUnitePrestationById(index: number, item: IUnitePrestation) {
        return item.id;
    }

    trackPrestationById(index: number, item: IPrestation) {
        return item.id;
    }
}
