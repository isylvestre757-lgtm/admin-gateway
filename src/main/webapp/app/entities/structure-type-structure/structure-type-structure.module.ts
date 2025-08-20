import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    StructureTypeStructureComponent,
    StructureTypeStructureDetailComponent,
    StructureTypeStructureUpdateComponent,
    StructureTypeStructureDeletePopupComponent,
    StructureTypeStructureDeleteDialogComponent,
    structureTypeStructureRoute,
    structureTypeStructurePopupRoute
} from './';

const ENTITY_STATES = [...structureTypeStructureRoute, ...structureTypeStructurePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        StructureTypeStructureComponent,
        StructureTypeStructureDetailComponent,
        StructureTypeStructureUpdateComponent,
        StructureTypeStructureDeleteDialogComponent,
        StructureTypeStructureDeletePopupComponent
    ],
    entryComponents: [
        StructureTypeStructureComponent,
        StructureTypeStructureUpdateComponent,
        StructureTypeStructureDeleteDialogComponent,
        StructureTypeStructureDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayStructureTypeStructureModule {}
