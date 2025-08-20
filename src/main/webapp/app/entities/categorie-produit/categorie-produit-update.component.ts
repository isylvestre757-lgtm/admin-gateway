import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ICategorieProduit } from 'app/shared/model/categorie-produit.model';
import { CategorieProduitService } from './categorie-produit.service';
import { JhiEventManager, JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-categorie-produit-update',
    templateUrl: './categorie-produit-update.component.html'
})
export class CategorieProduitUpdateComponent implements OnInit {
    categorie: ICategorieProduit;
    isSaving: boolean;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected categorieService: CategorieProduitService,
        protected eventManager: JhiEventManager,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ categorie }) => {
            this.categorie = categorie;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.categorie.id !== undefined) {
            // this.broadcastMessage('updateCategorieProduitSuccess', 'Une catégorie de produit a été modifiée avec succès');
            // this.subscribeToSaveResponse(this.categorieService.update(this.categorie));
            this.categorieService.update(this.categorie).subscribe(
                (res: HttpResponse<ICategorieProduit>) => {
                    this.onSaveSuccessAndShow('Une catégorie de produit a été modifiée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de modifier cette catégorie de produit');
                    this.onSaveError();
                }
            );
        } else {
            // this.broadcastMessage('createCategorieProduitSuccess', 'Une catégorie de produit a été crée avec succès');
            // this.subscribeToSaveResponse(this.categorieService.create(this.categorie));
            this.categorieService.create(this.categorie).subscribe(
                (res: HttpResponse<ICategorieProduit>) => {
                    this.onSaveSuccessAndShow('Une catégorie de produit a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de créer une nouvelle catégorie de produit');
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ICategorieProduit>>) {
        result.subscribe((res: HttpResponse<ICategorieProduit>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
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
