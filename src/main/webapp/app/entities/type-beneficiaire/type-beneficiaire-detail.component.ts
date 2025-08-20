import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeBeneficiaire } from 'app/shared/model/type-beneficiaire.model';

@Component({
    selector: 'jhi-type-beneficiaire-detail',
    templateUrl: './type-beneficiaire-detail.component.html'
})
export class TypeBeneficiaireDetailComponent implements OnInit {
    typeBeneficiaire: ITypeBeneficiaire;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeBeneficiaire }) => {
            this.typeBeneficiaire = typeBeneficiaire;
        });
    }

    previousState() {
        window.history.back();
    }
}
