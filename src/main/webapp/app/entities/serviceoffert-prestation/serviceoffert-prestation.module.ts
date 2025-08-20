import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    ServiceoffertPrestationComponent,
    ServiceoffertPrestationDetailComponent,
    ServiceoffertPrestationUpdateComponent,
    ServiceoffertPrestationDeletePopupComponent,
    ServiceoffertPrestationDeleteDialogComponent,
    serviceoffertPrestationRoute,
    serviceoffertPrestationPopupRoute
} from './';

const ENTITY_STATES = [...serviceoffertPrestationRoute, ...serviceoffertPrestationPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        ServiceoffertPrestationComponent,
        ServiceoffertPrestationDetailComponent,
        ServiceoffertPrestationUpdateComponent,
        ServiceoffertPrestationDeleteDialogComponent,
        ServiceoffertPrestationDeletePopupComponent
    ],
    entryComponents: [
        ServiceoffertPrestationComponent,
        ServiceoffertPrestationUpdateComponent,
        ServiceoffertPrestationDeleteDialogComponent,
        ServiceoffertPrestationDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayServiceoffertPrestationModule {}
