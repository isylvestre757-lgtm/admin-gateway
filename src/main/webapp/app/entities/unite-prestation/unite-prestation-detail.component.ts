import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IUnitePrestation } from 'app/shared/model/unite-prestation.model';
import { UnitePrestationService } from './unite-prestation.service';
import { HttpResponse } from '@angular/common/http';
import { IMedicament } from 'app/shared/model/medicament.model';
import { IPrestation } from 'app/shared/model/prestation.model';
import { IUnitePrestationsMedicaments } from 'app/shared/model/unite-prestations-medicaments.model';

@Component({
    selector: 'jhi-unite-prestation-detail',
    templateUrl: './unite-prestation-detail.component.html',
    styleUrls: ['./unite-prestation.scss']
})
export class UnitePrestationDetailComponent implements OnInit {
    unitePrestation: IUnitePrestation;
    medicaments: IMedicament[];
    prestations: IPrestation[];
    unitePrestationMedicament: IUnitePrestationsMedicaments;

    constructor(protected activatedRoute: ActivatedRoute, protected unitePrestationService: UnitePrestationService) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ unitePrestation }) => {
            this.unitePrestation = unitePrestation;
            this.loadUnitePrestationDetails(this.unitePrestation.id);
        });
    }

    loadUnitePrestationDetails(unitePrestationId: number) {
        this.unitePrestationService
            .findDetailUnitePrestation(unitePrestationId)
            .subscribe((res: HttpResponse<IUnitePrestationsMedicaments>) => {
                this.unitePrestationMedicament = res.body;
                /* if (
                    this.servicePrestationMedicament.unite.typeService !== null &&
                    this.servicePrestationMedicament.service.typeService.categorie == 'MEDICAMENT'
                ) {
                    this.medicaments = this.servicePrestationMedicament.medicaments;
                } else if (
                    this.servicePrestationMedicament.service.typeService !== null &&
                    this.servicePrestationMedicament.service.typeService.categorie == 'PRESTATION'
                ) {*/
                this.prestations = this.unitePrestationMedicament.prestations;
                console.log('this.up', this.prestations);
                // }
            });
    }

    previousState() {
        window.history.back();
    }
}
