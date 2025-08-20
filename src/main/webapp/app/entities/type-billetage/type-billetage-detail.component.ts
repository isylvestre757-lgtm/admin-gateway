import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeBilletage } from 'app/shared/model/type-billetage.model';

@Component({
    selector: 'jhi-type-billetage-detail',
    templateUrl: './type-billetage-detail.component.html'
})
export class TypeBilletageDetailComponent implements OnInit {
    typeBilletage: ITypeBilletage;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeBilletage }) => {
            this.typeBilletage = typeBilletage;
        });
    }

    previousState() {
        window.history.back();
    }
}
