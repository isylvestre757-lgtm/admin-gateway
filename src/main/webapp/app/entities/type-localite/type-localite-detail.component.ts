import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeLocalite } from 'app/shared/model/type-localite.model';

@Component({
    selector: 'jhi-type-localite-detail',
    templateUrl: './type-localite-detail.component.html'
})
export class TypeLocaliteDetailComponent implements OnInit {
    typeLocalite: ITypeLocalite;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeLocalite }) => {
            this.typeLocalite = typeLocalite;
        });
    }

    previousState() {
        window.history.back();
    }
}
