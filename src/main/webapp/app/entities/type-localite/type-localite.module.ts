import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypeLocaliteComponent,
    TypeLocaliteDetailComponent,
    TypeLocaliteUpdateComponent,
    TypeLocaliteDeletePopupComponent,
    TypeLocaliteDeleteDialogComponent,
    typeLocaliteRoute,
    typeLocalitePopupRoute
} from './';

const ENTITY_STATES = [...typeLocaliteRoute, ...typeLocalitePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeLocaliteComponent,
        TypeLocaliteDetailComponent,
        TypeLocaliteUpdateComponent,
        TypeLocaliteDeleteDialogComponent,
        TypeLocaliteDeletePopupComponent
    ],
    entryComponents: [
        TypeLocaliteComponent,
        TypeLocaliteUpdateComponent,
        TypeLocaliteDeleteDialogComponent,
        TypeLocaliteDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypeLocaliteModule {}
