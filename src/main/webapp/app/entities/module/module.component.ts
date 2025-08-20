import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IModule } from 'app/shared/model/module.model';
import { AccountService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { ModuleService } from './module.service';

import { IAppli } from 'app/shared/model/appli.model';
import { AppliService } from 'app/entities/appli';

@Component({
    selector: 'jhi-module',
    templateUrl: './module.component.html',
    styleUrls: ['./module.scss']
})
export class ModuleComponent implements OnInit, OnDestroy {
    currentAccount: any;
    modules: IModule[];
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

    applis: IAppli[];
    appli: IAppli;

    modulesAppli: IModule[];

    constructor(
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
        this.moduleService
            .query({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IModule[]>) => this.paginateModules(res.body, res.headers),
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
        this.router.navigate(['/module'], {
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
            '/module',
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
        this.registerChangeInModules();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IModule) {
        return item.id;
    }

    registerChangeInModules() {
        this.eventSubscriber = this.eventManager.subscribe('moduleListModification', response => {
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

    protected paginateModules(data: IModule[], headers: HttpHeaders) {
        // this.links = this.parseLinks.parse(headers.get('link'));
        // this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.totalItems = data.length;
        this.queryCount = this.totalItems;
        this.modules = data;
        this.modulesAppli = this.modules;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackAppliById(index: number, item: IAppli) {
        return item.id;
    }
    getModuleAppli(id: number) {
        if (typeof id !== 'undefined') {
            this.modulesAppli = this.modules
                .filter(module => module.appli.id === id)
                .sort(function(a, b) {
                    return a.ordre < b.ordre ? -1 : 1;
                });
        } else {
            this.modulesAppli = this.modules;
        }
        this.totalItems = this.modulesAppli.length;
        this.queryCount = this.modulesAppli.length;
    }
}
