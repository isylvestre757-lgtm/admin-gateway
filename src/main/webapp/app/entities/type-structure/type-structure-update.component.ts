import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { TypeStructureService } from './type-structure.service';
import { ICategorie } from 'app/shared/model/categorie.model';
import { CategorieService } from 'app/entities/categorie';

@Component({
    selector: 'jhi-type-structure-update',
    templateUrl: './type-structure-update.component.html'
})
export class TypeStructureUpdateComponent implements OnInit {
    typeStructure: ITypeStructure;
    isSaving: boolean;

    categories: ICategorie[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected typeStructureService: TypeStructureService,
        protected categorieService: CategorieService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeStructure }) => {
            this.typeStructure = typeStructure;
        });
        this.categorieService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ICategorie[]>) => mayBeOk.ok),
                map((response: HttpResponse<ICategorie[]>) => response.body)
            )
            .subscribe(
                (res: ICategorie[]) => (this.categories = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typeStructure.id !== undefined) {
            this.subscribeToSaveResponse(this.typeStructureService.update(this.typeStructure));
        } else {
            this.subscribeToSaveResponse(this.typeStructureService.create(this.typeStructure));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeStructure>>) {
        result.subscribe((res: HttpResponse<ITypeStructure>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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
}
