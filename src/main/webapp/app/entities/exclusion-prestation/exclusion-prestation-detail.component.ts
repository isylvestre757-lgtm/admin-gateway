import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IExclusionPrestation } from 'app/shared/model/exclusion-prestation.model';

@Component({
    selector: 'jhi-exclusion-prestation-detail',
    templateUrl: './exclusion-prestation-detail.component.html'
})
export class ExclusionPrestationDetailComponent implements OnInit {
    exclusionPrestation: IExclusionPrestation;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ exclusionPrestation }) => {
            this.exclusionPrestation = exclusionPrestation;
        });
    }

    previousState() {
        window.history.back();
    }
}
