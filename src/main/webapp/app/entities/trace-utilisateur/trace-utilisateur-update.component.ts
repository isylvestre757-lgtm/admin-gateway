import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { ITraceUtilisateur } from 'app/shared/model/trace-utilisateur.model';
import { TraceUtilisateurService } from './trace-utilisateur.service';

@Component({
    selector: 'jhi-trace-utilisateur-update',
    templateUrl: './trace-utilisateur-update.component.html'
})
export class TraceUtilisateurUpdateComponent implements OnInit {
    traceUtilisateur: ITraceUtilisateur;
    isSaving: boolean;
    dateInsertDp: any;
    dateLastUpdateDp: any;

    constructor(protected traceUtilisateurService: TraceUtilisateurService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ traceUtilisateur }) => {
            this.traceUtilisateur = traceUtilisateur;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.traceUtilisateur.id !== undefined) {
            this.subscribeToSaveResponse(this.traceUtilisateurService.update(this.traceUtilisateur));
        } else {
            this.subscribeToSaveResponse(this.traceUtilisateurService.create(this.traceUtilisateur));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITraceUtilisateur>>) {
        result.subscribe((res: HttpResponse<ITraceUtilisateur>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
