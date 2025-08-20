import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    CategorieOperationComponent,
    CategorieOperationDetailComponent,
    CategorieOperationUpdateComponent,
    CategorieOperationDeletePopupComponent,
    CategorieOperationDeleteDialogComponent,
    categorieOperationRoute,
    categorieOperationPopupRoute
} from './';

const ENTITY_STATES = [...categorieOperationRoute, ...categorieOperationPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        CategorieOperationComponent,
        CategorieOperationDetailComponent,
        CategorieOperationUpdateComponent,
        CategorieOperationDeleteDialogComponent,
        CategorieOperationDeletePopupComponent
    ],
    entryComponents: [
        CategorieOperationComponent,
        CategorieOperationUpdateComponent,
        CategorieOperationDeleteDialogComponent,
        CategorieOperationDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayCategorieOperationModule {}
