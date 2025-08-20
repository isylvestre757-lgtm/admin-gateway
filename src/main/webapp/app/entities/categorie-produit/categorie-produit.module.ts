import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    CategorieProduitComponent,
    CategorieProduitDetailComponent,
    CategorieProduitUpdateComponent,
    CategorieProduitDeletePopupComponent,
    CategorieProduitDeleteDialogComponent,
    CategorieProduitRoute,
    CategorieProduitPopupRoute
} from '.';

const ENTITY_STATES = [...CategorieProduitRoute, ...CategorieProduitPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        CategorieProduitComponent,
        CategorieProduitDetailComponent,
        CategorieProduitUpdateComponent,
        CategorieProduitDeleteDialogComponent,
        CategorieProduitDeletePopupComponent
    ],
    entryComponents: [
        CategorieProduitComponent,
        CategorieProduitUpdateComponent,
        CategorieProduitDeleteDialogComponent,
        CategorieProduitDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayCategorieProduitModule {}
