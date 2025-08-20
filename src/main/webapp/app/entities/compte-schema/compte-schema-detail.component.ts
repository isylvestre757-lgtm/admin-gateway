import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ICompteSchema } from 'app/shared/model/compte-schema.model';

@Component({
    selector: 'jhi-compte-schema-detail',
    templateUrl: './compte-schema-detail.component.html'
})
export class CompteSchemaDetailComponent implements OnInit {
    compteSchema: ICompteSchema;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ compteSchema }) => {
            this.compteSchema = compteSchema;
        });
    }

    previousState() {
        window.history.back();
    }
}
