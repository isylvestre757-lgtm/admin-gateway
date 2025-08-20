import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    RoleTypeStructureComponent,
    RoleTypeStructureDetailComponent,
    RoleTypeStructureUpdateComponent,
    RoleTypeStructureDeletePopupComponent,
    RoleTypeStructureDeleteDialogComponent,
    roleTypeStructureRoute,
    roleTypeStructurePopupRoute
} from './';

const ENTITY_STATES = [...roleTypeStructureRoute, ...roleTypeStructurePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        RoleTypeStructureComponent,
        RoleTypeStructureDetailComponent,
        RoleTypeStructureUpdateComponent,
        RoleTypeStructureDeleteDialogComponent,
        RoleTypeStructureDeletePopupComponent
    ],
    entryComponents: [
        RoleTypeStructureComponent,
        RoleTypeStructureUpdateComponent,
        RoleTypeStructureDeleteDialogComponent,
        RoleTypeStructureDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayRoleTypeStructureModule {}
