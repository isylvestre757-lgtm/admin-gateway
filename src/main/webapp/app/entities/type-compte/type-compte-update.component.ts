import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITypeCompte } from 'app/shared/model/type-compte.model';
import { TypeCompteService } from './type-compte.service';

@Component({
    selector: 'jhi-type-compte-update',
    templateUrl: './type-compte-update.component.html'
})
export class TypeCompteUpdateComponent implements OnInit {
    typeCompte: ITypeCompte;
    isSaving: boolean;

    constructor(protected typeCompteService: TypeCompteService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeCompte }) => {
            this.typeCompte = typeCompte;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typeCompte.id !== undefined) {
            this.subscribeToSaveResponse(this.typeCompteService.update(this.typeCompte));
        } else {
            this.subscribeToSaveResponse(this.typeCompteService.create(this.typeCompte));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeCompte>>) {
        result.subscribe((res: HttpResponse<ITypeCompte>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
