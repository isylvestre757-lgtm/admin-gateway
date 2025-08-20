import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, from } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { ICompte, Compte } from 'app/shared/model/compte.model';
import { AccountService } from 'app/core';

import { CompteService } from './compte.service';
import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';
import { TypePlanComptableService } from '../type-plan-comptable';

@Component({
    selector: 'jhi-compte-list',
    templateUrl: './compte-list.component.html',
    styleUrls: ['./compte.scss']
})
export class CompteListComponent implements OnInit, OnDestroy {
    currentAccount: any;
    comptes: ICompte[];
    comptesPlans: ICompte[];
    comptesPlansSC: ICompte[];
    typeplancomptables: ITypePlanComptable[];
    typePlanComptableChoisis: ITypePlanComptable[];
    error: any;
    success: any;
    eventSubscriber: Subscription;
    routeData: any;
    links: any;
    predicate: any;
    previousPage: any;
    reverse: any;

    typePlanComptable: ITypePlanComptable;
    compte: ICompte;

    constructor(
        protected compteService: CompteService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected typePlanComptableService: TypePlanComptableService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager
    ) {}

    loadAll() {
        this.compte = new Compte();
        this.activatedRoute.data.subscribe(({ typePlanComptable }) => {
            this.typePlanComptable = typePlanComptable;
            this.compte.typePlanComptable = this.typePlanComptable;
        });
        this.typePlanComptableService
            .query(this.typePlanComptable.id)
            .pipe(
                filter((mayBeOk: HttpResponse<ITypePlanComptable[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypePlanComptable[]>) => response.body)
            )
            .subscribe(
                (res: ITypePlanComptable[]) => (this.typePlanComptableChoisis = res),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.compteService
            .findCompteByTypePlanComptable(this.typePlanComptable.id)
            .pipe(
                filter((mayBeOk: HttpResponse<ICompte[]>) => mayBeOk.ok),
                map((response: HttpResponse<ICompte[]>) => response.body)
            )
            .subscribe((res: ICompte[]) => (this.comptes = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    transition() {
        this.router.navigate(['/comptes'], {
            queryParams: {
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        });
        this.loadAll();
    }

    clear() {
        this.router.navigate([
            '/comptes',
            {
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
        this.registerChangeInComptes();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    registerChangeInComptes() {
        this.eventSubscriber = this.eventManager.subscribe('compteListModification', response => {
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

    previousState() {
        window.history.back();
    }

    trackId(index: number, item: ICompte) {
        return item.id;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
