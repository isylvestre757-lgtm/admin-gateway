import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    CompteComponent,
    CompteDetailComponent,
    CompteUpdateComponent,
    CompteUpdateAjoutComponent,
    CompteDeletePopupComponent,
    CompteDeleteDialogComponent,
    CompteListComponent,
    CompteListTreeComponent,
    compteRoute,
    comptePopupRoute
} from './';
import { TreeTableModule } from 'ng-treetable';

const ENTITY_STATES = [...compteRoute, ...comptePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES), TreeTableModule],
    declarations: [
        CompteComponent,
        CompteDetailComponent,
        CompteUpdateComponent,
        CompteUpdateAjoutComponent,
        CompteDeleteDialogComponent,
        CompteDeletePopupComponent,
        CompteListComponent,
        CompteListTreeComponent
    ],
    entryComponents: [
        CompteComponent,
        CompteUpdateComponent,
        CompteUpdateAjoutComponent,
        CompteDeleteDialogComponent,
        CompteDeletePopupComponent,
        CompteListComponent,
        CompteListTreeComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayCompteModule {}
