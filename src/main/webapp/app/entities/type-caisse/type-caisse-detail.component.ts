import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeCaisse } from 'app/shared/model/type-caisse.model';

@Component({
    selector: 'jhi-type-caisse-detail',
    templateUrl: './type-caisse-detail.component.html'
})
export class TypeCaisseDetailComponent implements OnInit {
    typeCaisse: ITypeCaisse;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeCaisse }) => {
            this.typeCaisse = typeCaisse;
        });
    }

    previousState() {
        window.history.back();
    }
}
