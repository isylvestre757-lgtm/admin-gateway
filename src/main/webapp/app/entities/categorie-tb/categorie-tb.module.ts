import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    CategorieTBComponent,
    CategorieTBDetailComponent,
    CategorieTBUpdateComponent,
    CategorieTBDeletePopupComponent,
    CategorieTBDeleteDialogComponent,
    CategorieTBRoute,
    CategorieTBPopupRoute
} from '.';

const ENTITY_STATES = [...CategorieTBRoute, ...CategorieTBPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        CategorieTBComponent,
        CategorieTBDetailComponent,
        CategorieTBUpdateComponent,
        CategorieTBDeleteDialogComponent,
        CategorieTBDeletePopupComponent
    ],
    entryComponents: [CategorieTBComponent, CategorieTBUpdateComponent, CategorieTBDeleteDialogComponent, CategorieTBDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayCategorieTBModule {}
