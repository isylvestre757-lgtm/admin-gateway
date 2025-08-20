import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';

@Component({
    selector: 'jhi-pyramide-sanitaire-detail',
    templateUrl: './pyramide-sanitaire-detail.component.html'
})
export class PyramideSanitaireDetailComponent implements OnInit {
    pyramideSanitaire: IPyramideSanitaire;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ pyramideSanitaire }) => {
            this.pyramideSanitaire = pyramideSanitaire;
        });
    }

    previousState() {
        window.history.back();
    }
}
