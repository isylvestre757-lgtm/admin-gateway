import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IUniteprestationPrestation } from 'app/shared/model/uniteprestation-prestation.model';

@Component({
    selector: 'jhi-uniteprestation-prestation-detail',
    templateUrl: './uniteprestation-prestation-detail.component.html'
})
export class UniteprestationPrestationDetailComponent implements OnInit {
    uniteprestationPrestation: IUniteprestationPrestation;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ uniteprestationPrestation }) => {
            this.uniteprestationPrestation = uniteprestationPrestation;
        });
    }

    previousState() {
        window.history.back();
    }
}
