import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IExclusionPrestation } from 'app/shared/model/exclusion-prestation.model';
import { ExclusionPrestationService } from './exclusion-prestation.service';
import { IPrestation } from 'app/shared/model/prestation.model';
import { PrestationService } from 'app/entities/prestation';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { TypeStructureService } from 'app/entities/type-structure';

@Component({
    selector: 'jhi-exclusion-prestation-update',
    templateUrl: './exclusion-prestation-update.component.html'
})
export class ExclusionPrestationUpdateComponent implements OnInit {
    exclusionPrestation: IExclusionPrestation;
    isSaving: boolean;

    prestations: IPrestation[];

    typestructures: ITypeStructure[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected exclusionPrestationService: ExclusionPrestationService,
        protected prestationService: PrestationService,
        protected typeStructureService: TypeStructureService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ exclusionPrestation }) => {
            this.exclusionPrestation = exclusionPrestation;
        });
        this.prestationService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IPrestation[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPrestation[]>) => response.body)
            )
            .subscribe((res: IPrestation[]) => (this.prestations = res), (res: HttpErrorResponse) => this.onError(res.message));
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
        if (this.exclusionPrestation.id !== undefined) {
            this.subscribeToSaveResponse(this.exclusionPrestationService.update(this.exclusionPrestation));
        } else {
            this.subscribeToSaveResponse(this.exclusionPrestationService.create(this.exclusionPrestation));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IExclusionPrestation>>) {
        result.subscribe((res: HttpResponse<IExclusionPrestation>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackPrestationById(index: number, item: IPrestation) {
        return item.id;
    }

    trackTypeStructureById(index: number, item: ITypeStructure) {
        return item.id;
    }
}
