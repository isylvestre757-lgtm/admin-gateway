import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypeCompteComponent,
    TypeCompteDetailComponent,
    TypeCompteUpdateComponent,
    TypeCompteDeletePopupComponent,
    TypeCompteDeleteDialogComponent,
    typeCompteRoute,
    typeComptePopupRoute
} from './';

const ENTITY_STATES = [...typeCompteRoute, ...typeComptePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeCompteComponent,
        TypeCompteDetailComponent,
        TypeCompteUpdateComponent,
        TypeCompteDeleteDialogComponent,
        TypeCompteDeletePopupComponent
    ],
    entryComponents: [TypeCompteComponent, TypeCompteUpdateComponent, TypeCompteDeleteDialogComponent, TypeCompteDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypeCompteModule {}
