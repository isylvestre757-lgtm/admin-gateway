import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IServiceoffertPrestation } from 'app/shared/model/serviceoffert-prestation.model';
import { ServiceoffertPrestationService } from './serviceoffert-prestation.service';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { ServiceOffertService } from 'app/entities/service-offert';
import { IPrestation } from 'app/shared/model/prestation.model';
import { PrestationService } from 'app/entities/prestation';

@Component({
    selector: 'jhi-serviceoffert-prestation-update',
    templateUrl: './serviceoffert-prestation-update.component.html'
})
export class ServiceoffertPrestationUpdateComponent implements OnInit {
    serviceoffertPrestation: IServiceoffertPrestation;
    isSaving: boolean;

    serviceofferts: IServiceOffert[];

    prestations: IPrestation[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected serviceoffertPrestationService: ServiceoffertPrestationService,
        protected serviceOffertService: ServiceOffertService,
        protected prestationService: PrestationService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ serviceoffertPrestation }) => {
            this.serviceoffertPrestation = serviceoffertPrestation;
        });
        this.serviceOffertService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IServiceOffert[]>) => mayBeOk.ok),
                map((response: HttpResponse<IServiceOffert[]>) => response.body)
            )
            .subscribe((res: IServiceOffert[]) => (this.serviceofferts = res), (res: HttpErrorResponse) => this.onError(res.message));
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
        if (this.serviceoffertPrestation.id !== undefined) {
            this.subscribeToSaveResponse(this.serviceoffertPrestationService.update(this.serviceoffertPrestation));
        } else {
            this.subscribeToSaveResponse(this.serviceoffertPrestationService.create(this.serviceoffertPrestation));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IServiceoffertPrestation>>) {
        result.subscribe(
            (res: HttpResponse<IServiceoffertPrestation>) => this.onSaveSuccess(),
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

    trackServiceOffertById(index: number, item: IServiceOffert) {
        return item.id;
    }

    trackPrestationById(index: number, item: IPrestation) {
        return item.id;
    }
}
