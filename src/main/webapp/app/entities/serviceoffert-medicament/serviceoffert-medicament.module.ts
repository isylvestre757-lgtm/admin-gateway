import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    ServiceoffertMedicamentComponent,
    ServiceoffertMedicamentDetailComponent,
    ServiceoffertMedicamentUpdateComponent,
    ServiceoffertMedicamentDeletePopupComponent,
    ServiceoffertMedicamentDeleteDialogComponent,
    serviceoffertMedicamentRoute,
    serviceoffertMedicamentPopupRoute
} from './';

const ENTITY_STATES = [...serviceoffertMedicamentRoute, ...serviceoffertMedicamentPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        ServiceoffertMedicamentComponent,
        ServiceoffertMedicamentDetailComponent,
        ServiceoffertMedicamentUpdateComponent,
        ServiceoffertMedicamentDeleteDialogComponent,
        ServiceoffertMedicamentDeletePopupComponent
    ],
    entryComponents: [
        ServiceoffertMedicamentComponent,
        ServiceoffertMedicamentUpdateComponent,
        ServiceoffertMedicamentDeleteDialogComponent,
        ServiceoffertMedicamentDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayServiceoffertMedicamentModule {}
