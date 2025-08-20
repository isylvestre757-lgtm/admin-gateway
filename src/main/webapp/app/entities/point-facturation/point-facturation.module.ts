import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    PointFacturationComponent,
    PointFacturationDetailComponent,
    PointFacturationUpdateComponent,
    PointFacturationDeletePopupComponent,
    PointFacturationDeleteDialogComponent,
    pointFacturationRoute,
    pointFacturationPopupRoute
} from './';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';

const ENTITY_STATES = [...pointFacturationRoute, ...pointFacturationPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES), AutocompleteLibModule],
    declarations: [
        PointFacturationComponent,
        PointFacturationDetailComponent,
        PointFacturationUpdateComponent,
        PointFacturationDeleteDialogComponent,
        PointFacturationDeletePopupComponent
    ],
    entryComponents: [
        PointFacturationComponent,
        PointFacturationUpdateComponent,
        PointFacturationDeleteDialogComponent,
        PointFacturationDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayPointFacturationModule {}
