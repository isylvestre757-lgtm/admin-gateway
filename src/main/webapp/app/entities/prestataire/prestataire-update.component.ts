import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService, JhiEventManager } from 'ng-jhipster';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { PrestataireService } from './prestataire.service';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from 'app/entities/table-valeur';
import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from 'app/entities/localite';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { TypePrestataireService } from 'app/entities/type-prestataire';
import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { PyramideSanitaireService } from 'app/entities/pyramide-sanitaire';
import { TypeStructureService } from '../type-structure';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { CategorieService } from '../categorie';
import { ICategorie } from 'app/shared/model/categorie.model';
import { IStructure, Structure } from 'app/shared/model/structure.model';

@Component({
    selector: 'jhi-prestataire-update',
    templateUrl: './prestataire-update.component.html',
    styleUrls: ['./prestataire.scss']
})
export class PrestataireUpdateComponent implements OnInit {
    prestataire: IPrestataire;
    prestataires: IPrestataire[];
    prestataireFaitiere: IPrestataire;
    structure: IStructure;

    isSaving: boolean;

    tablevaleurs: ITableValeur[];

    localites: ILocalite[];
    regions: ILocalite[];
    departement: ILocalite;
    departements: ILocalite[];
    localitesDept: ILocalite[];
    communes: ILocalite[];
    localitesCommune: ILocalite[];

    typeprestataires: ITypePrestataire[];

    pyramidesanitaires: IPyramideSanitaire[];
    typeStructures: ITypeStructure[];
    categories: IPyramideSanitaire[];

    private CODE_REGION = 'RG';
    private CODE_DEPARTEMENT = 'DP';
    private CODE_COMMUNE = 'CM';

    keyword = 'libelle';
    initialValue: any;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected eventManager: JhiEventManager,
        protected prestataireService: PrestataireService,
        protected tableValeurService: TableValeurService,
        protected localiteService: LocaliteService,
        protected typePrestataireService: TypePrestataireService,
        protected pyramideSanitaireService: PyramideSanitaireService,
        protected typeStructureService: TypeStructureService,
        protected categorieService: CategorieService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.structure = new Structure();

        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ prestataire }) => {
            this.prestataire = prestataire;

            if (this.prestataire.id !== undefined && this.prestataire.id !== null) {
                this.loadPyramideSanitaireByRegion(this.prestataire.region.id);
                if (this.prestataire.prestataireFaitiere !== null && this.prestataire.prestataireFaitiere !== undefined) {
                    this.initialValue = this.prestataire.prestataireFaitiere;
                } else {
                    this.initialValue = '';
                }
            } else {
                this.prestataire.structure = this.structure;
                console.log('****************', '11111111111111111111');
            }
        });
        this.loadCategorie();
        this.loadPyramideSanitaire();
        this.loadModePrestataire();
        this.loadTypePrestataire();
        this.loadRegion();
        this.loadDepartement();
        this.loadCommune();
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.prestataire.id !== undefined) {
            this.prestataire.prestataireFaitiere = this.prestataireFaitiere;
            // this.broadcastMessage('updatePrestataireSuccess', 'Un prestaire a été modifiée avec succès');
            // this.subscribeToSaveResponse(this.prestataireService.update(this.prestataire));
            this.prestataireService.update(this.prestataire).subscribe(
                (res: HttpResponse<IPrestataire>) => {
                    this.onSaveSuccessAndShow('Un prestataire a été modifiée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de modifier ce Prestataire');
                    this.onSaveError();
                }
            );
        } else {
            this.prestataire.prestataireFaitiere = this.prestataireFaitiere;
            // this.broadcastMessage('createPrestataireSuccess', 'Un nouvel prestaire a été crée avec succès');
            // this.subscribeToSaveResponse(this.prestataireService.create(this.prestataire));
            this.prestataireService.create(this.prestataire).subscribe(
                (res: HttpResponse<IPrestataire>) => {
                    this.onSaveSuccessAndShow('Un nouvel prestataire a été crée avec succès');
                },
                (res: HttpErrorResponse) => {
                    // this.jhiAlertService.error('impossible de créer un nouvel Prestataire');
                    this.onSaveError();
                }
            );
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPrestataire>>) {
        result.subscribe((res: HttpResponse<IPrestataire>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    broadcastMessage(nameMessage: string, contentMessage: string) {
        this.eventManager.broadcast({
            name: nameMessage,
            content: contentMessage
        });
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

    trackLocaliteById(index: number, item: ILocalite) {
        return item.id;
    }

    trackTypePrestataireById(index: number, item: ITypePrestataire) {
        return item.id;
    }

    trackPyramideSanitaireById(index: number, item: IPyramideSanitaire) {
        return item.id;
    }

    loadCategorie() {
        this.categorieService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ICategorie[]>) => mayBeOk.ok),
                map((response: HttpResponse<ICategorie[]>) => response.body)
            )
            .subscribe(
                (res: IPyramideSanitaire[]) => {
                    this.categories = res;
                    if (this.categories !== null && this.categories !== undefined) {
                        this.categories.forEach(element => {
                            if (element.code === 'PRESTATAIRE') {
                                this.prestataire.categorie = element;
                                this.loadTypeStructureByCategore(this.prestataire.categorie.id);
                            }
                        });
                    }
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }
    loadTypeStructureByCategore(idCategorie) {
        this.typeStructureService.findByCategorie(idCategorie).subscribe(
            (res: HttpResponse<ITypeStructure[]>) => {
                this.typeStructures = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    loadPyramideSanitaire() {
        this.pyramideSanitaireService
            .queryAll()
            .pipe(
                filter((mayBeOk: HttpResponse<IPyramideSanitaire[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPyramideSanitaire[]>) => response.body)
            )
            .subscribe(
                (res: IPyramideSanitaire[]) => (this.pyramidesanitaires = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    loadPyramideSanitaireByRegion(regionId) {
        this.pyramideSanitaireService.getPyramideByRegion(regionId).subscribe(
            (res: HttpResponse<IPyramideSanitaire[]>) => {
                this.pyramidesanitaires = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    loadTypePrestataire() {
        this.typePrestataireService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypePrestataire[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypePrestataire[]>) => response.body)
            )
            .subscribe(
                (res: ITypePrestataire[]) => (this.typeprestataires = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    loadModePrestataire() {
        this.tableValeurService
            .findModePrestatire()
            .pipe(
                filter((mayBeOk: HttpResponse<ITableValeur[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITableValeur[]>) => response.body)
            )
            .subscribe(
                (res: ITableValeur[]) => (this.tablevaleurs = res.sort((a, b) => (a.libelle < b.libelle ? -1 : 1))),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    loadRegion() {
        this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.regions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    loadDepartement() {
        this.localiteService.findLocalitesByType(this.CODE_DEPARTEMENT).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.departements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    loadCommune() {
        this.localiteService.findLocalitesByType(this.CODE_COMMUNE).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.communes = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getDepartementByRegion(idRegion: number) {
        this.localiteService.findLocalitesByRattachement(idRegion).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.departements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                this.prestataire.structure.departement = null;
                this.communes = [];
                this.prestataire.structure.commune = null;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.loadPyramideSanitaireByRegion(idRegion);
    }

    getCommunesByDepartement(idDepartement: number) {
        this.localiteService.findLocalitesByRattachement(idDepartement).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.communes = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                this.prestataire.structure.commune = null;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    protected paginatePrestataires(data: IPrestataire[], headers: HttpHeaders) {
        // this.links = this.parseLinks.parse(headers.get('link'));
        // this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.prestataires = data;
    }

    selectEvent(event) {
        // this.prestationId = event.id;
        console.log('prestataire  ' + event);
        this.prestataireFaitiere = event;
    }

    onChangeSearch(libelle: string) {
        this.prestataireService
            .queryPrestatairesByLibelle(libelle)
            .pipe(
                filter((mayBeOk: HttpResponse<IPrestataire[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPrestataire[]>) => response.body)
            )
            .subscribe(
                (res: IPrestataire[]) => {
                    this.prestataires = res;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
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
