import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeMoyenPaiement } from 'app/shared/model/type-moyen-paiement.model';

@Component({
    selector: 'jhi-type-moyen-paiement-detail',
    templateUrl: './type-moyen-paiement-detail.component.html'
})
export class TypeMoyenPaiementDetailComponent implements OnInit {
    typeMoyenPaiement: ITypeMoyenPaiement;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeMoyenPaiement }) => {
            this.typeMoyenPaiement = typeMoyenPaiement;
        });
    }

    previousState() {
        window.history.back();
    }
}
