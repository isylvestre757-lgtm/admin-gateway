import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITraceUtilisateur } from 'app/shared/model/trace-utilisateur.model';

@Component({
    selector: 'jhi-trace-utilisateur-detail',
    templateUrl: './trace-utilisateur-detail.component.html'
})
export class TraceUtilisateurDetailComponent implements OnInit {
    traceUtilisateur: ITraceUtilisateur;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ traceUtilisateur }) => {
            this.traceUtilisateur = traceUtilisateur;
        });
    }

    previousState() {
        window.history.back();
    }
}
