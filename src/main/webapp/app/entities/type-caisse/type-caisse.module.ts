import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypeCaisseComponent,
    TypeCaisseDetailComponent,
    TypeCaisseUpdateComponent,
    TypeCaisseDeletePopupComponent,
    TypeCaisseDeleteDialogComponent,
    typeCaisseRoute,
    typeCaissePopupRoute
} from './';

const ENTITY_STATES = [...typeCaisseRoute, ...typeCaissePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeCaisseComponent,
        TypeCaisseDetailComponent,
        TypeCaisseUpdateComponent,
        TypeCaisseDeleteDialogComponent,
        TypeCaisseDeletePopupComponent
    ],
    entryComponents: [TypeCaisseComponent, TypeCaisseUpdateComponent, TypeCaisseDeleteDialogComponent, TypeCaisseDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypeCaisseModule {}
