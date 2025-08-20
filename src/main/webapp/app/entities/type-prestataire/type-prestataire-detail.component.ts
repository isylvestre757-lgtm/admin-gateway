import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';

@Component({
    selector: 'jhi-type-prestataire-detail',
    templateUrl: './type-prestataire-detail.component.html'
})
export class TypePrestataireDetailComponent implements OnInit {
    typePrestataire: ITypePrestataire;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typePrestataire }) => {
            this.typePrestataire = typePrestataire;
        });
    }

    previousState() {
        window.history.back();
    }
}
