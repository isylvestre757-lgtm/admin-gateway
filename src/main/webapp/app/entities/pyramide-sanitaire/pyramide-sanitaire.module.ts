import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    PyramideSanitaireComponent,
    PyramideSanitaireDetailComponent,
    PyramideSanitaireUpdateComponent,
    PyramideSanitaireDeletePopupComponent,
    PyramideSanitaireDeleteDialogComponent,
    pyramideSanitaireRoute,
    pyramideSanitairePopupRoute
} from './';

import { TreeTableModule } from 'ng-treetable';
import { PyramideSanitaireTreeComponent } from './pyramide-sanitaire-tree.component';

const ENTITY_STATES = [...pyramideSanitaireRoute, ...pyramideSanitairePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES), TreeTableModule],
    declarations: [
        PyramideSanitaireComponent,
        PyramideSanitaireDetailComponent,
        PyramideSanitaireUpdateComponent,
        PyramideSanitaireDeleteDialogComponent,
        PyramideSanitaireDeletePopupComponent,
        PyramideSanitaireTreeComponent
    ],
    entryComponents: [
        PyramideSanitaireComponent,
        PyramideSanitaireUpdateComponent,
        PyramideSanitaireDeleteDialogComponent,
        PyramideSanitaireDeletePopupComponent
    ],
    bootstrap: [PyramideSanitaireTreeComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayPyramideSanitaireModule {}
