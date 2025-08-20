import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { JhiAlertService } from 'ng-jhipster';
import { ISpecialitePrestataire } from 'app/shared/model/admin/specialite-prestataire.model';
import { SpecialitePrestataireService } from './specialite-prestataire.service';
import { ISpecialite } from 'app/shared/model/admin/specialite.model';
import { SpecialiteService } from 'app/entities/admin/specialite';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { PrestataireService } from 'app/entities/prestataire/prestataire.service';

@Component({
    selector: 'jhi-specialite-prestataire-update',
    templateUrl: './specialite-prestataire-update.component.html'
})
export class SpecialitePrestataireUpdateComponent implements OnInit {
    specialitePrestataire: ISpecialitePrestataire;
    isSaving: boolean;

    specialites: ISpecialite[];

    prestataires: IPrestataire[];
    dateCreation: string;
    dateLastUpdate: string;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected specialitePrestataireService: SpecialitePrestataireService,
        protected specialiteService: SpecialiteService,
        protected prestataireService: PrestataireService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ specialitePrestataire }) => {
            this.specialitePrestataire = specialitePrestataire;
            this.dateCreation =
                this.specialitePrestataire.dateCreation != null ? this.specialitePrestataire.dateCreation.format(DATE_TIME_FORMAT) : null;
            this.dateLastUpdate =
                this.specialitePrestataire.dateLastUpdate != null
                    ? this.specialitePrestataire.dateLastUpdate.format(DATE_TIME_FORMAT)
                    : null;
        });
        this.specialiteService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ISpecialite[]>) => mayBeOk.ok),
                map((response: HttpResponse<ISpecialite[]>) => response.body)
            )
            .subscribe((res: ISpecialite[]) => (this.specialites = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.prestataireService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IPrestataire[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPrestataire[]>) => response.body)
            )
            .subscribe((res: IPrestataire[]) => (this.prestataires = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        this.specialitePrestataire.dateCreation = this.dateCreation != null ? moment(this.dateCreation, DATE_TIME_FORMAT) : null;
        this.specialitePrestataire.dateLastUpdate = this.dateLastUpdate != null ? moment(this.dateLastUpdate, DATE_TIME_FORMAT) : null;
        if (this.specialitePrestataire.id !== undefined) {
            this.subscribeToSaveResponse(this.specialitePrestataireService.update(this.specialitePrestataire));
        } else {
            this.subscribeToSaveResponse(this.specialitePrestataireService.create(this.specialitePrestataire));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ISpecialitePrestataire>>) {
        result.subscribe(
            (res: HttpResponse<ISpecialitePrestataire>) => this.onSaveSuccess(),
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

    trackSpecialiteById(index: number, item: ISpecialite) {
        return item.id;
    }

    trackPrestataireById(index: number, item: IPrestataire) {
        return item.id;
    }
}
