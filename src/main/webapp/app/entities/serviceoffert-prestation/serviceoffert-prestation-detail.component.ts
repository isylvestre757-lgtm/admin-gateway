import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IServiceoffertPrestation } from 'app/shared/model/serviceoffert-prestation.model';

@Component({
    selector: 'jhi-serviceoffert-prestation-detail',
    templateUrl: './serviceoffert-prestation-detail.component.html'
})
export class ServiceoffertPrestationDetailComponent implements OnInit {
    serviceoffertPrestation: IServiceoffertPrestation;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ serviceoffertPrestation }) => {
            this.serviceoffertPrestation = serviceoffertPrestation;
        });
    }

    previousState() {
        window.history.back();
    }
}
