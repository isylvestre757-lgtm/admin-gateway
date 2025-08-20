import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ICategorieDepense } from 'app/shared/model/categorie-depense.model';

@Component({
    selector: 'jhi-categorie-depense-detail',
    templateUrl: './categorie-depense-detail.component.html'
})
export class CategorieDepenseDetailComponent implements OnInit {
    categorieDepense: ICategorieDepense;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ categorieDepense }) => {
            this.categorieDepense = categorieDepense;
        });
    }

    previousState() {
        window.history.back();
    }
}
