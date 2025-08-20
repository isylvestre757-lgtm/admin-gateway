import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IParametrage } from 'app/shared/model/parametrage.model';

@Component({
    selector: 'jhi-parametrage-detail',
    templateUrl: './parametrage-detail.component.html'
})
export class ParametrageDetailComponent implements OnInit {
    parametrage: IParametrage;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ parametrage }) => {
            this.parametrage = parametrage;
        });
    }

    previousState() {
        window.history.back();
    }
}
