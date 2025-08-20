import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    ParametrageComponent,
    ParametrageDetailComponent,
    ParametrageUpdateComponent,
    ParametrageDeletePopupComponent,
    ParametrageDeleteDialogComponent,
    parametrageRoute,
    parametragePopupRoute
} from './';

const ENTITY_STATES = [...parametrageRoute, ...parametragePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        ParametrageComponent,
        ParametrageDetailComponent,
        ParametrageUpdateComponent,
        ParametrageDeleteDialogComponent,
        ParametrageDeletePopupComponent
    ],
    entryComponents: [ParametrageComponent, ParametrageUpdateComponent, ParametrageDeleteDialogComponent, ParametrageDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayParametrageModule {}
