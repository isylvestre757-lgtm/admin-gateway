import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    UnitePrestationComponent,
    UnitePrestationDetailComponent,
    UnitePrestationUpdateComponent,
    UnitePrestationDeletePopupComponent,
    UnitePrestationDeleteDialogComponent,
    unitePrestationRoute,
    unitePrestationPopupRoute
} from './';

const ENTITY_STATES = [...unitePrestationRoute, ...unitePrestationPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        UnitePrestationComponent,
        UnitePrestationDetailComponent,
        UnitePrestationUpdateComponent,
        UnitePrestationDeleteDialogComponent,
        UnitePrestationDeletePopupComponent
    ],
    entryComponents: [
        UnitePrestationComponent,
        UnitePrestationUpdateComponent,
        UnitePrestationDeleteDialogComponent,
        UnitePrestationDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayUnitePrestationModule {}
