import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { JhiAlertService } from 'ng-jhipster';
import { ISpecialite } from 'app/shared/model/admin/specialite.model';
import { SpecialiteService } from './specialite.service';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { PrestataireService } from 'app/entities/prestataire/prestataire.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';

@Component({
    selector: 'jhi-specialite-update',
    templateUrl: './specialite-update.component.html'
})
export class SpecialiteUpdateComponent implements OnInit {
    specialite: ISpecialite;
    isSaving: boolean;

    prestataires: IPrestataire[];
    dateCreation: string;
    dateLastUpdate: string;
    dateDelete: string;

    constructor(
        private stateStorageService: StateStorageService,
        protected jhiAlertService: JhiAlertService,
        protected specialiteService: SpecialiteService,
        protected prestataireService: PrestataireService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ specialite }) => {
            this.specialite = specialite;
            this.dateCreation = this.specialite.dateCreation != null ? this.specialite.dateCreation.format(DATE_TIME_FORMAT) : null;
            this.dateLastUpdate = this.specialite.dateLastUpdate != null ? this.specialite.dateLastUpdate.format(DATE_TIME_FORMAT) : null;
            this.dateDelete = this.specialite.dateDelete != null ? this.specialite.dateDelete.format(DATE_TIME_FORMAT) : null;
        });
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
        this.specialite.code = this.specialite.code.toString().trim();
        this.specialite.libelle = this.specialite.libelle.toString().trim();
        if (this.specialite.code.toString().trim() === '') {
            this.jhiAlertService.error('Vous devez renseigner le code de la spécialité.', null, null);
            this.isSaving = false;
            return;
        }

        if (this.specialite.libelle.toString().trim() === '') {
            this.jhiAlertService.error('Vous devez renseigner le libellé de la spécialité.', null, null);
            this.isSaving = false;
            return;
        }
        if (this.specialite.etat === null) {
            this.jhiAlertService.error("Vous devez renseigner l'état de la spécialité.", null, null);
            this.isSaving = false;
            return;
        }

        this.specialite.dateCreation = this.dateCreation != null ? moment(this.dateCreation, DATE_TIME_FORMAT) : null;
        this.specialite.dateLastUpdate = this.dateLastUpdate != null ? moment(this.dateLastUpdate, DATE_TIME_FORMAT) : null;
        this.specialite.dateDelete = this.dateDelete != null ? moment(this.dateDelete, DATE_TIME_FORMAT) : null;
        if (this.specialite.id !== undefined) {
            this.specialite.idLastUserUpdate = this.stateStorageService.getUserInfos().id;
            this.subscribeToSaveResponse(this.specialiteService.update(this.specialite));
        } else {
            this.specialite.idUserInsert = this.stateStorageService.getUserInfos().id;
            this.subscribeToSaveResponse(this.specialiteService.create(this.specialite));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ISpecialite>>) {
        result.subscribe(
            (res: HttpResponse<ISpecialite>) => this.onSaveSuccess(),
            (res: any) => this.onSaveError(res.error.title !== undefined ? res.error.title : null)
        );
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError(errorMessage: string) {
        this.isSaving = false;
        if (errorMessage !== null) {
            this.jhiAlertService.error(errorMessage, null, null);
        } else {
            this.jhiAlertService.error('Une erreur est survenue.', null, null);
        }
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackPrestataireById(index: number, item: IPrestataire) {
        return item.id;
    }

    getSelected(selectedVals: Array<any>, option: any) {
        if (selectedVals) {
            for (let i = 0; i < selectedVals.length; i++) {
                if (option.id === selectedVals[i].id) {
                    return selectedVals[i];
                }
            }
        }
        return option;
    }
}
