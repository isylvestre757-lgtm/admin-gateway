import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ICompteSchema } from 'app/shared/model/compte-schema.model';
import { CompteSchemaService } from './compte-schema.service';
import { JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-compte-schema-update',
    templateUrl: './compte-schema-update.component.html'
})
export class CompteSchemaUpdateComponent implements OnInit {
    compteSchema: ICompteSchema;
    isSaving: boolean;

    constructor(
        protected compteSchemaService: CompteSchemaService,
        protected activatedRoute: ActivatedRoute,
        private jhiAlertService: JhiAlertService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ compteSchema }) => {
            this.compteSchema = compteSchema;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.compteSchema.id !== undefined) {
            // this.subscribeToSaveResponse(this.compteSchemaService.update(this.compteSchema));
            this.compteSchemaService.update(this.compteSchema).subscribe(
                (res: HttpResponse<ICompteSchema>) => {
                    this.onSaveSuccessAndShow('Un Compte Schéma a été modifié avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            // this.subscribeToSaveResponse(this.compteSchemaService.create(this.compteSchema));
            this.compteSchemaService.create(this.compteSchema).subscribe(
                (res: HttpResponse<ICompteSchema>) => {
                    this.onSaveSuccessAndShow('Un Compte Schéma a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ICompteSchema>>) {
        result.subscribe((res: HttpResponse<ICompteSchema>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }
}
