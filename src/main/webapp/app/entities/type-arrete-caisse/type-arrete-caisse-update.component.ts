import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITypeArreteCaisse } from 'app/shared/model/type-arrete-caisse.model';
import { TypeArreteCaisseService } from './type-arrete-caisse.service';
import { JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-type-arrete-caisse-update',
    templateUrl: './type-arrete-caisse-update.component.html'
})
export class TypeArreteCaisseUpdateComponent implements OnInit {
    typeArreteCaisse: ITypeArreteCaisse;
    isSaving: boolean;

    constructor(
        protected typeArreteCaisseService: TypeArreteCaisseService,
        protected activatedRoute: ActivatedRoute,
        private jhiAlertService: JhiAlertService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeArreteCaisse }) => {
            this.typeArreteCaisse = typeArreteCaisse;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typeArreteCaisse.id !== undefined) {
            // this.subscribeToSaveResponse(this.typeArreteCaisseService.update(this.typeArreteCaisse));
            this.typeArreteCaisseService.update(this.typeArreteCaisse).subscribe(
                (res: HttpResponse<ITypeArreteCaisse>) => {
                    this.onSaveSuccessAndShow('Un type arrêté de caisse a été modifié avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            // this.subscribeToSaveResponse(this.typeArreteCaisseService.create(this.typeArreteCaisse));
            this.typeArreteCaisseService.create(this.typeArreteCaisse).subscribe(
                (res: HttpResponse<ITypeArreteCaisse>) => {
                    this.onSaveSuccessAndShow('Un type arrêté de caisse a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeArreteCaisse>>) {
        result.subscribe((res: HttpResponse<ITypeArreteCaisse>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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
