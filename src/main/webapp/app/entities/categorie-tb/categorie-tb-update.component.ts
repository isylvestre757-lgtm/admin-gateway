import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ICategorieTB } from 'app/shared/model/categorie-tb.model';
import { CategorieTBService } from './categorie-tb.service';
import { JhiEventManager, JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-categorie-tb-update',
    templateUrl: './categorie-tb-update.component.html'
})
export class CategorieTBUpdateComponent implements OnInit {
    categorie: ICategorieTB;
    isSaving: boolean;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected categorieTBService: CategorieTBService,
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
            // this.broadcastMessage('updateCategorieTBSuccess', 'Une catégorie de produit a été modifiée avec succès');
            // this.subscribeToSaveResponse(this.categorieTBService.update(this.categorie));
            this.categorieTBService.update(this.categorie).subscribe(
                (res: HttpResponse<ICategorieTB>) => {
                    this.onSaveSuccessAndShow('Une catégorie de produit a été modifiée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de modifier cette catégorie de produit');
                    this.onSaveError();
                }
            );
        } else {
            // this.broadcastMessage('createCategorieTBSuccess', 'Une catégorie de produit a été crée avec succès');
            // this.subscribeToSaveResponse(this.categorieTBService.create(this.categorie));
            this.categorieTBService.create(this.categorie).subscribe(
                (res: HttpResponse<ICategorieTB>) => {
                    this.onSaveSuccessAndShow('Une catégorie de produit a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de créer une nouvelle catégorie de produit');
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ICategorieTB>>) {
        result.subscribe((res: HttpResponse<ICategorieTB>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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
