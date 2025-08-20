import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    ExclusionServiceComponent,
    ExclusionServiceDetailComponent,
    ExclusionServiceUpdateComponent,
    ExclusionServiceDeletePopupComponent,
    ExclusionServiceDeleteDialogComponent,
    exclusionServiceRoute,
    exclusionServicePopupRoute
} from './';

const ENTITY_STATES = [...exclusionServiceRoute, ...exclusionServicePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        ExclusionServiceComponent,
        ExclusionServiceDetailComponent,
        ExclusionServiceUpdateComponent,
        ExclusionServiceDeleteDialogComponent,
        ExclusionServiceDeletePopupComponent
    ],
    entryComponents: [
        ExclusionServiceComponent,
        ExclusionServiceUpdateComponent,
        ExclusionServiceDeleteDialogComponent,
        ExclusionServiceDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayExclusionServiceModule {}
