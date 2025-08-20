import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IExclusionMedicament } from 'app/shared/model/exclusion-medicament.model';
import { ExclusionMedicamentService } from './exclusion-medicament.service';
import { IMedicament } from 'app/shared/model/medicament.model';
import { MedicamentService } from 'app/entities/medicament';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { TypeStructureService } from 'app/entities/type-structure';

@Component({
    selector: 'jhi-exclusion-medicament-update',
    templateUrl: './exclusion-medicament-update.component.html'
})
export class ExclusionMedicamentUpdateComponent implements OnInit {
    exclusionMedicament: IExclusionMedicament;
    isSaving: boolean;

    medicaments: IMedicament[];

    typestructures: ITypeStructure[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected exclusionMedicamentService: ExclusionMedicamentService,
        protected medicamentService: MedicamentService,
        protected typeStructureService: TypeStructureService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ exclusionMedicament }) => {
            this.exclusionMedicament = exclusionMedicament;
        });
        this.medicamentService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IMedicament[]>) => mayBeOk.ok),
                map((response: HttpResponse<IMedicament[]>) => response.body)
            )
            .subscribe((res: IMedicament[]) => (this.medicaments = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.typeStructureService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypeStructure[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypeStructure[]>) => response.body)
            )
            .subscribe((res: ITypeStructure[]) => (this.typestructures = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.exclusionMedicament.id !== undefined) {
            this.subscribeToSaveResponse(this.exclusionMedicamentService.update(this.exclusionMedicament));
        } else {
            this.subscribeToSaveResponse(this.exclusionMedicamentService.create(this.exclusionMedicament));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IExclusionMedicament>>) {
        result.subscribe((res: HttpResponse<IExclusionMedicament>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackTypeStructureById(index: number, item: ITypeStructure) {
        return item.id;
    }
}
