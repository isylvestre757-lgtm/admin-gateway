import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    ExclusionPrestationComponent,
    ExclusionPrestationDetailComponent,
    ExclusionPrestationUpdateComponent,
    ExclusionPrestationDeletePopupComponent,
    ExclusionPrestationDeleteDialogComponent,
    exclusionPrestationRoute,
    exclusionPrestationPopupRoute
} from './';

const ENTITY_STATES = [...exclusionPrestationRoute, ...exclusionPrestationPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        ExclusionPrestationComponent,
        ExclusionPrestationDetailComponent,
        ExclusionPrestationUpdateComponent,
        ExclusionPrestationDeleteDialogComponent,
        ExclusionPrestationDeletePopupComponent
    ],
    entryComponents: [
        ExclusionPrestationComponent,
        ExclusionPrestationUpdateComponent,
        ExclusionPrestationDeleteDialogComponent,
        ExclusionPrestationDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayExclusionPrestationModule {}
