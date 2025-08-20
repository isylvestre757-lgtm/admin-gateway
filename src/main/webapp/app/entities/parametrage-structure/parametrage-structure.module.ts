import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    ParametrageStructureComponent,
    ParametrageStructureDetailComponent,
    ParametrageStructureUpdateComponent,
    ParametrageStructureDeletePopupComponent,
    ParametrageStructureDeleteDialogComponent,
    parametrageStructureRoute,
    parametrageStructurePopupRoute
} from './';

const ENTITY_STATES = [...parametrageStructureRoute, ...parametrageStructurePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        ParametrageStructureComponent,
        ParametrageStructureDetailComponent,
        ParametrageStructureUpdateComponent,
        ParametrageStructureDeleteDialogComponent,
        ParametrageStructureDeletePopupComponent
    ],
    entryComponents: [
        ParametrageStructureComponent,
        ParametrageStructureUpdateComponent,
        ParametrageStructureDeleteDialogComponent,
        ParametrageStructureDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayParametrageStructureModule {}
