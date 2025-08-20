import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JhiAlertService } from 'ng-jhipster';

import { INomenclature } from 'app/shared/model/nomenclature.model';
import { NomenclatureService } from './nomenclature.service';
import { IMedicament } from 'app/shared/model/medicament.model';
import { MedicamentService } from 'app/entities/medicament';

@Component({
    selector: 'jhi-nomenclature-update',
    templateUrl: './nomenclature-update.component.html'
})
export class NomenclatureUpdateComponent implements OnInit {
    nomenclature: INomenclature;
    isSaving: boolean;

    medicaments: IMedicament[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected nomenclatureService: NomenclatureService,
        protected medicamentService: MedicamentService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ nomenclature }) => {
            this.nomenclature = nomenclature;
        });
        this.medicamentService.query().subscribe(
            (res: HttpResponse<IMedicament[]>) => {
                this.medicaments = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.nomenclature.id !== undefined) {
            this.subscribeToSaveResponse(this.nomenclatureService.update(this.nomenclature));
        } else {
            this.subscribeToSaveResponse(this.nomenclatureService.create(this.nomenclature));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<INomenclature>>) {
        result.subscribe((res: HttpResponse<INomenclature>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackMedicamentById(index: number, item: IMedicament) {
        return item.id;
    }
}
