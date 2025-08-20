import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypeBeneficiaireComponent,
    TypeBeneficiaireDetailComponent,
    TypeBeneficiaireUpdateComponent,
    TypeBeneficiaireDeletePopupComponent,
    TypeBeneficiaireDeleteDialogComponent,
    typeBeneficiaireRoute,
    typeBeneficiairePopupRoute
} from './';

const ENTITY_STATES = [...typeBeneficiaireRoute, ...typeBeneficiairePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeBeneficiaireComponent,
        TypeBeneficiaireDetailComponent,
        TypeBeneficiaireUpdateComponent,
        TypeBeneficiaireDeleteDialogComponent,
        TypeBeneficiaireDeletePopupComponent
    ],
    entryComponents: [
        TypeBeneficiaireComponent,
        TypeBeneficiaireUpdateComponent,
        TypeBeneficiaireDeleteDialogComponent,
        TypeBeneficiaireDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypeBeneficiaireModule {}
