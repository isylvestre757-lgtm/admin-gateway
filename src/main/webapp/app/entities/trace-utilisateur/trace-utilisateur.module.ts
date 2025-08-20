import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TraceUtilisateurComponent,
    TraceUtilisateurDetailComponent,
    TraceUtilisateurUpdateComponent,
    TraceUtilisateurDeletePopupComponent,
    TraceUtilisateurDeleteDialogComponent,
    traceUtilisateurRoute,
    traceUtilisateurPopupRoute
} from './';

const ENTITY_STATES = [...traceUtilisateurRoute, ...traceUtilisateurPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TraceUtilisateurComponent,
        TraceUtilisateurDetailComponent,
        TraceUtilisateurUpdateComponent,
        TraceUtilisateurDeleteDialogComponent,
        TraceUtilisateurDeletePopupComponent
    ],
    entryComponents: [
        TraceUtilisateurComponent,
        TraceUtilisateurUpdateComponent,
        TraceUtilisateurDeleteDialogComponent,
        TraceUtilisateurDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTraceUtilisateurModule {}
