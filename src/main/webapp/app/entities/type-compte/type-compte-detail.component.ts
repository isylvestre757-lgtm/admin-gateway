import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeCompte } from 'app/shared/model/type-compte.model';

@Component({
    selector: 'jhi-type-compte-detail',
    templateUrl: './type-compte-detail.component.html'
})
export class TypeCompteDetailComponent implements OnInit {
    typeCompte: ITypeCompte;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeCompte }) => {
            this.typeCompte = typeCompte;
        });
    }

    previousState() {
        window.history.back();
    }
}
