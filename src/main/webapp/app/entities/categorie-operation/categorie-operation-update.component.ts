import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ICategorieOperation } from 'app/shared/model/categorie-operation.model';
import { CategorieOperationService } from './categorie-operation.service';

@Component({
    selector: 'jhi-categorie-operation-update',
    templateUrl: './categorie-operation-update.component.html'
})
export class CategorieOperationUpdateComponent implements OnInit {
    categorieOperation: ICategorieOperation;
    isSaving: boolean;

    constructor(protected categorieOperationService: CategorieOperationService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ categorieOperation }) => {
            this.categorieOperation = categorieOperation;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.categorieOperation.id !== undefined) {
            this.subscribeToSaveResponse(this.categorieOperationService.update(this.categorieOperation));
        } else {
            this.subscribeToSaveResponse(this.categorieOperationService.create(this.categorieOperation));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ICategorieOperation>>) {
        result.subscribe((res: HttpResponse<ICategorieOperation>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
