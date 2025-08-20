import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypeAssureComponent,
    TypeAssureDetailComponent,
    TypeAssureUpdateComponent,
    TypeAssureDeletePopupComponent,
    TypeAssureDeleteDialogComponent,
    typeAssureRoute,
    typeAssurePopupRoute
} from './';

const ENTITY_STATES = [...typeAssureRoute, ...typeAssurePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeAssureComponent,
        TypeAssureDetailComponent,
        TypeAssureUpdateComponent,
        TypeAssureDeleteDialogComponent,
        TypeAssureDeletePopupComponent
    ],
    entryComponents: [TypeAssureComponent, TypeAssureUpdateComponent, TypeAssureDeleteDialogComponent, TypeAssureDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypeAssureModule {}
