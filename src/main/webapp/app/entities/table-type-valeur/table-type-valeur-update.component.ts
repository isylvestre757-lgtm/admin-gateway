import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITableTypeValeur } from 'app/shared/model/table-type-valeur.model';
import { TableTypeValeurService } from './table-type-valeur.service';
import { JhiEventManager, JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-table-type-valeur-update',
    templateUrl: './table-type-valeur-update.component.html'
})
export class TableTypeValeurUpdateComponent implements OnInit {
    tableTypeValeur: ITableTypeValeur;
    isSaving: boolean;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected tableTypeValeurService: TableTypeValeurService,
        protected activatedRoute: ActivatedRoute,
        protected eventManager: JhiEventManager
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ tableTypeValeur }) => {
            this.tableTypeValeur = tableTypeValeur;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.tableTypeValeur.id !== undefined) {
            /* //this.subscribeToSaveResponse(this.tableTypeValeurService.update(this.tableTypeValeur));
            this.tableTypeValeurService.update(this.tableTypeValeur).subscribe(
                (res: HttpResponse<ITableTypeValeur>) => {
                    this.eventManager.broadcast({
                        name: 'tableTypeValeurUpdate',
                        content: 'Mise à jour de la Table Type Valeur effectuée.'
                    });

                    this.onSaveSuccess();
                },
                (res: HttpErrorResponse) => this.onSaveError()
            ); */
            this.subscribeToUpdateResponse(this.tableTypeValeurService.update(this.tableTypeValeur));
        } else {
            this.subscribeToSaveResponse(this.tableTypeValeurService.create(this.tableTypeValeur));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITableTypeValeur>>) {
        result.subscribe((res: HttpResponse<ITableTypeValeur>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.jhiAlertService.success('Un nouveau type de table valeur a été crée avec succès.', null, null);
        this.previousState();
    }

    protected onSaveError() {
        this.jhiAlertService.error('Echec création du type de table valeur.', null, null);
        this.isSaving = false;
    }

    protected subscribeToUpdateResponse(result: Observable<HttpResponse<ITableTypeValeur>>) {
        result.subscribe((res: HttpResponse<ITableTypeValeur>) => this.onUpdateSuccess(), (res: HttpErrorResponse) => this.onUpdateError());
    }

    protected onUpdateSuccess() {
        this.isSaving = false;
        this.jhiAlertService.success('Mise à jour du type de table Valeur effectuée.', null, null);
        this.previousState();
    }

    protected onUpdateError() {
        this.jhiAlertService.error('Echec mise à jour du type de table valeur.', null, null);
        this.isSaving = false;
    }
}
