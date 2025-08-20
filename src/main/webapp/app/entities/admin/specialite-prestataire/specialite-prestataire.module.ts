import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    SpecialitePrestataireComponent,
    SpecialitePrestataireDetailComponent,
    SpecialitePrestataireUpdateComponent,
    SpecialitePrestataireDeletePopupComponent,
    SpecialitePrestataireDeleteDialogComponent,
    specialitePrestataireRoute,
    specialitePrestatairePopupRoute
} from './';

const ENTITY_STATES = [...specialitePrestataireRoute, ...specialitePrestatairePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        SpecialitePrestataireComponent,
        SpecialitePrestataireDetailComponent,
        SpecialitePrestataireUpdateComponent,
        SpecialitePrestataireDeleteDialogComponent,
        SpecialitePrestataireDeletePopupComponent
    ],
    entryComponents: [
        SpecialitePrestataireComponent,
        SpecialitePrestataireUpdateComponent,
        SpecialitePrestataireDeleteDialogComponent,
        SpecialitePrestataireDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdminSpecialitePrestataireModule {}
