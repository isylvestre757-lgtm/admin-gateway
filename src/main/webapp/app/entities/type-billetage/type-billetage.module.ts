import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypeBilletageComponent,
    TypeBilletageDetailComponent,
    TypeBilletageUpdateComponent,
    TypeBilletageDeletePopupComponent,
    TypeBilletageDeleteDialogComponent,
    typeBilletageRoute,
    typeBilletagePopupRoute
} from './';

const ENTITY_STATES = [...typeBilletageRoute, ...typeBilletagePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeBilletageComponent,
        TypeBilletageDetailComponent,
        TypeBilletageUpdateComponent,
        TypeBilletageDeleteDialogComponent,
        TypeBilletageDeletePopupComponent
    ],
    entryComponents: [
        TypeBilletageComponent,
        TypeBilletageUpdateComponent,
        TypeBilletageDeleteDialogComponent,
        TypeBilletageDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypeBilletageModule {}
