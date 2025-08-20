import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IBilletage } from 'app/shared/model/billetage.model';

@Component({
    selector: 'jhi-billetage-detail',
    templateUrl: './billetage-detail.component.html'
})
export class BilletageDetailComponent implements OnInit {
    billetage: IBilletage;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ billetage }) => {
            this.billetage = billetage;
        });
    }

    previousState() {
        window.history.back();
    }
}
