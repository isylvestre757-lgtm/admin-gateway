import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService, JhiEventManager } from 'ng-jhipster';
import { IPointFacturation } from 'app/shared/model/point-facturation.model';
import { PointFacturationService } from './point-facturation.service';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { PrestataireService } from 'app/entities/prestataire';
import { InfosPrestataireDto } from 'app/shared/dto/infosPrestataireDto';

@Component({
    selector: 'jhi-point-facturation-update',
    templateUrl: './point-facturation-update.component.html',
    styleUrls: ['./point-facturation.scss']
})
export class PointFacturationUpdateComponent implements OnInit {
    pointFacturation: IPointFacturation;
    isSaving: boolean;

    prestataires: IPrestataire[];
    prestataire: IPrestataire;

    keyword = 'libelleStructure';
    initialValue: any;

    infosPrestataires: InfosPrestataireDto[];
    infosALLPrestataires: InfosPrestataireDto[];
    constructor(
        protected jhiAlertService: JhiAlertService,
        protected pointFacturationService: PointFacturationService,
        protected prestataireService: PrestataireService,
        protected activatedRoute: ActivatedRoute,
        protected eventManager: JhiEventManager
    ) {}

    ngOnInit() {
        this.infosALLPrestataires = [];
        this.infosPrestataires = [];

        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ pointFacturation }) => {
            this.pointFacturation = pointFacturation;
            if (this.pointFacturation.prestataire !== null && this.pointFacturation.prestataire !== undefined) {
                this.prestataire = this.pointFacturation.prestataire;
                this.initialValue = this.pointFacturation.prestataire.structure.libelle;
                console.log('prestataire  11111' + this.prestataire);
            } else {
                this.initialValue = '';
            }
        });
        this.prestataireService.findInfosPrestataires().subscribe(
            (res: HttpResponse<InfosPrestataireDto[]>) => {
                this.infosALLPrestataires = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.pointFacturation.id !== undefined) {
            if (this.prestataire !== null && this.prestataire !== undefined) {
                this.pointFacturation.prestataire = this.prestataire;
                console.log(this.pointFacturation);
                // this.subscribeToSaveResponse(this.pointFacturationService.update(this.pointFacturation));
                // this.broadcastMessage('updatePointFacturationSuccess', 'Un point de facturation a été modifiée avec succès');
                this.pointFacturationService.update(this.pointFacturation).subscribe(
                    (res: HttpResponse<IPointFacturation>) => {
                        // this.broadcastMessage('updatePointFacturationSuccess', 'Un point de facturation a été modifiée avec succès');
                        // this.onSaveSuccess();
                        this.onSaveSuccessAndShow('Un point de facturation a été modifié avec succès');
                    },
                    (res: HttpErrorResponse) => {
                        // this.jhiAlertService.error('impossible de modifier ce Point de Facturation');
                        this.onSaveError();
                    }
                );
            } else {
                this.jhiAlertService.error('veuillez choisir un prestataire');
                this.isSaving = false;
            }
        } else {
            if (this.prestataire !== null && this.prestataire !== undefined) {
                this.pointFacturation.prestataire = this.prestataire;
                // this.subscribeToSaveResponse(this.pointFacturationService.create(this.pointFacturation));
                // this.broadcastMessage('createPointFacturationSuccess', 'Un nouvel point de facturation a été crée avec succès');
                this.pointFacturationService.create(this.pointFacturation).subscribe(
                    (res: HttpResponse<IPointFacturation>) => {
                        // this.broadcastMessage('createPointFacturationSuccess', 'Un nouvel point de facturation a été crée avec succès');
                        //this.onSaveSuccess();
                        this.onSaveSuccessAndShow('Un nouvel point de facturation a été crée avec succès');
                    },
                    (res: HttpErrorResponse) => {
                        // this.jhiAlertService.error('impossible de créer un nouvel Point de Facturation');
                        this.onSaveError();
                    }
                );
            } else {
                this.jhiAlertService.error('veuillez choisir un prestataire');
                this.isSaving = false;
            }
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPointFacturation>>) {
        result.subscribe(
            (res: HttpResponse<IPointFacturation>) => this.onSaveSuccess(),
            (res: HttpErrorResponse) => {
                this.jhiAlertService.error('impossible de créer un nouvel Point de Facturation');
                this.onSaveError();
            }
        );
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

    broadcastMessage(nameMessage: string, contentMessage: string) {
        this.eventManager.broadcast({
            name: nameMessage,
            content: contentMessage
        });
    }

    selectEvent(event) {
        console.log('event ................................  ', event);

        if (event.id != undefined && event.id != null) {
            console.log('prestataire  ' + event.id);
            console.log('prestataire  ' + event.libelleStructure);
            this.prestataireService.find(event.id).subscribe(
                (res: HttpResponse<IPrestataire>) => {
                    this.prestataire = res.body;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        }
    }

    onChangeSearch(libelle) {
        this.infosPrestataires = this.infosALLPrestataires;

        this.infosPrestataires = this.infosPrestataires.filter(infosPrestataireDto =>
            infosPrestataireDto.libelleStructure.toLowerCase().match(libelle.toLowerCase())
        );
    }

    onFocused(event) {}

    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }
}
