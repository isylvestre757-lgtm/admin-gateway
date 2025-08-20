import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TableValeurComponent,
    TableValeurDetailComponent,
    TableValeurUpdateComponent,
    TableValeurDeletePopupComponent,
    TableValeurDeleteDialogComponent,
    tableValeurRoute,
    tableValeurPopupRoute
} from './';

const ENTITY_STATES = [...tableValeurRoute, ...tableValeurPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TableValeurComponent,
        TableValeurDetailComponent,
        TableValeurUpdateComponent,
        TableValeurDeleteDialogComponent,
        TableValeurDeletePopupComponent
    ],
    entryComponents: [TableValeurComponent, TableValeurUpdateComponent, TableValeurDeleteDialogComponent, TableValeurDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTableValeurModule {}
