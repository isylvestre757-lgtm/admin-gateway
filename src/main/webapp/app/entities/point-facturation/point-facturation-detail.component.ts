import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPointFacturation } from 'app/shared/model/point-facturation.model';

@Component({
    selector: 'jhi-point-facturation-detail',
    templateUrl: './point-facturation-detail.component.html'
})
export class PointFacturationDetailComponent implements OnInit {
    pointFacturation: IPointFacturation;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ pointFacturation }) => {
            this.pointFacturation = pointFacturation;
        });
    }

    previousState() {
        window.history.back();
    }
}
