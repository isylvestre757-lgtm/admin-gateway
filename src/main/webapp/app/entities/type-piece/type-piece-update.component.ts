import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITypePiece } from 'app/shared/model/type-piece.model';
import { TypePieceService } from './type-piece.service';
import { JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-type-piece-update',
    templateUrl: './type-piece-update.component.html'
})
export class TypePieceUpdateComponent implements OnInit {
    typePiece: ITypePiece;
    isSaving: boolean;

    constructor(
        protected typePieceService: TypePieceService,
        protected activatedRoute: ActivatedRoute,
        private jhiAlertService: JhiAlertService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typePiece }) => {
            this.typePiece = typePiece;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typePiece.id !== undefined) {
            // this.subscribeToSaveResponse(this.typePieceService.update(this.typePiece));
            this.typePieceService.update(this.typePiece).subscribe(
                (res: HttpResponse<ITypePiece>) => {
                    this.onSaveSuccessAndShow('Une type de pièce a été modifié avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            // this.subscribeToSaveResponse(this.typePieceService.create(this.typePiece));
            this.typePieceService.create(this.typePiece).subscribe(
                (res: HttpResponse<ITypePiece>) => {
                    this.onSaveSuccessAndShow('Une type de pièce a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypePiece>>) {
        result.subscribe((res: HttpResponse<ITypePiece>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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
