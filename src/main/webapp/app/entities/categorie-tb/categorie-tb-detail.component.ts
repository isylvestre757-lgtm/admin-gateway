import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ICategorieTB } from 'app/shared/model/categorie-tb.model';

@Component({
    selector: 'jhi-categorie-detail',
    templateUrl: './categorie-tb-detail.component.html'
})
export class CategorieTBDetailComponent implements OnInit {
    categorie: ICategorieTB;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ categorie }) => {
            this.categorie = categorie;
        });
    }

    previousState() {
        window.history.back();
    }
}
