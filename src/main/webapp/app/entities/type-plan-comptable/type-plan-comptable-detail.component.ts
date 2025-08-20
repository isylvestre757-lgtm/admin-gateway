import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypePlanComptable } from 'app/shared/model/type-plan-comptable.model';

@Component({
    selector: 'jhi-type-plan-comptable-detail',
    templateUrl: './type-plan-comptable-detail.component.html'
})
export class TypePlanComptableDetailComponent implements OnInit {
    typePlanComptable: ITypePlanComptable;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typePlanComptable }) => {
            this.typePlanComptable = typePlanComptable;
        });
    }

    previousState() {
        window.history.back();
    }
}
