import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { PyramideSanitaireService } from './pyramide-sanitaire.service';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from 'app/entities/table-valeur';
import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from 'app/entities/localite';

@Component({
    selector: 'jhi-pyramide-sanitaire-update',
    templateUrl: './pyramide-sanitaire-update.component.html'
})
export class PyramideSanitaireUpdateComponent implements OnInit {
    pyramideSanitaire: IPyramideSanitaire;
    isSaving: boolean;

    tablevaleurs: ITableValeur[];

    pyramidesanitaires: IPyramideSanitaire[];

    localites: ILocalite[];
    departements: ILocalite[];

    private CODE_REGION = 'RG';

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected pyramideSanitaireService: PyramideSanitaireService,
        protected tableValeurService: TableValeurService,
        protected localiteService: LocaliteService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ pyramideSanitaire }) => {
            this.pyramideSanitaire = pyramideSanitaire;
            this.getDepartementByRegion(this.pyramideSanitaire.region.id);
        });
        this.tableValeurService
            .findNiveauPyramide()
            .pipe(
                filter((mayBeOk: HttpResponse<ITableValeur[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITableValeur[]>) => response.body)
            )
            .subscribe(
                (res: ITableValeur[]) => {
                    this.tablevaleurs = res;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );

        this.pyramideSanitaireService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IPyramideSanitaire[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPyramideSanitaire[]>) => response.body)
            )
            .subscribe(
                (res: IPyramideSanitaire[]) => (this.pyramidesanitaires = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.localiteService
            .findLocalitesByType(this.CODE_REGION)
            .pipe(
                filter((mayBeOk: HttpResponse<ILocalite[]>) => mayBeOk.ok),
                map((response: HttpResponse<ILocalite[]>) => response.body)
            )
            .subscribe(
                (res: ILocalite[]) => (this.localites = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.pyramideSanitaire.id !== undefined) {
            // this.subscribeToSaveResponse(this.pyramideSanitaireService.update(this.pyramideSanitaire));
            this.pyramideSanitaireService.update(this.pyramideSanitaire).subscribe(
                (res: HttpResponse<IPyramideSanitaire>) => {
                    this.onSaveSuccessAndShow('Un pyramide sanitaire a été modifiée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            // this.subscribeToSaveResponse(this.pyramideSanitaireService.create(this.pyramideSanitaire));
            this.pyramideSanitaireService.create(this.pyramideSanitaire).subscribe(
                (res: HttpResponse<IPyramideSanitaire>) => {
                    this.onSaveSuccessAndShow('Un nouvel pyramide sanitaire a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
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

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPyramideSanitaire>>) {
        result.subscribe((res: HttpResponse<IPyramideSanitaire>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackTableValeurById(index: number, item: ITableValeur) {
        return item.id;
    }

    trackPyramideSanitaireById(index: number, item: IPyramideSanitaire) {
        return item.id;
    }

    trackLocaliteById(index: number, item: ILocalite) {
        return item.id;
    }

    getDepartementByRegion(idRegion: number) {
        this.localiteService.findLocalitesByRattachement(idRegion).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.departements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
}
