import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPrestataire } from 'app/shared/model/prestataire.model';

@Component({
    selector: 'jhi-prestataire-detail',
    templateUrl: './prestataire-detail.component.html'
})
export class PrestataireDetailComponent implements OnInit {
    prestataire: IPrestataire;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ prestataire }) => {
            this.prestataire = prestataire;
        });
    }

    previousState() {
        window.history.back();
    }
}
