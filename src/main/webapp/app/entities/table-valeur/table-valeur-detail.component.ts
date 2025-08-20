import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITableValeur } from 'app/shared/model/table-valeur.model';

@Component({
    selector: 'jhi-table-valeur-detail',
    templateUrl: './table-valeur-detail.component.html'
})
export class TableValeurDetailComponent implements OnInit {
    tableValeur: ITableValeur;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ tableValeur }) => {
            this.tableValeur = tableValeur;
        });
    }

    previousState() {
        window.history.back();
    }
}
