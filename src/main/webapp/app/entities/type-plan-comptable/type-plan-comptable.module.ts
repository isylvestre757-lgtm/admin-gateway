import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypePlanComptableComponent,
    TypePlanComptableDetailComponent,
    TypePlanComptableUpdateComponent,
    TypePlanComptableDeletePopupComponent,
    TypePlanComptableDeleteDialogComponent,
    typePlanComptableRoute,
    typePlanComptablePopupRoute
} from './';

const ENTITY_STATES = [...typePlanComptableRoute, ...typePlanComptablePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypePlanComptableComponent,
        TypePlanComptableDetailComponent,
        TypePlanComptableUpdateComponent,
        TypePlanComptableDeleteDialogComponent,
        TypePlanComptableDeletePopupComponent
    ],
    entryComponents: [
        TypePlanComptableComponent,
        TypePlanComptableUpdateComponent,
        TypePlanComptableDeleteDialogComponent,
        TypePlanComptableDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypePlanComptableModule {}
