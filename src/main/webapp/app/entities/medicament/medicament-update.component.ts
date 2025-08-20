import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JhiAlertService } from 'ng-jhipster';

import { IMedicament } from 'app/shared/model/medicament.model';
import { MedicamentService } from './medicament.service';
import { INomenclature } from 'app/shared/model/nomenclature.model';
import { filter, map } from 'rxjs/operators';
import { NomenclatureService } from '../nomenclature/nomenclature.service';
import { NgbDateParserFormatter, NgbDatepickerConfig, NgbCalendar } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';

@Component({
    selector: 'jhi-medicament-update',
    templateUrl: './medicament-update.component.html',
    styleUrls: ['./medicament.scss'],
    providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }]
})
export class MedicamentUpdateComponent implements OnInit {
    medicament: IMedicament;
    nomenclatures: INomenclature[];
    isSaving: boolean;
    dateAutorisationDp: any;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected medicamentService: MedicamentService,
        protected nomenclaturesService: NomenclatureService,
        protected activatedRoute: ActivatedRoute,
        config: NgbDatepickerConfig,
        calendar: NgbCalendar
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ medicament }) => {
            this.medicament = medicament;
        });
        this.nomenclaturesService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<INomenclature[]>) => mayBeOk.ok),
                map((response: HttpResponse<INomenclature[]>) => response.body)
            )
            .subscribe((res: INomenclature[]) => (this.nomenclatures = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.medicament.id !== undefined) {
            // this.subscribeToSaveResponse(this.medicamentService.update(this.medicament));
            this.medicamentService.update(this.medicament).subscribe(
                (res: HttpResponse<any>) => {
                    this.onSaveSuccessAndShow('Un médicament a été modifiée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            // this.subscribeToSaveResponse(this.medicamentService.create(this.medicament));
            this.medicamentService.create(this.medicament).subscribe(
                (res: HttpResponse<any>) => {
                    this.onSaveSuccessAndShow('Un médicament a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IMedicament>>) {
        result.subscribe((res: HttpResponse<IMedicament>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }
}
