import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService, JhiEventManager } from 'ng-jhipster';
import { IProduit } from 'app/shared/model/produit.model';
import { ProduitService } from './produit.service';
import { ICategorie } from 'app/shared/model/categorie.model';
import { CategorieProduitService } from 'app/entities/categorie-produit';

@Component({
    selector: 'jhi-produit-update',
    templateUrl: './produit-update.component.html'
})
export class ProduitUpdateComponent implements OnInit {
    produit: IProduit;
    isSaving: boolean;

    categories: ICategorie[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected eventManager: JhiEventManager,
        protected produitService: ProduitService,
        protected categorieService: CategorieProduitService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ produit }) => {
            this.produit = produit;
        });
        this.categorieService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ICategorie[]>) => mayBeOk.ok),
                map((response: HttpResponse<ICategorie[]>) => response.body)
            )
            .subscribe((res: ICategorie[]) => (this.categories = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.produit.id !== undefined) {
            // this.broadcastMessage('updateProduitSuccess', 'Un produit a été modifiée avec succès');
            // this.subscribeToSaveResponse(this.produitService.update(this.produit));
            this.produitService.update(this.produit).subscribe(
                (res: HttpResponse<IProduit>) => {
                    this.onSaveSuccessAndShow('Un produit a été modifiée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de modifier ce produit');
                    this.onSaveError();
                }
            );
        } else {
            // this.broadcastMessage('createProduitSuccess', 'Un produit a été crée avec succès');
            // this.subscribeToSaveResponse(this.produitService.create(this.produit));
            this.produitService.create(this.produit).subscribe(
                (res: HttpResponse<IProduit>) => {
                    this.onSaveSuccessAndShow('Un produit a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de créer un nouvel produit');
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IProduit>>) {
        result.subscribe((res: HttpResponse<IProduit>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackCategorieById(index: number, item: ICategorie) {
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
