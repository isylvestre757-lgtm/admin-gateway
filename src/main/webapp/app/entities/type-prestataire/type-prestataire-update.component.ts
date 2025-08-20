import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService, JhiEventManager } from 'ng-jhipster';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { TypePrestataireService } from './type-prestataire.service';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from 'app/entities/table-valeur';

@Component({
    selector: 'jhi-type-prestataire-update',
    templateUrl: './type-prestataire-update.component.html'
})
export class TypePrestataireUpdateComponent implements OnInit {
    typePrestataire: ITypePrestataire;
    isSaving: boolean;

    tablevaleurs: ITableValeur[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected typePrestataireService: TypePrestataireService,
        protected tableValeurService: TableValeurService,
        protected eventManager: JhiEventManager,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typePrestataire }) => {
            this.typePrestataire = typePrestataire;
        });
        this.tableValeurService
            .findCategoriePrestatire()
            .pipe(
                filter((mayBeOk: HttpResponse<ITableValeur[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITableValeur[]>) => response.body)
            )
            .subscribe(
                (res: ITableValeur[]) => (this.tablevaleurs = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typePrestataire.id !== undefined) {
            // this.broadcastMessage('updateTypePrestataireSuccess', 'Un type de prestaire a été modifiée avec succès');
            // this.subscribeToSaveResponse(this.typePrestataireService.update(this.typePrestataire));
            this.typePrestataireService.update(this.typePrestataire).subscribe(
                (res: HttpResponse<ITypePrestataire>) => {
                    this.onSaveSuccessAndShow('Un type de prestaire a été modifiée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de modifier ce type de prestaire');
                    this.onSaveError();
                }
            );
        } else {
            // this.broadcastMessage('createTypePrestataireSuccess', 'Un nouvel type de prestaire a été crée avec succès');
            // this.subscribeToSaveResponse(this.typePrestataireService.create(this.typePrestataire));
            this.typePrestataireService.create(this.typePrestataire).subscribe(
                (res: HttpResponse<ITypePrestataire>) => {
                    this.onSaveSuccessAndShow('Un type de prestaire a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de créer un nouvel type de prestaire');
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypePrestataire>>) {
        result.subscribe((res: HttpResponse<ITypePrestataire>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    broadcastMessage(nameMessage: string, contentMessage: string) {
        this.eventManager.broadcast({
            name: nameMessage,
            content: contentMessage
        });
    }

    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }
}
