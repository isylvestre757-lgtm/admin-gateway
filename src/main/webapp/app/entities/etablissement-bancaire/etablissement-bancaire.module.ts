import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    EtablissementBancaireComponent,
    EtablissementBancaireDetailComponent,
    EtablissementBancaireUpdateComponent,
    EtablissementBancaireDeletePopupComponent,
    EtablissementBancaireDeleteDialogComponent,
    etablissementBancaireRoute,
    etablissementBancairePopupRoute
} from './';

const ENTITY_STATES = [...etablissementBancaireRoute, ...etablissementBancairePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        EtablissementBancaireComponent,
        EtablissementBancaireDetailComponent,
        EtablissementBancaireUpdateComponent,
        EtablissementBancaireDeleteDialogComponent,
        EtablissementBancaireDeletePopupComponent
    ],
    entryComponents: [
        EtablissementBancaireComponent,
        EtablissementBancaireUpdateComponent,
        EtablissementBancaireDeleteDialogComponent,
        EtablissementBancaireDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayEtablissementBancaireModule {}
