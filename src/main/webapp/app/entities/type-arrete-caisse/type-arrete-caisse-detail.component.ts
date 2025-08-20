import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeArreteCaisse } from 'app/shared/model/type-arrete-caisse.model';

@Component({
    selector: 'jhi-type-arrete-caisse-detail',
    templateUrl: './type-arrete-caisse-detail.component.html'
})
export class TypeArreteCaisseDetailComponent implements OnInit {
    typeArreteCaisse: ITypeArreteCaisse;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeArreteCaisse }) => {
            this.typeArreteCaisse = typeArreteCaisse;
        });
    }

    previousState() {
        window.history.back();
    }
}
