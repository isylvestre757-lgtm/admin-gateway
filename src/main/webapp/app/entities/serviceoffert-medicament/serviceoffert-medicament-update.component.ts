import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IServiceoffertMedicament } from 'app/shared/model/serviceoffert-medicament.model';
import { ServiceoffertMedicamentService } from './serviceoffert-medicament.service';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { ServiceOffertService } from 'app/entities/service-offert';
import { IMedicament } from 'app/shared/model/medicament.model';
import { MedicamentService } from 'app/entities/medicament';

@Component({
    selector: 'jhi-serviceoffert-medicament-update',
    templateUrl: './serviceoffert-medicament-update.component.html'
})
export class ServiceoffertMedicamentUpdateComponent implements OnInit {
    serviceoffertMedicament: IServiceoffertMedicament;
    isSaving: boolean;

    serviceofferts: IServiceOffert[];

    medicaments: IMedicament[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected serviceoffertMedicamentService: ServiceoffertMedicamentService,
        protected serviceOffertService: ServiceOffertService,
        protected medicamentService: MedicamentService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ serviceoffertMedicament }) => {
            this.serviceoffertMedicament = serviceoffertMedicament;
        });
        this.serviceOffertService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IServiceOffert[]>) => mayBeOk.ok),
                map((response: HttpResponse<IServiceOffert[]>) => response.body)
            )
            .subscribe((res: IServiceOffert[]) => (this.serviceofferts = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.medicamentService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IMedicament[]>) => mayBeOk.ok),
                map((response: HttpResponse<IMedicament[]>) => response.body)
            )
            .subscribe((res: IMedicament[]) => (this.medicaments = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.serviceoffertMedicament.id !== undefined) {
            this.subscribeToSaveResponse(this.serviceoffertMedicamentService.update(this.serviceoffertMedicament));
        } else {
            this.subscribeToSaveResponse(this.serviceoffertMedicamentService.create(this.serviceoffertMedicament));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IServiceoffertMedicament>>) {
        result.subscribe(
            (res: HttpResponse<IServiceoffertMedicament>) => this.onSaveSuccess(),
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

    trackMedicamentById(index: number, item: IMedicament) {
        return item.id;
    }
}
