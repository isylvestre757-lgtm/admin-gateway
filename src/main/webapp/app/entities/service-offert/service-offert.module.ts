import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    ServiceOffertComponent,
    ServiceOffertDetailComponent,
    ServiceOffertUpdateComponent,
    ServiceOffertDeletePopupComponent,
    ServiceOffertDeleteDialogComponent,
    serviceOffertRoute,
    serviceOffertPopupRoute
} from './';

const ENTITY_STATES = [...serviceOffertRoute, ...serviceOffertPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        ServiceOffertComponent,
        ServiceOffertDetailComponent,
        ServiceOffertUpdateComponent,
        ServiceOffertDeleteDialogComponent,
        ServiceOffertDeletePopupComponent
    ],
    entryComponents: [
        ServiceOffertComponent,
        ServiceOffertUpdateComponent,
        ServiceOffertDeleteDialogComponent,
        ServiceOffertDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayServiceOffertModule {}
