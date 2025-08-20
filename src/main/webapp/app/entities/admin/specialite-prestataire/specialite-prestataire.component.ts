import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { ISpecialitePrestataire } from 'app/shared/model/admin/specialite-prestataire.model';
import { AccountService, StateStorageService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { SpecialitePrestataireService } from './specialite-prestataire.service';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { SpecialiteService } from '../specialite/specialite.service';
import { ISpecialite } from 'app/shared/model/admin/specialite.model';

@Component({
    selector: 'jhi-specialite-prestataire',
    templateUrl: './specialite-prestataire.component.html'
})
export class SpecialitePrestataireComponent implements OnInit, OnDestroy {
    prestataire: IPrestataire;
    currentAccount: any;
    specialites: ISpecialite[];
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

    motCles: string;

    constructor(
        private stateStorageService: StateStorageService,
        protected specialiteService: SpecialiteService,
        protected specialitePrestataireService: SpecialitePrestataireService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager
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
        this.specialiteService
            .querySpecialitePrestataire({
                motCles: this.motCles,
                prestataireId: this.prestataire.id,
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<ISpecialite[]>) => this.paginateSpecialitePrestataires(res.body, res.headers),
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
        this.router.navigate(['/specialite-prestataire'], {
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
            '/specialite-prestataire',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    add(event: any, specialite: ISpecialite): void {
        this.specialiteService
            .updateSpecialitePrestataire(
                this.stateStorageService.getUserInfos().id,
                specialite.id,
                this.prestataire.id,
                event.target.checked
            )
            .subscribe(
                (res: HttpResponse<ISpecialitePrestataire[]>) => {
                    if (res.body !== null) {
                        if (res.body !== undefined && res.body !== null) {
                        }
                    }
                } //,(res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    recherche(): void {
        this.loadAll();
    }

    ngOnInit() {
        this.motCles = '';
        this.activatedRoute.data.subscribe(({ prestataire }) => {
            this.prestataire = prestataire;

            if (this.prestataire.id !== undefined && this.prestataire.id !== null) {
                this.loadAll();
                this.accountService.identity().then(account => {
                    this.currentAccount = account;
                });
                this.registerChangeInSpecialitePrestataires();
            } else {
                console.log('****************', '11111111111111111111');
            }
        });
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: ISpecialitePrestataire) {
        return item.id;
    }

    registerChangeInSpecialitePrestataires() {
        this.eventSubscriber = this.eventManager.subscribe('specialitePrestataireListModification', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateSpecialitePrestataires(data: ISpecialite[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.specialites = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
