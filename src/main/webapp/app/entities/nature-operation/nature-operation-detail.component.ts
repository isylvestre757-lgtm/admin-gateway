import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { INatureOperation } from 'app/shared/model/nature-operation.model';

@Component({
    selector: 'jhi-nature-operation-detail',
    templateUrl: './nature-operation-detail.component.html'
})
export class NatureOperationDetailComponent implements OnInit {
    natureOperation: INatureOperation;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ natureOperation }) => {
            this.natureOperation = natureOperation;
        });
    }

    previousState() {
        window.history.back();
    }
}
