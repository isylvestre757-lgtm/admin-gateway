import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITypeMoyenPaiement } from 'app/shared/model/type-moyen-paiement.model';
import { TypeMoyenPaiementService } from './type-moyen-paiement.service';

@Component({
    selector: 'jhi-type-moyen-paiement-update',
    templateUrl: './type-moyen-paiement-update.component.html'
})
export class TypeMoyenPaiementUpdateComponent implements OnInit {
    typeMoyenPaiement: ITypeMoyenPaiement;
    isSaving: boolean;

    constructor(protected typeMoyenPaiementService: TypeMoyenPaiementService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeMoyenPaiement }) => {
            this.typeMoyenPaiement = typeMoyenPaiement;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typeMoyenPaiement.id !== undefined) {
            this.subscribeToSaveResponse(this.typeMoyenPaiementService.update(this.typeMoyenPaiement));
        } else {
            this.subscribeToSaveResponse(this.typeMoyenPaiementService.create(this.typeMoyenPaiement));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeMoyenPaiement>>) {
        result.subscribe((res: HttpResponse<ITypeMoyenPaiement>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
