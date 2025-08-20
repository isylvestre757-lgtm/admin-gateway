import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    SchemaComptableComponent,
    SchemaComptableDetailComponent,
    SchemaComptableUpdateComponent,
    SchemaComptableDeletePopupComponent,
    SchemaComptableDeleteDialogComponent,
    schemaComptableRoute,
    schemaComptablePopupRoute
} from './';

const ENTITY_STATES = [...schemaComptableRoute, ...schemaComptablePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        SchemaComptableComponent,
        SchemaComptableDetailComponent,
        SchemaComptableUpdateComponent,
        SchemaComptableDeleteDialogComponent,
        SchemaComptableDeletePopupComponent
    ],
    entryComponents: [
        SchemaComptableComponent,
        SchemaComptableUpdateComponent,
        SchemaComptableDeleteDialogComponent,
        SchemaComptableDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewaySchemaComptableModule {}
