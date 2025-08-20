import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ICategorieDepense } from 'app/shared/model/categorie-depense.model';
import { CategorieDepenseService } from './categorie-depense.service';

@Component({
    selector: 'jhi-categorie-depense-update',
    templateUrl: './categorie-depense-update.component.html'
})
export class CategorieDepenseUpdateComponent implements OnInit {
    categorieDepense: ICategorieDepense;
    isSaving: boolean;

    constructor(protected categorieDepenseService: CategorieDepenseService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ categorieDepense }) => {
            this.categorieDepense = categorieDepense;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.categorieDepense.id !== undefined) {
            this.subscribeToSaveResponse(this.categorieDepenseService.update(this.categorieDepense));
        } else {
            this.subscribeToSaveResponse(this.categorieDepenseService.create(this.categorieDepense));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ICategorieDepense>>) {
        result.subscribe((res: HttpResponse<ICategorieDepense>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
