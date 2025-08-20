import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { IAppli } from 'app/shared/model/appli.model';
import { AppliService } from './appli.service';

@Component({
    selector: 'jhi-appli-update',
    templateUrl: './appli-update.component.html'
})
export class AppliUpdateComponent implements OnInit {
    appli: IAppli;
    isSaving: boolean;

    constructor(protected appliService: AppliService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ appli }) => {
            this.appli = appli;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.appli.id !== undefined) {
            this.subscribeToSaveResponse(this.appliService.update(this.appli));
        } else {
            this.subscribeToSaveResponse(this.appliService.create(this.appli));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IAppli>>) {
        result.subscribe((res: HttpResponse<IAppli>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
