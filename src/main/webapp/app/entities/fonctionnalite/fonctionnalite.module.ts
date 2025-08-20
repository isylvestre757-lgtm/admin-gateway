import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    FonctionnaliteComponent,
    FonctionnaliteDetailComponent,
    FonctionnaliteUpdateComponent,
    FonctionnaliteDeletePopupComponent,
    FonctionnaliteDeleteDialogComponent,
    fonctionnaliteRoute,
    fonctionnalitePopupRoute
} from './';

const ENTITY_STATES = [...fonctionnaliteRoute, ...fonctionnalitePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        FonctionnaliteComponent,
        FonctionnaliteDetailComponent,
        FonctionnaliteUpdateComponent,
        FonctionnaliteDeleteDialogComponent,
        FonctionnaliteDeletePopupComponent
    ],
    entryComponents: [
        FonctionnaliteComponent,
        FonctionnaliteUpdateComponent,
        FonctionnaliteDeleteDialogComponent,
        FonctionnaliteDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayFonctionnaliteModule {}
