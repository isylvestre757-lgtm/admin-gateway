import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypeMoyenPaiementComponent,
    TypeMoyenPaiementDetailComponent,
    TypeMoyenPaiementUpdateComponent,
    TypeMoyenPaiementDeletePopupComponent,
    TypeMoyenPaiementDeleteDialogComponent,
    typeMoyenPaiementRoute,
    typeMoyenPaiementPopupRoute
} from './';

const ENTITY_STATES = [...typeMoyenPaiementRoute, ...typeMoyenPaiementPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeMoyenPaiementComponent,
        TypeMoyenPaiementDetailComponent,
        TypeMoyenPaiementUpdateComponent,
        TypeMoyenPaiementDeleteDialogComponent,
        TypeMoyenPaiementDeletePopupComponent
    ],
    entryComponents: [
        TypeMoyenPaiementComponent,
        TypeMoyenPaiementUpdateComponent,
        TypeMoyenPaiementDeleteDialogComponent,
        TypeMoyenPaiementDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypeMoyenPaiementModule {}
