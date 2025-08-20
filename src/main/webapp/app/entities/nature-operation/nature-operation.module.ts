import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    NatureOperationComponent,
    NatureOperationDetailComponent,
    NatureOperationUpdateComponent,
    NatureOperationDeletePopupComponent,
    NatureOperationDeleteDialogComponent,
    natureOperationRoute,
    natureOperationPopupRoute
} from './';

const ENTITY_STATES = [...natureOperationRoute, ...natureOperationPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        NatureOperationComponent,
        NatureOperationDetailComponent,
        NatureOperationUpdateComponent,
        NatureOperationDeleteDialogComponent,
        NatureOperationDeletePopupComponent
    ],
    entryComponents: [
        NatureOperationComponent,
        NatureOperationUpdateComponent,
        NatureOperationDeleteDialogComponent,
        NatureOperationDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayNatureOperationModule {}
