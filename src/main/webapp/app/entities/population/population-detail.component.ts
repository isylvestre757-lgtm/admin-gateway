import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPopulation } from 'app/shared/model/population.model';

@Component({
    selector: 'jhi-population-detail',
    templateUrl: './population-detail.component.html'
})
export class PopulationDetailComponent implements OnInit {
    population: IPopulation;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ population }) => {
            this.population = population;
        });
    }

    previousState() {
        window.history.back();
    }
}
