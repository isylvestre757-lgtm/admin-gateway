import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IStructure } from 'app/shared/model/structure.model';
import { AccountService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { StructureService } from './structure.service';
import { ILocalite } from 'app/shared/model/localite.model';
import { LocaliteService } from '../localite';
import { ICategorie } from 'app/shared/model/categorie.model';
import { CategorieService } from '../categorie';

@Component({
    selector: 'jhi-structure',
    styleUrls: ['./structure.scss'],
    templateUrl: './structure.component.html'
})
export class StructureComponent implements OnInit, OnDestroy {
    currentAccount: any;
    structures: IStructure[];
    error: any;
    success: any;
    eventSubscriber: Subscription;
    routeData: any;
    links: any;
    totalItems: any;
    queryCount: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;

    categories: ICategorie[];
    regions: ILocalite[];

    departement: ILocalite;
    departements: ILocalite[];
    localitesDept: ILocalite[];

    communes: ILocalite[];
    localitesCommune: ILocalite[];

    private CODE_REGION = 'RG';
    private CODE_DEPARTEMENT = 'DP';
    private CODE_COMMUNE = 'CM';

    categorieId: any;
    regionId: any;
    departementId: any;
    communeId: any;

    constructor(
        protected structureService: StructureService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager,
        protected localiteService: LocaliteService,
        protected categorieService: CategorieService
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
        this.structureService
            .findStructure(this.categorieId, this.regionId, this.departementId, this.communeId, {
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IStructure[]>) => this.paginateStructures(res.body, res.headers),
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
        this.router.navigate(['/structure'], {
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
            '/structure',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.categorieId = '';
        this.regionId = '';
        this.departementId = '';
        this.communeId = '';
        this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInStructures();

        this.getCategories();
        this.getRegions();
        this.getDepartements();
        this.getCommunes();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IStructure) {
        return item.id;
    }

    registerChangeInStructures() {
        this.eventSubscriber = this.eventManager.subscribe('structureListModification', response => {
            this.onError(response.content);
            this.loadAll();
        });

        // this.eventSubscriber = this.eventManager.subscribe('reload', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateStructures(data: IStructure[], headers: HttpHeaders) {
        // this.totalItems = data.length;
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        // this.queryCount = this.totalItems;
        this.structures = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    getCategories() {
        this.categorieService.query().subscribe(
            (res: HttpResponse<ICategorie[]>) => {
                this.categories = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
    getRegions() {
        this.localiteService.findLocalitesByType(this.CODE_REGION).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.regions = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getStructureByCategorie(idCategorie: number) {
        // this.structureService.findStructuresByCategorie(idCategorie).subscribe(
        //     (resList: HttpResponse<IStructure[]>) => {
        //         // this.structures = resList.body;
        //         this.paginateStructures(resList.body, resList.headers);
        //         this.regionId = null;
        //         this.departements = [];
        //         this.departementId = null;
        //         this.communes = [];
        //         this.communeId = null;
        //     },
        //     (resList: HttpErrorResponse) => this.onError(resList.message)
        // );
        this.page = 1;
        this.regionId = '';
        this.departements = [];
        this.departementId = '';
        this.communes = [];
        this.communeId = '';
        this.categorieId = idCategorie;
        this.loadAll();
    }

    getDepartementByRegion(idRegion: number) {
        console.log(' *****', idRegion);
        if (idRegion) {
            this.localiteService.findLocalitesByRattachement(idRegion).subscribe(
                (res: HttpResponse<ILocalite[]>) => {
                    this.departements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    this.departementId = '';
                    this.communes = [];
                    this.communeId = '';
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );

            // this.structureService.findStructuresByRegion(idRegion).subscribe(
            //     (resList: HttpResponse<IStructure[]>) => {
            //         if (this.categorieId == null || this.categorieId == undefined) {
            //             // this.structures = resList.body;
            //             this.paginateStructures(resList.body, resList.headers);

            //         } else {
            //             this.structures = resList.body.filter(structure => structure.type.categorie.id === this.categorieId);
            //         }
            //     },
            //     (resList: HttpErrorResponse) => this.onError(resList.message)
            // );
            this.page = 1;
            this.regionId = idRegion;
            this.loadAll();
        }
    }

    getDepartements() {
        this.localiteService.findLocalitesByType(this.CODE_DEPARTEMENT).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.departements = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getCommunes() {
        this.localiteService.findLocalitesByType(this.CODE_COMMUNE).subscribe(
            (res: HttpResponse<ILocalite[]>) => {
                this.communes = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getCommunesByDepartement(idDepartement: number) {
        if (idDepartement) {
            this.localiteService.findLocalitesByRattachement(idDepartement).subscribe(
                (res: HttpResponse<ILocalite[]>) => {
                    this.communes = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
                    this.communeId = '';
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );

            // this.structureService.findStructuresByDepartement(idDepartement).subscribe(
            //     (resList: HttpResponse<IStructure[]>) => {
            //         if (this.categorieId == null || this.categorieId == undefined) {
            //             // this.structures = resList.body;
            //             this.paginateStructures(resList.body, resList.headers);

            //         } else {
            //             this.structures = resList.body.filter(structure => structure.type.categorie.id === this.categorieId);
            //         }
            //     },
            //     (resList: HttpErrorResponse) => this.onError(resList.message)
            // );
            this.page = 1;
            this.departementId = idDepartement;
            this.loadAll();
        }
    }

    getStructuresByCommune(idCommune) {
        if (idCommune) {
            // this.structureService.findStructuresByCommune(idCommune).subscribe(
            //     (resList: HttpResponse<IStructure[]>) => {
            //         if (this.categorieId == null || this.categorieId == undefined) {
            //             // this.structures = resList.body;
            //             this.paginateStructures(resList.body, resList.headers);

            //         } else {
            //             this.structures = resList.body.filter(structure => structure.type.categorie.id === this.categorieId);
            //         }
            //     },
            //     (resList: HttpErrorResponse) => this.onError(resList.message)
            // );
            this.page = 1;
            this.communeId = idCommune;
            this.loadAll();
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
