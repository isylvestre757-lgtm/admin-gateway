import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ISpecialitePrestataire } from 'app/shared/model/admin/specialite-prestataire.model';

@Component({
    selector: 'jhi-specialite-prestataire-detail',
    templateUrl: './specialite-prestataire-detail.component.html'
})
export class SpecialitePrestataireDetailComponent implements OnInit {
    specialitePrestataire: ISpecialitePrestataire;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ specialitePrestataire }) => {
            this.specialitePrestataire = specialitePrestataire;
        });
    }

    previousState() {
        window.history.back();
    }
}
