import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    CompteSchemaComponent,
    CompteSchemaDetailComponent,
    CompteSchemaUpdateComponent,
    CompteSchemaDeletePopupComponent,
    CompteSchemaDeleteDialogComponent,
    compteSchemaRoute,
    compteSchemaPopupRoute
} from './';

const ENTITY_STATES = [...compteSchemaRoute, ...compteSchemaPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        CompteSchemaComponent,
        CompteSchemaDetailComponent,
        CompteSchemaUpdateComponent,
        CompteSchemaDeleteDialogComponent,
        CompteSchemaDeletePopupComponent
    ],
    entryComponents: [
        CompteSchemaComponent,
        CompteSchemaUpdateComponent,
        CompteSchemaDeleteDialogComponent,
        CompteSchemaDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayCompteSchemaModule {}
