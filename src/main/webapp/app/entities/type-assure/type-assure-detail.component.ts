import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeAssure } from 'app/shared/model/type-assure.model';

@Component({
    selector: 'jhi-type-assure-detail',
    templateUrl: './type-assure-detail.component.html'
})
export class TypeAssureDetailComponent implements OnInit {
    typeAssure: ITypeAssure;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeAssure }) => {
            this.typeAssure = typeAssure;
        });
    }

    previousState() {
        window.history.back();
    }
}
