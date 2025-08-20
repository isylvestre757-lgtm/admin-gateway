import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITypeService } from 'app/shared/model/type-service.model';
import { TypeServiceService } from './type-service.service';
import { JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-type-service-update',
    templateUrl: './type-service-update.component.html'
})
export class TypeServiceUpdateComponent implements OnInit {
    typeService: ITypeService;
    isSaving: boolean;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected typeServiceService: TypeServiceService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeService }) => {
            this.typeService = typeService;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typeService.id !== undefined) {
            // this.subscribeToSaveResponse(this.typeServiceService.update(this.typeService));
            this.typeServiceService.update(this.typeService).subscribe(
                (res: HttpResponse<ITypeService>) => {
                    this.onSaveSuccessAndShow('Un Type de Service a été modifié avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de modifier ce Type de Service');
                    this.onSaveError();
                }
            );
        } else {
            // this.subscribeToSaveResponse(this.typeServiceService.create(this.typeService));
            this.typeServiceService.create(this.typeService).subscribe(
                (res: HttpResponse<ITypeService>) => {
                    this.onSaveSuccessAndShow('Un Type de Service a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de créer un nouvel Type de Service');
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeService>>) {
        result.subscribe((res: HttpResponse<ITypeService>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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
