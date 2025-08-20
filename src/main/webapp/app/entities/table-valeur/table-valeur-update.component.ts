import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from './table-valeur.service';
import { ITableTypeValeur } from 'app/shared/model/table-type-valeur.model';
import { TableTypeValeurService } from '../table-type-valeur';
import { JhiEventManager } from 'ng-jhipster';

@Component({
    selector: 'jhi-table-valeur-update',
    templateUrl: './table-valeur-update.component.html'
})
export class TableValeurUpdateComponent implements OnInit {
    tableValeur: ITableValeur;
    isSaving: boolean;

    tableTypeValeurs: ITableTypeValeur[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected tableValeurService: TableValeurService,
        protected tableTypeValeurService: TableTypeValeurService,
        protected activatedRoute: ActivatedRoute,
        protected eventManager: JhiEventManager
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ tableValeur }) => {
            this.tableValeur = tableValeur;
        });
        this.tableTypeValeurService
            .getListTableTypeValeur()
            .pipe(
                filter((mayBeOk: HttpResponse<ITableTypeValeur[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITableTypeValeur[]>) => response.body)
            )
            .subscribe(
                (res: ITableTypeValeur[]) => (this.tableTypeValeurs = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.tableValeur.id !== undefined) {
            //this.broadcastMessage('tableValeurUpdate', 'Mise à jour de la Table Valeur effectuée.');
            this.subscribeToUpdateResponse(this.tableValeurService.update(this.tableValeur));
            // this.tableValeurService.update(this.tableValeur).subscribe(
            //     (res: HttpResponse<ITableValeur>) => {
            //         this.eventManager.broadcast({
            //             name: 'tableValeurUpdate',
            //             content: 'Mise à jour de la Table Valeur effectuée.'
            //         });

            //         this.onSaveSuccess();
            //     },
            //     (res: HttpErrorResponse) => this.onSaveError()
            // );
        } else {
            //this.broadcastMessage('tableValeurCreate', 'Une nouvelle table valeur a été crée avec succès.');
            this.subscribeToSaveResponse(this.tableValeurService.create(this.tableValeur));
        }
    }

    broadcastMessage(nameMessage: string, contentMessage: string) {
        this.eventManager.broadcast({
            name: nameMessage,
            content: contentMessage
        });
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITableValeur>>) {
        result.subscribe((res: HttpResponse<ITableValeur>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.jhiAlertService.success('Une nouvelle table valeur a été crée avec succès.', null, null);
        this.previousState();
    }

    protected onSaveError() {
        this.jhiAlertService.error('Echec création table valeur.', null, null);
        this.isSaving = false;
    }

    protected subscribeToUpdateResponse(result: Observable<HttpResponse<ITableValeur>>) {
        result.subscribe((res: HttpResponse<ITableValeur>) => this.onUpdateSuccess(), (res: HttpErrorResponse) => this.onUpdateError());
    }

    protected onUpdateSuccess() {
        this.isSaving = false;
        this.jhiAlertService.success('Mise à jour de la Table Valeur effectuée.', null, null);
        this.previousState();
    }

    protected onUpdateError() {
        this.jhiAlertService.error('Echec mise à jour table valeur.', null, null);
        this.isSaving = false;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackTableTypeValeurById(index: number, item: ITableTypeValeur) {
        return item.id;
    }
}
