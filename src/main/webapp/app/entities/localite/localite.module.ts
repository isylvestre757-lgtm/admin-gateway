import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    LocaliteComponent,
    LocaliteDetailComponent,
    LocaliteUpdateComponent,
    LocaliteDeletePopupComponent,
    LocaliteDeleteDialogComponent,
    localiteRoute,
    localitePopupRoute
} from './';

import { RegionComponent } from './region.component';

const ENTITY_STATES = [...localiteRoute, ...localitePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        RegionComponent,
        LocaliteComponent,
        LocaliteDetailComponent,
        LocaliteUpdateComponent,
        LocaliteDeleteDialogComponent,
        LocaliteDeletePopupComponent
    ],
    entryComponents: [
        RegionComponent,
        LocaliteComponent,
        LocaliteUpdateComponent,
        LocaliteDeleteDialogComponent,
        LocaliteDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayLocaliteModule {}
