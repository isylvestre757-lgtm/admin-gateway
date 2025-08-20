import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITypeBilletage } from 'app/shared/model/type-billetage.model';
import { TypeBilletageService } from './type-billetage.service';

@Component({
    selector: 'jhi-type-billetage-update',
    templateUrl: './type-billetage-update.component.html'
})
export class TypeBilletageUpdateComponent implements OnInit {
    typeBilletage: ITypeBilletage;
    isSaving: boolean;

    constructor(protected typeBilletageService: TypeBilletageService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeBilletage }) => {
            this.typeBilletage = typeBilletage;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typeBilletage.id !== undefined) {
            this.subscribeToSaveResponse(this.typeBilletageService.update(this.typeBilletage));
        } else {
            this.subscribeToSaveResponse(this.typeBilletageService.create(this.typeBilletage));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeBilletage>>) {
        result.subscribe((res: HttpResponse<ITypeBilletage>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
