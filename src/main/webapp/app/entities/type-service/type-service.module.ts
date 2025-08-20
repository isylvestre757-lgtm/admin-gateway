import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypeServiceComponent,
    TypeServiceDetailComponent,
    TypeServiceUpdateComponent,
    TypeServiceDeletePopupComponent,
    TypeServiceDeleteDialogComponent,
    typeServiceRoute,
    typeServicePopupRoute
} from './';

const ENTITY_STATES = [...typeServiceRoute, ...typeServicePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeServiceComponent,
        TypeServiceDetailComponent,
        TypeServiceUpdateComponent,
        TypeServiceDeleteDialogComponent,
        TypeServiceDeletePopupComponent
    ],
    entryComponents: [TypeServiceComponent, TypeServiceUpdateComponent, TypeServiceDeleteDialogComponent, TypeServiceDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypeServiceModule {}
