import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService, JhiEventManager } from 'ng-jhipster';
import { ITarif } from 'app/shared/model/tarif.model';
import { TarifService } from './tarif.service';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { PrestataireService } from 'app/entities/prestataire';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { TypePrestataireService } from 'app/entities/type-prestataire';
import { PrestationService } from '../prestation';
import { IPrestation } from 'app/shared/model/prestation.model';

@Component({
    selector: 'jhi-tarif-update',
    templateUrl: './tarif-update.component.html'
})
export class TarifUpdateComponent implements OnInit {
    tarif: ITarif;
    isSaving: boolean;

    prestataires: IPrestataire[];

    typeprestataires: ITypePrestataire[];

    tarifs: ITarif[];

    prestations: IPrestation[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected tarifService: TarifService,
        protected prestataireService: PrestataireService,
        protected typePrestataireService: TypePrestataireService,
        protected prestationService: PrestationService,
        protected eventManager: JhiEventManager,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ tarif }) => {
            this.tarif = tarif;
        });
        this.prestataireService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IPrestataire[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPrestataire[]>) => response.body)
            )
            .subscribe((res: IPrestataire[]) => (this.prestataires = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.typePrestataireService.queryList().subscribe(
            (res: HttpResponse<ITypePrestataire[]>) => {
                this.typeprestataires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.tarifService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITarif[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITarif[]>) => response.body)
            )
            .subscribe((res: ITarif[]) => (this.tarifs = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.prestationService
            .queryList()
            .subscribe(
                (res: HttpResponse<IPrestation[]>) => (this.prestations = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.tarif.id !== undefined) {
            if (this.tarif.tarifMin <= this.tarif.tarifMax) {
                // this.broadcastMessage('updateTarifSuccess', 'Un tarif a été modifiée avec succès');
                // this.subscribeToSaveResponse(this.tarifService.update(this.tarif));
                this.tarifService.update(this.tarif).subscribe(
                    (res: HttpResponse<ITarif>) => {
                        this.onSaveSuccessAndShow('Un tarif a été modifié avec succès');
                    },
                    (res: HttpErrorResponse) => {
                        this.onSaveError();
                    }
                );
            } else {
                this.jhiAlertService.error('le tarif min doit être inférieur au tarif max');
                this.isSaving = false;
            }
        } else {
            if (this.tarif.tarifMin <= this.tarif.tarifMax) {
                // this.broadcastMessage('createTarifSuccess', 'Un tarif a été crée avec succès');
                // this.subscribeToSaveResponse(this.tarifService.create(this.tarif));
                this.tarifService.create(this.tarif).subscribe(
                    (res: HttpResponse<ITarif>) => {
                        this.onSaveSuccessAndShow('Un tarif a été crée avec succès');
                    },
                    (res: HttpErrorResponse) => {
                        this.onSaveError();
                    }
                );
            } else {
                this.jhiAlertService.error('le tarif min doit être inférieur au tarif max');
                this.isSaving = false;
            }
        }
    }

    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITarif>>) {
        result.subscribe((res: HttpResponse<ITarif>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackPrestataireById(index: number, item: IPrestataire) {
        return item.id;
    }

    trackTypePrestataireById(index: number, item: ITypePrestataire) {
        return item.id;
    }

    trackTarifById(index: number, item: ITarif) {
        return item.id;
    }

    trackPrestationById(index: number, item: IPrestation) {
        return item.id;
    }

    broadcastMessage(nameMessage: string, contentMessage: string) {
        this.eventManager.broadcast({
            name: nameMessage,
            content: contentMessage
        });
    }
}
