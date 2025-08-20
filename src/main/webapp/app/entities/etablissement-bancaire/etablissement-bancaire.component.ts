import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IEtablissementBancaire } from 'app/shared/model/etablissement-bancaire.model';
import { AccountService, StateStorageService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { EtablissementBancaireService } from './etablissement-bancaire.service';
import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from '../localite';

@Component({
    selector: 'jhi-etablissement-bancaire',
    templateUrl: './etablissement-bancaire.component.html'
})
export class EtablissementBancaireComponent implements OnInit, OnDestroy {
    currentAccount: any;
    etablissementBancaires: IEtablissementBancaire[];
    error: any;
    success: any;
    eventSubscriber: Subscription;
    routeData: any;
    links: any;
    totalItems: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;

    regions: ILocalite[];
    departement: ILocalite;
    departements: ILocalite[];
    localitesDept: ILocalite[];

    communes: ILocalite[];
    localitesCommune: ILocalite[];

    private CODE_REGION = 'RG';
    private CODE_DEPARTEMENT = 'DP';
    private CODE_COMMUNE = 'CM';

    regionId: number;
    departementId: number;
    communeId: number;

    constructor(
        protected etablissementBancaireService: EtablissementBancaireService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        private stateStorageService: StateStorageService,
        protected eventManager: JhiEventManager,
        protected localiteService: LocaliteService
    ) {
        this.itemsPerPage = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            this.page = data.pagingParams.page;
            this.previousPage = data.pagingParams.page;
            this.reverse = data.pagingParams.ascending;
            this.predicate = data.pagingParams.predicate;
        });
    }

    loadAll() {
        this.etablissementBancaireService
            .query({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IEtablissementBancaire[]>) => this.paginateEtablissementBancaires(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    transition() {
        this.router.navigate(['/etablissement-bancaire'], {
            queryParams: {
                page: this.page,
                size: this.itemsPerPage,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        });
        this.loadAll();
    }

    clear() {
        this.page = 0;
        this.router.navigate([
            '/etablissement-bancaire',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInEtablissementBancaires();

        this.getRegions();
        this.getDepartements();
        this.getCommunes();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IEtablissementBancaire) {
        return item.id;
    }

    registerChangeInEtablissementBancaires() {
        this.eventSubscriber = this.eventManager.subscribe('etablissementBancaireListModification', response => {
            this.onError(response.content);
            this.loadAll();
        });
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateEtablissementBancaires(data: IEtablissementBancaire[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.etablissementBancaires = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    getRegions() {
        this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.regions = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getDepartementByRegion(idRegion: number) {
        console.log(' *****', idRegion);
        if (idRegion) {
            this.localiteService.findLocalitesByRattachement(idRegion).subscribe(
                (res: HttpResponse<ILocalite[]>) => {
                    this.departements = res.body;
                    this.departementId = null;
                    this.communes = [];
                    this.communeId = null;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );

            this.etablissementBancaireService
                .findStructuresByGestionnaireAndRegion(this.stateStorageService.getUserInfos().idStructure, idRegion)
                .subscribe(
                    (resList: HttpResponse<IEtablissementBancaire[]>) => {
                        this.etablissementBancaires = resList.body;
                    },
                    (resList: HttpErrorResponse) => this.onError(resList.message)
                );
        }
    }

    getDepartements() {
        this.localiteService.findLocalitesByType(this.CODE_DEPARTEMENT).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.departements = res.body;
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
        if (idDepartement) {
            this.localiteService.findLocalitesByRattachement(idDepartement).subscribe(
                (res: HttpResponse<ILocalite[]>) => {
                    this.communes = res.body;
                    this.communeId = null;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );

            this.etablissementBancaireService
                .findStructuresByGestionnaireAndDepartement(this.stateStorageService.getUserInfos().idStructure, idDepartement)
                .subscribe(
                    (resList: HttpResponse<IEtablissementBancaire[]>) => {
                        this.etablissementBancaires = resList.body;
                    },
                    (resList: HttpErrorResponse) => this.onError(resList.message)
                );
        }
    }

    getStructuresByCommune(idCommune) {
        if (idCommune) {
            this.etablissementBancaireService
                .findStructuresByGestionnaireAndCommune(this.stateStorageService.getUserInfos().idStructure, idCommune)
                .subscribe(
                    (resList: HttpResponse<IEtablissementBancaire[]>) => {
                        this.etablissementBancaires = resList.body;
                    },
                    (resList: HttpErrorResponse) => this.onError(resList.message)
                );
        }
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
}
