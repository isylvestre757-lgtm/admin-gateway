import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypeArreteCaisseComponent,
    TypeArreteCaisseDetailComponent,
    TypeArreteCaisseUpdateComponent,
    TypeArreteCaisseDeletePopupComponent,
    TypeArreteCaisseDeleteDialogComponent,
    typeArreteCaisseRoute,
    typeArreteCaissePopupRoute
} from './';

const ENTITY_STATES = [...typeArreteCaisseRoute, ...typeArreteCaissePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeArreteCaisseComponent,
        TypeArreteCaisseDetailComponent,
        TypeArreteCaisseUpdateComponent,
        TypeArreteCaisseDeleteDialogComponent,
        TypeArreteCaisseDeletePopupComponent
    ],
    entryComponents: [
        TypeArreteCaisseComponent,
        TypeArreteCaisseUpdateComponent,
        TypeArreteCaisseDeleteDialogComponent,
        TypeArreteCaisseDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypeArreteCaisseModule {}
