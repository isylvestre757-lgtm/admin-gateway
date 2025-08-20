import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    MedicamentComponent,
    MedicamentDetailComponent,
    MedicamentUpdateComponent,
    MedicamentDeletePopupComponent,
    MedicamentDeleteDialogComponent,
    medicamentRoute,
    medicamentPopupRoute
} from './';

const ENTITY_STATES = [...medicamentRoute, ...medicamentPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        MedicamentComponent,
        MedicamentDetailComponent,
        MedicamentUpdateComponent,
        MedicamentDeleteDialogComponent,
        MedicamentDeletePopupComponent
    ],
    entryComponents: [MedicamentComponent, MedicamentUpdateComponent, MedicamentDeleteDialogComponent, MedicamentDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayMedicamentModule {}
