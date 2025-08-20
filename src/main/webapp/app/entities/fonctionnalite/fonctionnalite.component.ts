import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IFonctionnalite } from 'app/shared/model/fonctionnalite.model';
import { AccountService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { FonctionnaliteService } from './fonctionnalite.service';

import { IModule } from 'app/shared/model/module.model';
import { ModuleService } from 'app/entities/module';
import { AppliService } from 'app/entities/appli';
import { IAppli } from 'app/shared/model/appli.model';

@Component({
    selector: 'jhi-fonctionnalite',
    templateUrl: './fonctionnalite.component.html',
    styleUrls: ['./fonctionnalite.scss']
})
export class FonctionnaliteComponent implements OnInit, OnDestroy {
    currentAccount: any;
    fonctionnalites: IFonctionnalite[];
    fonctionnalitesRecherchees: IFonctionnalite[];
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

    modules: IModule[];
    module: IModule;

    modulesAppli: IModule[];

    applis: IAppli[];
    appli: IAppli;

    constructor(
        protected fonctionnaliteService: FonctionnaliteService,
        protected moduleService: ModuleService,
        protected appliService: AppliService,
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
        this.fonctionnaliteService
            .query({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IFonctionnalite[]>) => this.paginateFonctionnalites(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.moduleService.query().subscribe(
            (res: HttpResponse<IModule[]>) => {
                this.modules = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.appliService.query().subscribe(
            (res: HttpResponse<IAppli[]>) => {
                this.applis = res.body.sort((a, b) => (a.name < b.name ? -1 : 1));
            },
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
        this.router.navigate(['/fonctionnalite'], {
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
            '/fonctionnalite',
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
        this.registerChangeInFonctionnalites();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IFonctionnalite) {
        return item.id;
    }

    registerChangeInFonctionnalites() {
        this.eventSubscriber = this.eventManager.subscribe('fonctionnaliteListModification', response => {
            this.onError(response.content);
            this.loadAll();
        });

        this.eventSubscriber = this.eventManager.subscribe('reload', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'ordre') {
            result.push('ordre');
        }
        return result;
    }

    protected paginateFonctionnalites(data: IFonctionnalite[], headers: HttpHeaders) {
        // this.links = this.parseLinks.parse(headers.get('link'));
        // this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.totalItems = data.length;
        this.queryCount = this.totalItems;
        this.fonctionnalites = data;
        this.fonctionnalitesRecherchees = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackModuleById(index: number, item: IModule) {
        return item.id;
    }

    trackAppliById(index: number, item: IAppli) {
        return item.id;
    }

    /* getModuleAppli(id: number) {
        console.log(id);
        this.modulesAppli = this.modules.filter(module => module.appli.id === id);
    } */

    getModuleAppli(id: number) {
        if (id !== null) {
            this.modulesAppli = this.modules.filter(module => module.appli.id === id);
            this.fonctionnalitesRecherchees = this.fonctionnalites
                .filter(fonctionnalite => fonctionnalite.module.appli.id === id)
                .sort(function(a, b) {
                    return a.module.id < b.module.id ? -1 : 1;
                });
        } else {
            // console.log(id);
            this.modulesAppli = null;
            this.module = null;
            this.fonctionnalitesRecherchees = this.fonctionnalites.sort(function(a, b) {
                return a.module.id < b.module.id ? -1 : 1;
            });
        }
        this.totalItems = this.fonctionnalitesRecherchees.length;
        this.queryCount = this.fonctionnalitesRecherchees.length;
    }

    getFonctionnaliteModule(idAppli: number, idModule: number) {
        if (idModule !== null) {
            this.fonctionnalitesRecherchees = this.fonctionnalites
                .filter(fonctionnalite => fonctionnalite.module.id === idModule)
                .sort(function(a, b) {
                    return a.ordre < b.ordre ? -1 : 1;
                });
        } else {
            // console.log(idAppli);
            this.fonctionnalitesRecherchees = this.fonctionnalites
                .filter(fonctionnalite => fonctionnalite.module.appli.id === idAppli)
                .sort(function(a, b) {
                    return a.module.id < b.module.id ? -1 : 1;
                });
        }
        this.totalItems = this.fonctionnalitesRecherchees.length;
        this.queryCount = this.fonctionnalitesRecherchees.length;
    }
}
