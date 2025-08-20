import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IParametrageStructure } from 'app/shared/model/parametrage-structure.model';

@Component({
    selector: 'jhi-parametrage-structure-detail',
    templateUrl: './parametrage-structure-detail.component.html'
})
export class ParametrageStructureDetailComponent implements OnInit {
    parametrageStructure: IParametrageStructure;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ parametrageStructure }) => {
            this.parametrageStructure = parametrageStructure;
        });
    }

    previousState() {
        window.history.back();
    }
}
