import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { INomenclature } from 'app/shared/model/nomenclature.model';

@Component({
    selector: 'jhi-nomenclature-detail',
    templateUrl: './nomenclature-detail.component.html'
})
export class NomenclatureDetailComponent implements OnInit {
    nomenclature: INomenclature;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ nomenclature }) => {
            this.nomenclature = nomenclature;
        });
    }

    previousState() {
        window.history.back();
    }
}
