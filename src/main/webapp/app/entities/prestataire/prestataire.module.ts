import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    PrestataireComponent,
    PrestataireDetailComponent,
    PrestataireUpdateComponent,
    PrestataireDeletePopupComponent,
    PrestataireDeleteDialogComponent,
    prestataireRoute,
    prestatairePopupRoute
} from './';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';

const ENTITY_STATES = [...prestataireRoute, ...prestatairePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES), AutocompleteLibModule],
    declarations: [
        PrestataireComponent,
        PrestataireDetailComponent,
        PrestataireUpdateComponent,
        PrestataireDeleteDialogComponent,
        PrestataireDeletePopupComponent
    ],
    entryComponents: [PrestataireComponent, PrestataireUpdateComponent, PrestataireDeleteDialogComponent, PrestataireDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayPrestataireModule {}
