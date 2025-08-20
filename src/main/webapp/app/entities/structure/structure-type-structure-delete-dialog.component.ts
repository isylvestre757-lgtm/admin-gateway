import { Component, OnInit, Output, Input, EventEmitter } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { StructureTypeStructure, IStructureTypeStructure } from 'app/shared/model/structure-type-structure.model';
import { StructureTypeStructureService } from '../structure-type-structure';
import { ICategorie } from 'app/shared/model/categorie.model';
import { StructureService } from './structure.service';
import { TypeStructureService } from '../type-structure/type-structure.service';
import { CategorieService } from '../categorie/categorie.service';

@Component({
    selector: 'jhi-structure-type-structure-delete',
    templateUrl: './structure-type-structure-delete-dialog.component.html'
})
export class StructureTypeStructureDeletePopupComponent implements OnInit {
    @Output() clickevent = new EventEmitter<string>();
    @Input() typeStructureCode: any;
    isSaving: boolean;

    constructor(
        protected structureService: StructureService,
        protected typeStructureService: TypeStructureService,
        protected categorieService: CategorieService,
        protected structureTypeStructureService: StructureTypeStructureService,
        private activeModal: NgbActiveModal
    ) {}

    ngOnInit() {
        this.isSaving = false;

        /*  this.activatedRoute.data.subscribe(({ structureTypeStructure }) => {
            this.structureTypeStructure = structureTypeStructure;
        }); */
    }

    previousState() {
        window.history.back();
    }

    confirmDelete() {
        this.isSaving = true;
        this.clickevent.emit('success ajout');
        this.activeModal.dismiss('Succès');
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

    protected onError(errorMessage: string) {
        // this.jhiAlertService.error(errorMessage, null, null);
    }

    close() {
        this.clickevent.emit('closed');
        this.activeModal.dismiss('Succès');
    }
}
