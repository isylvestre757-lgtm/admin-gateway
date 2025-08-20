import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ICategorieOperation } from 'app/shared/model/categorie-operation.model';

@Component({
    selector: 'jhi-categorie-operation-detail',
    templateUrl: './categorie-operation-detail.component.html'
})
export class CategorieOperationDetailComponent implements OnInit {
    categorieOperation: ICategorieOperation;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ categorieOperation }) => {
            this.categorieOperation = categorieOperation;
        });
    }

    previousState() {
        window.history.back();
    }
}
