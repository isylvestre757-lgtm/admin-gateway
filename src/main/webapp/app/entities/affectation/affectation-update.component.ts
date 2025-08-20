import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { IAffectation } from 'app/shared/model/affectation.model';
import { AffectationService } from './affectation.service';

@Component({
    selector: 'jhi-affectation-update',
    templateUrl: './affectation-update.component.html'
})
export class AffectationUpdateComponent implements OnInit {
    affectation: IAffectation;
    isSaving: boolean;

    constructor(protected affectationService: AffectationService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ affectation }) => {
            this.affectation = affectation;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.affectation.id !== undefined) {
            this.subscribeToSaveResponse(this.affectationService.update(this.affectation));
        } else {
            this.subscribeToSaveResponse(this.affectationService.create(this.affectation));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IAffectation>>) {
        result.subscribe((res: HttpResponse<IAffectation>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
