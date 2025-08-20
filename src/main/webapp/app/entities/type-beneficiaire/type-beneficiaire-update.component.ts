import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { ITypeBeneficiaire, TypeBeneficiaire } from 'app/shared/model/type-beneficiaire.model';
import { TypeBeneficiaireService } from './type-beneficiaire.service';
import { StructureService } from '../structure';
import { IStructure } from 'app/shared/model/structure.model';
import { JhiAlertService } from 'ng-jhipster';
import { TypeStructureService } from '../type-structure';

@Component({
    selector: 'jhi-type-beneficiaire-update',
    templateUrl: './type-beneficiaire-update.component.html'
})
export class TypeBeneficiaireUpdateComponent implements OnInit {
    typeBeneficiaire: ITypeBeneficiaire;
    isSaving: boolean;
    totalItems: any;
    queryCount: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;
    structures: any;

    constructor(
        protected typeBeneficiaireService: TypeBeneficiaireService,
        protected activatedRoute: ActivatedRoute,
        protected structureService: StructureService,
        protected jhiAlertService: JhiAlertService 
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeBeneficiaire }) => {
            console.log("-------------------------",this.typeBeneficiaire);
            this.typeBeneficiaire = typeBeneficiaire;

            this.structureService.query().subscribe(
                (res: HttpResponse<IStructure[]>) => {
                    this.structures = res.body;                   
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typeBeneficiaire.id !== undefined && this.typeBeneficiaire.structure.code !== undefined) {
            /*console.log("code++++++++"+this.typeBeneficiaire.codeStructure)*/
            this.subscribeToSaveResponse(this.typeBeneficiaireService.update(this.typeBeneficiaire));
        } else {
            this.subscribeToSaveResponse(this.typeBeneficiaireService.create(this.typeBeneficiaire));
        }
    }

    loadStructure() {
        this.structureService
            .query({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IStructure[]>) => this.paginateStructures(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    protected paginateStructures(data: IStructure[], headers: HttpHeaders) {
        this.totalItems = data.length;
        this.queryCount = this.totalItems;
        this.structures = data;
        // for (const s of this.structures) {
        //     console.log('objet structure' + s.code);
        // }
    }
    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }
    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeBeneficiaire>>) {
        result.subscribe((res: HttpResponse<ITypeBeneficiaire>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    onChange(codeStructur) {
        /* console.log(codeStructur); */
        if (codeStructur !== '') {
            this.typeBeneficiaire.structure.code = codeStructur;
        } else {
            this.onError('selectionnez une structure');
        }
    }

    trackStructureById(index: number, item: IStructure) {
        return item.id;
    }
}
