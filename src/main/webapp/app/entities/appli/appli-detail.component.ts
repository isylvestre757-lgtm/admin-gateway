import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IAppli } from 'app/shared/model/appli.model';

@Component({
    selector: 'jhi-appli-detail',
    templateUrl: './appli-detail.component.html'
})
export class AppliDetailComponent implements OnInit {
    appli: IAppli;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ appli }) => {
            this.appli = appli;
        });
    }

    previousState() {
        window.history.back();
    }
}
