import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IAction } from 'app/shared/model/action.model';
import { AccountService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { ActionService } from './action.service';

import { IFonctionnalite } from 'app/shared/model/fonctionnalite.model';
import { FonctionnaliteService } from 'app/entities/fonctionnalite';
import { IModule } from 'app/shared/model/module.model';
import { ModuleService } from 'app/entities/module';
import { AppliService } from 'app/entities/appli';
import { IAppli } from 'app/shared/model/appli.model';

@Component({
    selector: 'jhi-action',
    templateUrl: './action.component.html',
    styleUrls: ['./action.scss']
})
export class ActionComponent implements OnInit, OnDestroy {
    currentAccount: any;
    actions: IAction[];
    actionsRecherchees: IAction[];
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

    applis: IAppli[];

    fonctionnalites: IFonctionnalite[];

    module: IModule;

    appli: IAppli;

    fonctionnalite: IFonctionnalite;

    modulesAppli: IModule[];

    fonctionnalitesModule: IFonctionnalite[];

    constructor(
        protected actionService: ActionService,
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
        this.actionService
            .query({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IAction[]>) => this.paginateActions(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.fonctionnaliteService.query().subscribe(
            (res: HttpResponse<IFonctionnalite[]>) => {
                this.fonctionnalites = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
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
        this.router.navigate(['/action'], {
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
            '/action',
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
        this.registerChangeInActions();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IAction) {
        return item.id;
    }

    registerChangeInActions() {
        this.eventSubscriber = this.eventManager.subscribe('actionListModification', response => {
            this.onError(response.content);
            this.loadAll();
        });

        this.eventSubscriber = this.eventManager.subscribe('reload', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateActions(data: IAction[], headers: HttpHeaders) {
        // this.links = this.parseLinks.parse(headers.get('link'));
        // this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.totalItems = data.length;
        this.queryCount = this.totalItems;
        this.actions = data;
        this.actionsRecherchees = this.actions;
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
    trackFonctionnaliteById(index: number, item: IFonctionnalite) {
        return item.id;
    }

    /* getModuleAppli(id: number) {
        console.log(id);
        this.modulesAppli = this.modules.filter(module => module.appli.id === id);
    } */

    getModuleAppli(id: number) {
        if (id !== null) {
            this.modulesAppli = this.modules.filter(module => module.appli.id === id);
            this.actionsRecherchees = this.actions.filter(action => action.fonctionnalite.module.appli.id === id);
            this.fonctionnalitesModule = null;
            this.module = null;
            this.fonctionnalite = null;
        } else {
            this.actionsRecherchees = this.actions;
            this.modulesAppli = null;
            this.fonctionnalitesModule = null;
            this.module = null;
            this.fonctionnalite = null;
        }
        this.totalItems = this.actionsRecherchees.length;
        this.queryCount = this.actionsRecherchees.length;
    }

    getFonctionnaliteModule(idAppli: number, idModule: number) {
        if (idModule !== null) {
            this.fonctionnalitesModule = this.fonctionnalites.filter(fonctionnalite => fonctionnalite.module.id === idModule);
            this.actionsRecherchees = this.actions.filter(action => action.fonctionnalite.module.id === idModule);
            this.fonctionnalite = null;
        } else {
            // console.log(idAppli);
            this.actionsRecherchees = this.actions.filter(action => action.fonctionnalite.module.appli.id === idAppli);
            this.fonctionnalitesModule = null;
            this.fonctionnalite = null;
        }
        this.totalItems = this.actionsRecherchees.length;
        this.queryCount = this.actionsRecherchees.length;
    }
    getActionFonctionnalite(idModule: number, idFonctionnalite: number) {
        if (idFonctionnalite !== null) {
            this.actionsRecherchees = this.actions.filter(action => action.fonctionnalite.id === idFonctionnalite);
        } else {
            this.actionsRecherchees = this.actions.filter(action => action.fonctionnalite.module.id === idModule);
        }
        this.totalItems = this.actionsRecherchees.length;
        this.queryCount = this.actionsRecherchees.length;
    }
}
