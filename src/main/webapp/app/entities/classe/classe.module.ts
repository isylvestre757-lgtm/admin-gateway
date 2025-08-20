import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    ClasseComponent,
    ClasseDetailComponent,
    ClasseUpdateComponent,
    ClasseDeletePopupComponent,
    ClasseDeleteDialogComponent,
    classeRoute,
    classePopupRoute
} from './';

const ENTITY_STATES = [...classeRoute, ...classePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [ClasseComponent, ClasseDetailComponent, ClasseUpdateComponent, ClasseDeleteDialogComponent, ClasseDeletePopupComponent],
    entryComponents: [ClasseComponent, ClasseUpdateComponent, ClasseDeleteDialogComponent, ClasseDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayClasseModule {}
