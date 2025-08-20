import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    NomenclatureComponent,
    NomenclatureDetailComponent,
    NomenclatureUpdateComponent,
    NomenclatureDeletePopupComponent,
    NomenclatureDeleteDialogComponent,
    nomenclatureRoute,
    nomenclaturePopupRoute
} from './';

const ENTITY_STATES = [...nomenclatureRoute, ...nomenclaturePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        NomenclatureComponent,
        NomenclatureDetailComponent,
        NomenclatureUpdateComponent,
        NomenclatureDeleteDialogComponent,
        NomenclatureDeletePopupComponent
    ],
    entryComponents: [
        NomenclatureComponent,
        NomenclatureUpdateComponent,
        NomenclatureDeleteDialogComponent,
        NomenclatureDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayNomenclatureModule {}
