import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    TestscrollComponent,
    TestscrollDetailComponent,
    TestscrollUpdateComponent,
    TestscrollDeletePopupComponent,
    TestscrollDeleteDialogComponent,
    testscrollRoute,
    testscrollPopupRoute
} from './';

const ENTITY_STATES = [...testscrollRoute, ...testscrollPopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TestscrollComponent,
        TestscrollDetailComponent,
        TestscrollUpdateComponent,
        TestscrollDeleteDialogComponent,
        TestscrollDeletePopupComponent
    ],
    entryComponents: [TestscrollComponent, TestscrollUpdateComponent, TestscrollDeleteDialogComponent, TestscrollDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayTestscrollModule {}
