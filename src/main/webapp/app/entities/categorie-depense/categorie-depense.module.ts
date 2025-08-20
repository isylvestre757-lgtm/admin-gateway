import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    CategorieDepenseComponent,
    CategorieDepenseDetailComponent,
    CategorieDepenseUpdateComponent,
    CategorieDepenseDeletePopupComponent,
    CategorieDepenseDeleteDialogComponent,
    categorieDepenseRoute,
    categorieDepensePopupRoute
} from './';

const ENTITY_STATES = [...categorieDepenseRoute, ...categorieDepensePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        CategorieDepenseComponent,
        CategorieDepenseDetailComponent,
        CategorieDepenseUpdateComponent,
        CategorieDepenseDeleteDialogComponent,
        CategorieDepenseDeletePopupComponent
    ],
    entryComponents: [
        CategorieDepenseComponent,
        CategorieDepenseUpdateComponent,
        CategorieDepenseDeleteDialogComponent,
        CategorieDepenseDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayCategorieDepenseModule {}
