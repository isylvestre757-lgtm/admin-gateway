import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    AppliComponent,
    AppliDetailComponent,
    AppliUpdateComponent,
    AppliDeletePopupComponent,
    AppliDeleteDialogComponent,
    appliRoute,
    appliPopupRoute
} from './';

const ENTITY_STATES = [...appliRoute, ...appliPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [AppliComponent, AppliDetailComponent, AppliUpdateComponent, AppliDeleteDialogComponent, AppliDeletePopupComponent],
    entryComponents: [AppliComponent, AppliUpdateComponent, AppliDeleteDialogComponent, AppliDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayAppliModule {}
