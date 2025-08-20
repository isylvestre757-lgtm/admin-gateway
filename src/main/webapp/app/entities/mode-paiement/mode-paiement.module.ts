import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    ModePaiementComponent,
    ModePaiementDetailComponent,
    ModePaiementUpdateComponent,
    ModePaiementDeletePopupComponent,
    ModePaiementDeleteDialogComponent,
    modePaiementRoute,
    modePaiementPopupRoute
} from './';

const ENTITY_STATES = [...modePaiementRoute, ...modePaiementPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        ModePaiementComponent,
        ModePaiementDetailComponent,
        ModePaiementUpdateComponent,
        ModePaiementDeleteDialogComponent,
        ModePaiementDeletePopupComponent
    ],
    entryComponents: [
        ModePaiementComponent,
        ModePaiementUpdateComponent,
        ModePaiementDeleteDialogComponent,
        ModePaiementDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayModePaiementModule {}
