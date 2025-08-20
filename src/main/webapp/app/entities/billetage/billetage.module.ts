import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    BilletageComponent,
    BilletageDetailComponent,
    BilletageUpdateComponent,
    BilletageDeletePopupComponent,
    BilletageDeleteDialogComponent,
    billetageRoute,
    billetagePopupRoute
} from './';

const ENTITY_STATES = [...billetageRoute, ...billetagePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        BilletageComponent,
        BilletageDetailComponent,
        BilletageUpdateComponent,
        BilletageDeleteDialogComponent,
        BilletageDeletePopupComponent
    ],
    entryComponents: [BilletageComponent, BilletageUpdateComponent, BilletageDeleteDialogComponent, BilletageDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayBilletageModule {}
