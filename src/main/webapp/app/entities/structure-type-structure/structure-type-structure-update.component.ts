import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { StructureTypeStructureService } from './structure-type-structure.service';

@Component({
    selector: 'jhi-structure-type-structure-update',
    templateUrl: './structure-type-structure-update.component.html'
})
export class StructureTypeStructureUpdateComponent implements OnInit {
    structureTypeStructure: IStructureTypeStructure;
    isSaving: boolean;

    constructor(protected structureTypeStructureService: StructureTypeStructureService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ structureTypeStructure }) => {
            this.structureTypeStructure = structureTypeStructure;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.structureTypeStructure.id !== undefined) {
            this.subscribeToSaveResponse(this.structureTypeStructureService.update(this.structureTypeStructure));
        } else {
            this.subscribeToSaveResponse(this.structureTypeStructureService.create(this.structureTypeStructure));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IStructureTypeStructure>>) {
        result.subscribe(
            (res: HttpResponse<IStructureTypeStructure>) => this.onSaveSuccess(),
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
}
