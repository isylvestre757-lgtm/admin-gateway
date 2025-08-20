import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    StructureComponent,
    StructureDetailComponent,
    StructureUpdateComponent,
    StructureDeletePopupComponent,
    StructureDeleteDialogComponent,
    StructureTypeStructurePopupComponent,
    StructureTypeStructureDeletePopupComponent,
    structureRoute,
    structurePopupRoute
} from './';

const ENTITY_STATES = [...structureRoute, ...structurePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        StructureComponent,
        StructureDetailComponent,
        StructureUpdateComponent,
        StructureDeleteDialogComponent,
        StructureDeletePopupComponent,
        StructureTypeStructurePopupComponent,
        StructureTypeStructureDeletePopupComponent
    ],
    entryComponents: [
        StructureComponent,
        StructureUpdateComponent,
        StructureDeleteDialogComponent,
        StructureDeletePopupComponent,
        StructureTypeStructurePopupComponent,
        StructureTypeStructureDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayStructureModule {}
