import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IServiceoffertMedicament } from 'app/shared/model/serviceoffert-medicament.model';

@Component({
    selector: 'jhi-serviceoffert-medicament-detail',
    templateUrl: './serviceoffert-medicament-detail.component.html'
})
export class ServiceoffertMedicamentDetailComponent implements OnInit {
    serviceoffertMedicament: IServiceoffertMedicament;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ serviceoffertMedicament }) => {
            this.serviceoffertMedicament = serviceoffertMedicament;
        });
    }

    previousState() {
        window.history.back();
    }
}
