import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { IPartenaireCtm } from 'app/shared/model/partenaire-ctm.model';
import { PartenaireCtmService } from './partenaire-ctm.service';

@Component({
    selector: 'jhi-partenaire-ctm-update',
    templateUrl: './partenaire-ctm-update.component.html'
})
export class PartenaireCtmUpdateComponent implements OnInit {
    partenaireCtm: IPartenaireCtm;
    isSaving: boolean;

    constructor(protected partenaireCtmService: PartenaireCtmService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ partenaireCtm }) => {
            this.partenaireCtm = partenaireCtm;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.partenaireCtm.id !== undefined) {
            this.subscribeToSaveResponse(this.partenaireCtmService.update(this.partenaireCtm));
        } else {
            this.subscribeToSaveResponse(this.partenaireCtmService.create(this.partenaireCtm));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPartenaireCtm>>) {
        result.subscribe((res: HttpResponse<IPartenaireCtm>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
