import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IExclusionMedicament } from 'app/shared/model/exclusion-medicament.model';

@Component({
    selector: 'jhi-exclusion-medicament-detail',
    templateUrl: './exclusion-medicament-detail.component.html'
})
export class ExclusionMedicamentDetailComponent implements OnInit {
    exclusionMedicament: IExclusionMedicament;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ exclusionMedicament }) => {
            this.exclusionMedicament = exclusionMedicament;
        });
    }

    previousState() {
        window.history.back();
    }
}
