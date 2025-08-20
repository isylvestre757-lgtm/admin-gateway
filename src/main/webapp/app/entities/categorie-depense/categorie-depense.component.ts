import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiAlertService } from 'ng-jhipster';

import { ICategorieDepense } from 'app/shared/model/categorie-depense.model';
import { AccountService } from 'app/core';
import { CategorieDepenseService } from './categorie-depense.service';

@Component({
    selector: 'jhi-categorie-depense',
    templateUrl: './categorie-depense.component.html'
})
export class CategorieDepenseComponent implements OnInit, OnDestroy {
    categorieDepenses: ICategorieDepense[];
    currentAccount: any;
    eventSubscriber: Subscription;

    constructor(
        protected categorieDepenseService: CategorieDepenseService,
        protected jhiAlertService: JhiAlertService,
        protected eventManager: JhiEventManager,
        protected accountService: AccountService
    ) {}

    loadAll() {
        this.categorieDepenseService
            .query()
            .pipe(
                filter((res: HttpResponse<ICategorieDepense[]>) => res.ok),
                map((res: HttpResponse<ICategorieDepense[]>) => res.body)
            )
            .subscribe(
                (res: ICategorieDepense[]) => {
                    this.categorieDepenses = res;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    ngOnInit() {
        this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInCategorieDepenses();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: ICategorieDepense) {
        return item.id;
    }

    registerChangeInCategorieDepenses() {
        this.eventSubscriber = this.eventManager.subscribe('categorieDepenseListModification', response => {
            this.onError(response.content);
            this.loadAll();
        });
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
