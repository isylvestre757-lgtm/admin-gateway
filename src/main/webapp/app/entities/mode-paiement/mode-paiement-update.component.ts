import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JhiAlertService } from 'ng-jhipster';

import { IModePaiement } from 'app/shared/model/mode-paiement.model';
import { ModePaiementService } from './mode-paiement.service';
import { IPartenaireCtm } from 'app/shared/model/partenaire-ctm.model';
import { PartenaireCtmService } from 'app/entities/partenaire-ctm';

@Component({
    selector: 'jhi-mode-paiement-update',
    templateUrl: './mode-paiement-update.component.html'
})
export class ModePaiementUpdateComponent implements OnInit {
    modePaiement: IModePaiement;
    isSaving: boolean;

    partenairectms: IPartenaireCtm[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected modePaiementService: ModePaiementService,
        protected partenaireCtmService: PartenaireCtmService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ modePaiement }) => {
            this.modePaiement = modePaiement;
        });
        this.partenaireCtmService.query().subscribe(
            (res: HttpResponse<IPartenaireCtm[]>) => {
                this.partenairectms = res.body.sort((a, b) => (a.name < b.name ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.modePaiement.id !== undefined) {
            this.subscribeToSaveResponse(this.modePaiementService.update(this.modePaiement));
        } else {
            this.subscribeToSaveResponse(this.modePaiementService.create(this.modePaiement));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IModePaiement>>) {
        result.subscribe((res: HttpResponse<IModePaiement>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackPartenaireCtmById(index: number, item: IPartenaireCtm) {
        return item.id;
    }
}
