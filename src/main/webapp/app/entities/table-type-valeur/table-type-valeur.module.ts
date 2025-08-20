import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TableTypeValeurComponent,
    TableTypeValeurDetailComponent,
    TableTypeValeurUpdateComponent,
    TableTypeValeurDeletePopupComponent,
    TableTypeValeurDeleteDialogComponent,
    tableTypeValeurRoute,
    tableTypeValeurPopupRoute
} from './';

const ENTITY_STATES = [...tableTypeValeurRoute, ...tableTypeValeurPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TableTypeValeurComponent,
        TableTypeValeurDetailComponent,
        TableTypeValeurUpdateComponent,
        TableTypeValeurDeleteDialogComponent,
        TableTypeValeurDeletePopupComponent
    ],
    entryComponents: [
        TableTypeValeurComponent,
        TableTypeValeurUpdateComponent,
        TableTypeValeurDeleteDialogComponent,
        TableTypeValeurDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTableTypeValeurModule {}
