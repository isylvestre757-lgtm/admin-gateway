import { Component, OnInit } from '@angular/core';
import { IPrestationProduit } from 'app/shared/model/prestation-produit.model';
import { ActivatedRoute } from '@angular/router';
import { JhiAlertService } from 'ng-jhipster';
import { PrestationProduitService } from './prestation-produit.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

@Component({
    selector: 'jhi-prestation-produit-update',
    templateUrl: './prestation-produit-update-one.component.html',
    styleUrls: ['./prestation-produit.scss']
})
export class PrestationProduitUpdateOneComponent implements OnInit {
    prestationProduit: IPrestationProduit;
    isSaving: boolean;
    constructor(
        protected activatedRoute: ActivatedRoute,
        protected jhiAlertService: JhiAlertService,
        protected prestationProduitService: PrestationProduitService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ prestationProduit }) => {
            this.prestationProduit = prestationProduit;
        });
        console.log(this.prestationProduit);
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.prestationProduit.id !== undefined) {
            this.subscribeToSaveResponse(this.prestationProduitService.update(this.prestationProduit));
        } else {
            this.subscribeToSaveResponse(this.prestationProduitService.create(this.prestationProduit));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPrestationProduit>>) {
        result.subscribe(
            (res: HttpResponse<IPrestationProduit>) => this.onSaveSuccess(res.body),
            (res: HttpErrorResponse) => this.onSaveError()
        );
    }

    protected onSaveSuccess(presprod: IPrestationProduit) {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
