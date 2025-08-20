import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypeStructureComponent,
    TypeStructureDetailComponent,
    TypeStructureUpdateComponent,
    TypeStructureDeletePopupComponent,
    TypeStructureDeleteDialogComponent,
    typeStructureRoute,
    typeStructurePopupRoute
} from './';

const ENTITY_STATES = [...typeStructureRoute, ...typeStructurePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeStructureComponent,
        TypeStructureDetailComponent,
        TypeStructureUpdateComponent,
        TypeStructureDeleteDialogComponent,
        TypeStructureDeletePopupComponent
    ],
    entryComponents: [
        TypeStructureComponent,
        TypeStructureUpdateComponent,
        TypeStructureDeleteDialogComponent,
        TypeStructureDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypeStructureModule {}
