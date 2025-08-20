import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TypePieceComponent,
    TypePieceDetailComponent,
    TypePieceUpdateComponent,
    TypePieceDeletePopupComponent,
    TypePieceDeleteDialogComponent,
    typePieceRoute,
    typePiecePopupRoute
} from './';

const ENTITY_STATES = [...typePieceRoute, ...typePiecePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypePieceComponent,
        TypePieceDetailComponent,
        TypePieceUpdateComponent,
        TypePieceDeleteDialogComponent,
        TypePieceDeletePopupComponent
    ],
    entryComponents: [TypePieceComponent, TypePieceUpdateComponent, TypePieceDeleteDialogComponent, TypePieceDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTypePieceModule {}
