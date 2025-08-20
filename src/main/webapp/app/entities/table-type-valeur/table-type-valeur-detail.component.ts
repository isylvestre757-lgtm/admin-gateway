import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITableTypeValeur } from 'app/shared/model/table-type-valeur.model';

@Component({
    selector: 'jhi-table-type-valeur-detail',
    templateUrl: './table-type-valeur-detail.component.html'
})
export class TableTypeValeurDetailComponent implements OnInit {
    tableTypeValeur: ITableTypeValeur;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ tableTypeValeur }) => {
            this.tableTypeValeur = tableTypeValeur;
        });
    }

    previousState() {
        window.history.back();
    }
}
