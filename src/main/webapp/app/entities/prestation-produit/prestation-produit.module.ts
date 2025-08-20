import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    PrestationProduitComponent,
    PrestationProduitDetailComponent,
    PrestationProduitUpdateComponent,
    PrestationProduitDeletePopupComponent,
    PrestationProduitDeleteDialogComponent,
    prestationProduitRoute,
    prestationProduitPopupRoute
} from './';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';
import { PrestationProduitUpdateOneComponent } from './prestation-produit-update-one.component';

const ENTITY_STATES = [...prestationProduitRoute, ...prestationProduitPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES), AutocompleteLibModule],
    declarations: [
        PrestationProduitComponent,
        PrestationProduitDetailComponent,
        PrestationProduitUpdateComponent,
        PrestationProduitUpdateOneComponent,
        PrestationProduitDeleteDialogComponent,
        PrestationProduitDeletePopupComponent
    ],
    entryComponents: [
        PrestationProduitComponent,
        PrestationProduitUpdateComponent,
        PrestationProduitUpdateOneComponent,
        PrestationProduitDeleteDialogComponent,
        PrestationProduitDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayPrestationProduitModule {}
