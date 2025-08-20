import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IExclusionService } from 'app/shared/model/exclusion-service.model';
import { ExclusionServiceService } from './exclusion-service.service';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { ServiceOffertService } from 'app/entities/service-offert';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { TypeStructureService } from 'app/entities/type-structure';
import { IStructure } from 'app/shared/model/structure.model';
import { StructureService } from 'app/entities/structure';

@Component({
    selector: 'jhi-exclusion-service-update',
    templateUrl: './exclusion-service-update.component.html'
})
export class ExclusionServiceUpdateComponent implements OnInit {
    exclusionService: IExclusionService;
    isSaving: boolean;

    serviceofferts: IServiceOffert[];

    typestructures: ITypeStructure[];

    structures: IStructure[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected exclusionServiceService: ExclusionServiceService,
        protected serviceOffertService: ServiceOffertService,
        protected typeStructureService: TypeStructureService,
        protected structureService: StructureService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ exclusionService }) => {
            this.exclusionService = exclusionService;
        });
        this.serviceOffertService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IServiceOffert[]>) => mayBeOk.ok),
                map((response: HttpResponse<IServiceOffert[]>) => response.body)
            )
            .subscribe((res: IServiceOffert[]) => (this.serviceofferts = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.typeStructureService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypeStructure[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypeStructure[]>) => response.body)
            )
            .subscribe((res: ITypeStructure[]) => (this.typestructures = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.structureService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IStructure[]>) => mayBeOk.ok),
                map((response: HttpResponse<IStructure[]>) => response.body)
            )
            .subscribe((res: IStructure[]) => (this.structures = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.exclusionService.id !== undefined) {
            this.subscribeToSaveResponse(this.exclusionServiceService.update(this.exclusionService));
        } else {
            this.subscribeToSaveResponse(this.exclusionServiceService.create(this.exclusionService));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IExclusionService>>) {
        result.subscribe((res: HttpResponse<IExclusionService>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackTypeStructureById(index: number, item: ITypeStructure) {
        return item.id;
    }

    trackStructureById(index: number, item: IStructure) {
        return item.id;
    }
}
