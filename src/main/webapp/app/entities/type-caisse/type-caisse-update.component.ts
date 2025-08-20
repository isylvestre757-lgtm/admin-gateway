import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITypeCaisse } from 'app/shared/model/type-caisse.model';
import { TypeCaisseService } from './type-caisse.service';
import { JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-type-caisse-update',
    templateUrl: './type-caisse-update.component.html'
})
export class TypeCaisseUpdateComponent implements OnInit {
    typeCaisse: ITypeCaisse;
    isSaving: boolean;

    constructor(
        protected typeCaisseService: TypeCaisseService,
        protected activatedRoute: ActivatedRoute,
        private jhiAlertService: JhiAlertService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeCaisse }) => {
            this.typeCaisse = typeCaisse;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typeCaisse.id !== undefined) {
            // this.subscribeToSaveResponse(this.typeCaisseService.update(this.typeCaisse));
            this.typeCaisseService.update(this.typeCaisse).subscribe(
                (res: HttpResponse<ITypeCaisse>) => {
                    this.onSaveSuccessAndShow('Une type de caisse a été modifié avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            // this.subscribeToSaveResponse(this.typeCaisseService.create(this.typeCaisse));
            this.typeCaisseService.create(this.typeCaisse).subscribe(
                (res: HttpResponse<ITypeCaisse>) => {
                    this.onSaveSuccessAndShow('Une type de caisse a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeCaisse>>) {
        result.subscribe((res: HttpResponse<ITypeCaisse>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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
