import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ILocalite } from 'app/shared/model/localite.model';
import { PopulationService } from '../population';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { IPopulation } from 'app/shared/model/population.model';
import { JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-localite-detail',
    templateUrl: './localite-detail.component.html',
    styleUrls: ['./localite.scss']
})
export class LocaliteDetailComponent implements OnInit {
    localite: ILocalite;
    population: IPopulation;

    constructor(
        protected activatedRoute: ActivatedRoute,
        protected populationService: PopulationService,
        protected jhiAlertService: JhiAlertService
    ) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ localite }) => {
            this.localite = localite;
        });

        this.populationService.findByLocalite(this.localite.id).subscribe(
            (res: HttpResponse<IPopulation>) => {
                this.population = res.body;
            },
            (res: HttpErrorResponse) => {
                this.jhiAlertService.error('Population non trouvée');
            }
        );
    }

    previousState() {
        window.history.back();
    }
}
