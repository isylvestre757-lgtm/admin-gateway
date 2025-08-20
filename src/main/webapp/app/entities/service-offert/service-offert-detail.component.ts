import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { ServiceOffertService } from './service-offert.service';
import { HttpResponse } from '@angular/common/http';
import { IServicePrestationsMedicaments } from 'app/shared/model/service-prestations-medicaments.model';
import { IMedicament } from 'app/shared/model/medicament.model';
import { IPrestation } from 'app/shared/model/prestation.model';

@Component({
    selector: 'jhi-service-offert-detail',
    templateUrl: './service-offert-detail.component.html',
    styleUrls: ['./service-offert.scss']
})
export class ServiceOffertDetailComponent implements OnInit {
    serviceOffert: IServiceOffert;
    medicaments: IMedicament[];
    prestations: IPrestation[];
    servicePrestationMedicament: IServicePrestationsMedicaments;

    constructor(protected activatedRoute: ActivatedRoute, protected serviceOffertService: ServiceOffertService) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ serviceOffert }) => {
            this.serviceOffert = serviceOffert;
            this.loadServiceOffertDetails(this.serviceOffert.id);
        });
    }

    loadServiceOffertDetails(serviceOffertId: number) {
        this.serviceOffertService
            .findDetailServiceOffert(serviceOffertId)
            .subscribe((res: HttpResponse<IServicePrestationsMedicaments>) => {
                this.servicePrestationMedicament = res.body;
                if (
                    this.servicePrestationMedicament.service.typeService !== null &&
                    this.servicePrestationMedicament.service.typeService.categorie == 'MEDICAMENT'
                ) {
                    this.medicaments = this.servicePrestationMedicament.medicaments;
                } else if (
                    this.servicePrestationMedicament.service.typeService !== null &&
                    this.servicePrestationMedicament.service.typeService.categorie == 'PRESTATION'
                ) {
                    this.prestations = this.servicePrestationMedicament.prestations;
                }
            });
    }

    previousState() {
        window.history.back();
    }
}
