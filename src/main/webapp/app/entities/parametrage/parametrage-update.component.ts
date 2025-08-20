import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { IParametrage } from 'app/shared/model/parametrage.model';
import { ParametrageService } from './parametrage.service';

@Component({
    selector: 'jhi-parametrage-update',
    templateUrl: './parametrage-update.component.html'
})
export class ParametrageUpdateComponent implements OnInit {
    parametrage: IParametrage;
    isSaving: boolean;

    constructor(protected parametrageService: ParametrageService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ parametrage }) => {
            this.parametrage = parametrage;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.parametrage.id !== undefined) {
            this.subscribeToSaveResponse(this.parametrageService.update(this.parametrage));
        } else {
            this.subscribeToSaveResponse(this.parametrageService.create(this.parametrage));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IParametrage>>) {
        result.subscribe((res: HttpResponse<IParametrage>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
