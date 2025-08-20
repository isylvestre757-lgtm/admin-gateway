import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IStructure } from 'app/shared/model/structure.model';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { TableValeurService } from '../table-valeur';
import { ITEMS_PER_PAGE } from 'app/shared';
import { JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';

@Component({
    selector: 'jhi-structure-detail',
    templateUrl: './structure-detail.component.html'
})
export class StructureDetailComponent implements OnInit {
    structure: IStructure;
    tableValeurs: ITableValeur[];
    routeData: any;
    links: any;
    totalItems: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;

    constructor(
        protected activatedRoute: ActivatedRoute,
        protected tableValeurService: TableValeurService,
        protected jhiAlertService: JhiAlertService,
        protected parseLinks: JhiParseLinks
    ) {
        // this.itemsPerPage = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            // this.page = data.pagingParams.page;
            this.previousPage = data.pagingParams.page;
            this.reverse = data.pagingParams.ascending;
            this.predicate = data.pagingParams.predicate;
        });
    }

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ structure }) => {
            this.structure = structure;
        });
        this.tableValeurService
            .query({
                // page: this.page - 1,
                // size: this.itemsPerPage
                // sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<ITableValeur[]>) => this.paginateTableValeurs(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    protected paginateTableValeurs(data: ITableValeur[], headers: HttpHeaders) {
        // this.links = this.parseLinks.parse(headers.get('link'));
        // this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.tableValeurs = data;
    }

    previousState() {
        window.history.back();
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }
}
