import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IParametrageStructure } from 'app/shared/model/parametrage-structure.model';
import { ParametrageStructureService } from './parametrage-structure.service';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from 'app/entities/table-valeur';
import { IStructure } from 'app/shared/model/structure.model';
import { StructureService } from 'app/entities/structure';
import { StateStorageService } from 'app/core';

@Component({
    selector: 'jhi-parametrage-structure-update',
    templateUrl: './parametrage-structure-update.component.html'
})
export class ParametrageStructureUpdateComponent implements OnInit {
    parametrageStructure: IParametrageStructure;
    isSaving: boolean;
    idStructure: number;
    id_structure_connect: number;

    tablevaleurs: ITableValeur[];

    structures: IStructure[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected parametrageStructureService: ParametrageStructureService,
        protected tableValeurService: TableValeurService,
        protected structureService: StructureService,
        private stateStorageService: StateStorageService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
        this.activatedRoute.data.subscribe(({ parametrageStructure }) => {
            this.parametrageStructure = parametrageStructure;
        });
        this.tableValeurService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITableValeur[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITableValeur[]>) => response.body)
            )
            .subscribe((res: ITableValeur[]) => (this.tablevaleurs = res), (res: HttpErrorResponse) => this.onError(res.message));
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
        if (this.parametrageStructure.id !== undefined) {
            //UPDATE PARAMSTRUCTURE
            this.parametrageStructure.structure = this.id_structure_connect;
            this.subscribeToSaveResponse(this.parametrageStructureService.update(this.parametrageStructure));
        } else {
            //NOUVELLE PARAMSTRUCTURE
            this.parametrageStructure.structure = this.id_structure_connect;
            this.subscribeToSaveResponse(this.parametrageStructureService.create(this.parametrageStructure));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IParametrageStructure>>) {
        result.subscribe(
            (res: HttpResponse<IParametrageStructure>) => this.onSaveSuccess(),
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
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackTableValeurById(index: number, item: ITableValeur) {
        return item.id;
    }

    trackStructureById(index: number, item: IStructure) {
        return item.id;
    }
}
