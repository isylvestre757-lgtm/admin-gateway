import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypePrestataireComponent,
    TypePrestataireDetailComponent,
    TypePrestataireUpdateComponent,
    TypePrestataireDeletePopupComponent,
    TypePrestataireDeleteDialogComponent,
    typePrestataireRoute,
    typePrestatairePopupRoute
} from './';

const ENTITY_STATES = [...typePrestataireRoute, ...typePrestatairePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypePrestataireComponent,
        TypePrestataireDetailComponent,
        TypePrestataireUpdateComponent,
        TypePrestataireDeleteDialogComponent,
        TypePrestataireDeletePopupComponent
    ],
    entryComponents: [
        TypePrestataireComponent,
        TypePrestataireUpdateComponent,
        TypePrestataireDeleteDialogComponent,
        TypePrestataireDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypePrestataireModule {}
