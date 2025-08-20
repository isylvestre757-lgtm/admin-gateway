import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService, JhiParseLinks, JhiEventManager } from 'ng-jhipster';
import { IPrestationProduit } from 'app/shared/model/prestation-produit.model';
import { PrestationProduitService } from './prestation-produit.service';
import { IProduit } from 'app/shared/model/produit.model';
import { ProduitService } from 'app/entities/produit';
import { IPrestation } from 'app/shared/model/prestation.model';
import { AccountService } from 'app/core';
import { PrestationService } from '../prestation/prestation.service';
import { ITEMS_PER_PAGE } from 'app/shared';

@Component({
    selector: 'jhi-prestation-produit-update',
    templateUrl: './prestation-produit-update.component.html',
    styleUrls: ['./prestation-produit.scss']
})
export class PrestationProduitUpdateComponent implements OnInit {
    prestationProduit: IPrestationProduit;
    isSaving: boolean;
    currentAccount: any;
    prestationProduits: IPrestationProduit[];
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

    prestations: IPrestation[];
    prestationId: number;
    produits: IProduit[];
    serviceOfferts: any[];
    firstPagin = 0;
    quantite: number = 0;

    keyword = 'libelle';
    allItemsSelected = false;
    pageSize: number;
    queryCount: any;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected prestationProduitService: PrestationProduitService,
        protected produitService: ProduitService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected parseLinks: JhiParseLinks,
        protected router: Router,
        protected eventManager: JhiEventManager,
        protected prestationsServices: PrestationService
    ) {
        this.itemsPerPage = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            this.page = data.pagingParams.page;
            this.previousPage = data.pagingParams.page;
            this.reverse = data.pagingParams.ascending;
            this.predicate = data.pagingParams.predicate;
        });
    }

    ngOnInit() {
        this.pageSize = 10;
        this.isSaving = false;
        // this.activatedRoute.data.subscribe(({ prestationProduit }) => {
        //     this.prestationProduit = prestationProduit;
        // });
        this.prestationProduits = new Array();
        this.loadProduit();
    }

    previousState() {
        window.history.back();
    }

    // save() {
    //     this.isSaving = true;
    //     if (this.prestationProduit.id !== undefined) {
    //         this.subscribeToSaveResponse(this.prestationProduitService.update(this.prestationProduit));
    //     } else {
    //         this.subscribeToSaveResponse(this.prestationProduitService.create(this.prestationProduit));
    //     }
    // }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPrestationProduit>>) {
        result.subscribe(
            (res: HttpResponse<IPrestationProduit>) => this.onSaveSuccess(res.body),
            (res: HttpErrorResponse) => this.onSaveError()
        );
    }

    protected onSaveSuccess(presprod: IPrestationProduit) {
        this.isSaving = false;

        // this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackProduitById(index: number, item: IProduit) {
        return item.id;
    }

    loadProduit() {
        this.produitService
            .queryList()
            .subscribe(
                (res: HttpResponse<IProduit[]>) => this.paginateProduits(res.body, res.headers),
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
        this.router.navigate(['/prestation-produit/new'], {
            queryParams: {
                page: this.page,
                size: this.itemsPerPage,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        });
        // this.loadAll();
        this.loadProduit();
    }
    clear() {
        this.page = 0;
        this.router.navigate([
            '/prestation-produit',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        // this.loadAll();
        this.loadProduit();
    }
    protected paginateProduits(data: IProduit[], headers: HttpHeaders) {
        // this.links = this.parseLinks.parse(headers.get('link'));
        // this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.produits = data;

        if (this.produits.length > 0) {
            this.prestationProduitService.query().subscribe(
                (res: HttpResponse<IPrestationProduit[]>) => {
                    this.produitExist(this.produits, res.body);
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        }
    }
    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }
    // ngOnDestroy() {
    //     this.eventManager.destroy(this.eventSubscriber);
    // }
    // registerChangeInProduits() {
    //     this.eventSubscriber = this.eventManager.subscribe('prestationProduitListModification', response => this.loadProduit());
    // }

    selectEvent(event) {
        this.prestationId = event.id;
        this.loadProduit();
        console.log('prestationId ' + this.prestationId);
    }

    onChangeSearch(libelle: string) {
        this.prestationsServices
            .queryPrestationsByLibelle(libelle)
            .pipe(
                filter((mayBeOk: HttpResponse<IPrestation[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPrestation[]>) => response.body)
            )
            .subscribe(
                (res: IPrestation[]) => {
                    this.prestations = res;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    onFocused(event) {}
    // getQuantite(nbre) {
    //     this.quantite = nbre.target.value;
    //     console.log('nbr ' + this.quantite);
    // }

    add(prod) {
        console.log('', prod);
        // console.log(this.prestationProduits);
        if (prod.isChecked) {
            if (this.prestationId == null || this.prestationId == undefined) {
                this.jhiAlertService.error("Vous devez d'abord choisir une prestation");
                prod.isChecked = false;
            } else if (prod.qte == undefined || prod.qte == null) {
                this.jhiAlertService.error("Vous devez d'abord saisir une quantité");
                prod.isChecked = false;
            } else {
                console.log(prod);
                this.isSaving = true;
                this.prestationProduit = {
                    quantite: prod.qte,
                    prestationId: this.prestationId,
                    produit: prod
                };
                this.prestationProduits.push(this.prestationProduit);
            }
        } else {
            prod.qte = null;
            for (let i = 0; i < this.prestationProduits.length; i++) {
                if (this.prestationProduits[i].produit.id == prod.id) {
                    this.prestationProduits[i] = null;
                }
            }
        }

        // if (prod.isChecked) {
        //     if (this.quantite == 0) {
        //         this.jhiAlertService.error('Vous devez saisir une quantité');
        //         prod.isChecked = false;
        //     }else{
        //         this.prestationProduit = {
        //             quantite: this.quantite,
        //             prestationId: this.prestationId,
        //             produit: prod
        //         };

        //         console.log(this.prestationProduit);
        //         this.prestationProduits.push(this.prestationProduit)
        //     }
        // }
    }

    save() {
        console.log(this.prestationProduits);
        if (this.prestationProduits.length > 0) {
            this.isSaving = true;
            for (let i = 0; i < this.prestationProduits.length; i++) {
                if (this.prestationProduits[i] != null) {
                    this.prestationProduitService.create(this.prestationProduits[i]).subscribe(
                        (res: HttpResponse<IPrestationProduit>) => {
                            if (this.prestationProduits[this.prestationProduits.length - 1] == this.prestationProduits[i]) {
                                this.jhiAlertService.success('Une prestation-produit est créee avec succès.');
                                // this.loadProduit();
                                this.isSaving = false;
                                this.previousState();
                            }
                        },
                        (res: HttpErrorResponse) => {
                            this.onSaveError();
                        }
                    );
                }
            }
        }
        //  else {
        //     this.jhiAlertService.info("Veuillez sélectionner d'abord les produits");
        // }
    }

    produitExist(produits: any, produitPresta: IPrestationProduit[]) {
        for (let prod of produits) {
            prod.isChecked = false;
            for (let pp of produitPresta) {
                if (pp.produit.id === prod.id && pp.prestation.id == this.prestationId) {
                    prod.isChecked = true;
                    prod.isPresent = true;
                    prod.qte = pp.quantite;
                    break;
                }
            }
        }
    }
}
