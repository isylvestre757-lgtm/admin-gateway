import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IExclusionService } from 'app/shared/model/exclusion-service.model';

@Component({
    selector: 'jhi-exclusion-service-detail',
    templateUrl: './exclusion-service-detail.component.html'
})
export class ExclusionServiceDetailComponent implements OnInit {
    exclusionService: IExclusionService;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ exclusionService }) => {
            this.exclusionService = exclusionService;
        });
    }

    previousState() {
        window.history.back();
    }
}
