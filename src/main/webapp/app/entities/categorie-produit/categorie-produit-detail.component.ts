import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ICategorieProduit } from 'app/shared/model/categorie-produit.model';

@Component({
    selector: 'jhi-categorie-detail',
    templateUrl: './categorie-produit-detail.component.html'
})
export class CategorieProduitDetailComponent implements OnInit {
    categorie: ICategorieProduit;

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
