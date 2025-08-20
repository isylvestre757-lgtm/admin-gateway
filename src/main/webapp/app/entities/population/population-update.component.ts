import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { JhiAlertService } from 'ng-jhipster';
import { IPopulation } from 'app/shared/model/population.model';
import { PopulationService } from './population.service';
import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from 'app/entities/localite';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from 'app/entities/table-valeur';

@Component({
    selector: 'jhi-population-update',
    templateUrl: './population-update.component.html'
})
export class PopulationUpdateComponent implements OnInit {
    population: IPopulation;
    isSaving: boolean;

    localites: ILocalite[];

    tablevaleurs: ITableValeur[];
    dateInsertDp: any;
    dateUpdateDp: any;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected populationService: PopulationService,
        protected localiteService: LocaliteService,
        protected tableValeurService: TableValeurService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ population }) => {
            this.population = population;
        });
        this.localiteService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ILocalite[]>) => mayBeOk.ok),
                map((response: HttpResponse<ILocalite[]>) => response.body)
            )
            .subscribe((res: ILocalite[]) => (this.localites = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.tableValeurService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITableValeur[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITableValeur[]>) => response.body)
            )
            .subscribe((res: ITableValeur[]) => (this.tablevaleurs = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.population.id !== undefined) {
            this.subscribeToSaveResponse(this.populationService.update(this.population));
        } else {
            this.subscribeToSaveResponse(this.populationService.create(this.population));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPopulation>>) {
        result.subscribe((res: HttpResponse<IPopulation>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackLocaliteById(index: number, item: ILocalite) {
        return item.id;
    }

    trackTableValeurById(index: number, item: ITableValeur) {
        return item.id;
    }
}
