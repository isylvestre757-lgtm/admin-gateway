import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    PartenaireCtmComponent,
    PartenaireCtmDetailComponent,
    PartenaireCtmUpdateComponent,
    PartenaireCtmDeletePopupComponent,
    PartenaireCtmDeleteDialogComponent,
    partenaireCtmRoute,
    partenaireCtmPopupRoute
} from './';

const ENTITY_STATES = [...partenaireCtmRoute, ...partenaireCtmPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        PartenaireCtmComponent,
        PartenaireCtmDetailComponent,
        PartenaireCtmUpdateComponent,
        PartenaireCtmDeleteDialogComponent,
        PartenaireCtmDeletePopupComponent
    ],
    entryComponents: [
        PartenaireCtmComponent,
        PartenaireCtmUpdateComponent,
        PartenaireCtmDeleteDialogComponent,
        PartenaireCtmDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayPartenaireCtmModule {}
