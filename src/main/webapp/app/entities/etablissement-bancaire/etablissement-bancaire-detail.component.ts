import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IEtablissementBancaire } from 'app/shared/model/etablissement-bancaire.model';

@Component({
    selector: 'jhi-etablissement-bancaire-detail',
    templateUrl: './etablissement-bancaire-detail.component.html'
})
export class EtablissementBancaireDetailComponent implements OnInit {
    etablissementBancaire: IEtablissementBancaire;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ etablissementBancaire }) => {
            this.etablissementBancaire = etablissementBancaire;
        });
    }

    previousState() {
        window.history.back();
    }
}
