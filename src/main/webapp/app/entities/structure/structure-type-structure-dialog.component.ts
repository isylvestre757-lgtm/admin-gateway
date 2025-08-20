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
    selector: 'jhi-structure-type-structure-add',
    templateUrl: './structure-type-structure-dialog.component.html'
})
export class StructureTypeStructurePopupComponent implements OnInit {
    @Output() clickevent = new EventEmitter<string>();
    @Input() structureTypeStructure: any;
    isSaving: boolean;

    //structureTypeStructure: IStructureTypeStructure;

    v_categorie: number;
    categories: ICategorie[];
    typestructures: ITypeStructure[];
    typestructuresCategorie: ITypeStructure[];
    v_structure: string;
    typestructures_aGerer: ITypeStructure[]; //Pour exclure ceux déjà ajoutés

    constructor(
        protected structureService: StructureService,
        protected typeStructureService: TypeStructureService,
        protected categorieService: CategorieService,
        protected structureTypeStructureService: StructureTypeStructureService,
        private activeModal: NgbActiveModal
    ) {}

    ngOnInit() {
        this.isSaving = false;

        this.typeStructureService.query().subscribe(
            (res: HttpResponse<ITypeStructure[]>) => {
                this.typestructures = res.body;
                this.typestructuresCategorie = [];
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.categorieService.query().subscribe(
            (res: HttpResponse<ICategorie[]>) => {
                this.categories = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.typeStructureService.queryTypeStructuresAGerer({ structureId: this.structureTypeStructure.structure.id }).subscribe(
            (res: HttpResponse<ITypeStructure[]>) => {
                this.typestructures_aGerer = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    previousState() {
        window.history.back();
    }

    save() {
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

    getTypestructuresCategorie(id: number) {
        this.typestructuresCategorie = [];
        this.typestructuresCategorie = this.typestructures.filter(typestructure => typestructure.categorie.id === id); //Premier filtre

        for (const ts of this.typestructures_aGerer) {
            this.typestructuresCategorie = this.typestructuresCategorie.filter(typestructure => typestructure.id !== ts.id); //Deuxieme filtre
        }
    }

    trackCategorieById(index: number, item: ICategorie) {
        return item.id;
    }

    trackTypeStructureById(index: number, item: ITypeStructure) {
        return item.id;
    }
}
