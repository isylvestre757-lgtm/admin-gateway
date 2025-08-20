import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { ITypeLocalite } from 'app/shared/model/type-localite.model';
import { TypeLocaliteService } from './type-localite.service';

@Component({
    selector: 'jhi-type-localite-update',
    templateUrl: './type-localite-update.component.html'
})
export class TypeLocaliteUpdateComponent implements OnInit {
    typeLocalite: ITypeLocalite;
    isSaving: boolean;
    insertDateDp: any;
    updateDateDp: any;

    constructor(protected typeLocaliteService: TypeLocaliteService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeLocalite }) => {
            this.typeLocalite = typeLocalite;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typeLocalite.id !== undefined) {
            this.subscribeToSaveResponse(this.typeLocaliteService.update(this.typeLocalite));
        } else {
            this.subscribeToSaveResponse(this.typeLocaliteService.create(this.typeLocalite));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeLocalite>>) {
        result.subscribe((res: HttpResponse<ITypeLocalite>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
