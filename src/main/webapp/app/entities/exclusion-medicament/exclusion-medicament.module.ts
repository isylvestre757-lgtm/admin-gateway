import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    ExclusionMedicamentComponent,
    ExclusionMedicamentDetailComponent,
    ExclusionMedicamentUpdateComponent,
    ExclusionMedicamentDeletePopupComponent,
    ExclusionMedicamentDeleteDialogComponent,
    exclusionMedicamentRoute,
    exclusionMedicamentPopupRoute
} from './';

const ENTITY_STATES = [...exclusionMedicamentRoute, ...exclusionMedicamentPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        ExclusionMedicamentComponent,
        ExclusionMedicamentDetailComponent,
        ExclusionMedicamentUpdateComponent,
        ExclusionMedicamentDeleteDialogComponent,
        ExclusionMedicamentDeletePopupComponent
    ],
    entryComponents: [
        ExclusionMedicamentComponent,
        ExclusionMedicamentUpdateComponent,
        ExclusionMedicamentDeleteDialogComponent,
        ExclusionMedicamentDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayExclusionMedicamentModule {}
