import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    PopulationComponent,
    PopulationDetailComponent,
    PopulationUpdateComponent,
    PopulationDeletePopupComponent,
    PopulationDeleteDialogComponent,
    populationRoute,
    populationPopupRoute
} from './';

const ENTITY_STATES = [...populationRoute, ...populationPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        PopulationComponent,
        PopulationDetailComponent,
        PopulationUpdateComponent,
        PopulationDeleteDialogComponent,
        PopulationDeletePopupComponent
    ],
    entryComponents: [PopulationComponent, PopulationUpdateComponent, PopulationDeleteDialogComponent, PopulationDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayPopulationModule {}
