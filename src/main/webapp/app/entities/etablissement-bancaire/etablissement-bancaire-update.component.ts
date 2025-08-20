import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { IEtablissementBancaire } from 'app/shared/model/etablissement-bancaire.model';
import { EtablissementBancaireService } from './etablissement-bancaire.service';
import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from '../localite';
import { TypeLocaliteService } from '../type-localite';
import { IStructure } from 'app/shared/model/structure.model';
import { JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-etablissement-bancaire-update',
    templateUrl: './etablissement-bancaire-update.component.html',
    styleUrls: ['./etablissement-bancaire.scss']
})
export class EtablissementBancaireUpdateComponent implements OnInit {
    structure: IStructure;
    etablissementBancaire: IEtablissementBancaire;
    isSaving: boolean;

    v_region: ILocalite;
    v_departement: ILocalite;
    v_commune: ILocalite;

    regions: ILocalite[];
    departements: ILocalite[];
    communes: ILocalite[];

    private CODE_REGION = 'RG';
    private CODE_DEPARTEMENT = 'DP';
    private CODE_COMMUNE = 'CM';

    v_typeStructure: any;

    constructor(
        protected etablissementBancaireService: EtablissementBancaireService,
        protected activatedRoute: ActivatedRoute,
        protected localiteService: LocaliteService,
        protected typeLocaliteService: TypeLocaliteService,
        private jhiAlertService: JhiAlertService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ etablissementBancaire }) => {
            this.etablissementBancaire = etablissementBancaire;
        });

        this.getRegions();
        this.getDepartements();
        this.getCommunes();

        if (this.etablissementBancaire.id !== undefined) {
            //MODIF ETABLISSEMENT BANCAIRE

            this.localiteService.find(this.etablissementBancaire.communeId).subscribe(
                (res: HttpResponse<ILocalite>) => {
                    this.v_commune = res.body; //commune
                    this.v_departement = this.v_commune.localiteRattachement;
                    this.v_region = this.v_departement.localiteRattachement;
                },
                (res: HttpErrorResponse) => this.onSaveError()
            );
        }
    }

    save() {
        //ENREGISTREMENT ETABLISSEMENT BANCAIRE
        this.etablissementBancaire.regionId = this.v_region.id;
        this.etablissementBancaire.departementId = this.v_departement.id;
        this.etablissementBancaire.communeId = this.v_commune.id;

        this.isSaving = true;
        if (this.etablissementBancaire.id !== undefined) {
            // this.subscribeToSaveResponse(this.etablissementBancaireService.update(this.etablissementBancaire));
            this.etablissementBancaireService.update(this.etablissementBancaire).subscribe(
                (res: HttpResponse<IEtablissementBancaire>) => {
                    this.onSaveSuccessAndShow('Une établissement bancaire a été modifié avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            // this.subscribeToSaveResponse(this.etablissementBancaireService.create(this.etablissementBancaire));
            this.etablissementBancaireService.create(this.etablissementBancaire).subscribe(
                (res: HttpResponse<IEtablissementBancaire>) => {
                    this.onSaveSuccessAndShow('Une établissement bancaire a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IEtablissementBancaire>>) {
        result.subscribe(
            (res: HttpResponse<IEtablissementBancaire>) => this.onSaveSuccess(),
            (res: HttpErrorResponse) => this.onSaveError()
        );
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    getRegions() {
        this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.regions = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getDepartements() {
        this.localiteService.findLocalitesByType(this.CODE_DEPARTEMENT).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.departements = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
    getDepartementByRegion(idRegion: number) {
        this.localiteService.findLocalitesByRattachement(idRegion).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.departements = res.body;
                this.etablissementBancaire.departementId = null;
                this.communes = [];
                this.etablissementBancaire.communeId = null;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
    getCommunes() {
        this.localiteService.findLocalitesByType(this.CODE_COMMUNE).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.communes = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
    getCommunesByDepartement(idDepartement: number) {
        this.localiteService.findLocalitesByRattachement(idDepartement).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.communes = res.body;
                this.etablissementBancaire.communeId = null;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    trackRegionById(index: number, item: ILocalite) {
        return item.id;
    }

    trackDepartementById(index: number, item: ILocalite) {
        return item.id;
    }

    trackCommuneById(index: number, item: ILocalite) {
        return item.id;
    }

    previousState() {
        window.history.back();
    }

    protected onError(message: string): void {
        throw new Error('Method not implemented.');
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
