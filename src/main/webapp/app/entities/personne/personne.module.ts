import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AdmingatewaySharedModule } from 'app/shared';
import {
    PersonneComponent,
    PersonneDetailComponent,
    PersonneAddUserComponent,
    PersonneUpdateComponent,
    PersonneDeletePopupComponent,
    PersonneDeleteDialogComponent,
    PersonneDeleteUserPopupComponent,
    PersonneDeleteUserDialogComponent,
    personneRoute,
    personnePopupRoute,
    PersonneChangePasswordPopupComponent,
    PersonneChangePasswordDialogComponent
} from './';

const ENTITY_STATES = [...personneRoute, ...personnePopupRoute];

@NgModule({
    imports: [AdmingatewaySharedModule, RouterModule.forChild(ENTITY_STATES), FormsModule],
    declarations: [
        PersonneComponent,
        PersonneDetailComponent,
        PersonneAddUserComponent,
        PersonneUpdateComponent,
        PersonneDeleteDialogComponent,
        PersonneDeletePopupComponent,
        PersonneDeleteUserDialogComponent,
        PersonneDeleteUserPopupComponent,
        PersonneChangePasswordDialogComponent,
        PersonneChangePasswordPopupComponent
    ],
    entryComponents: [
        PersonneComponent,
        PersonneUpdateComponent,
        PersonneDeleteDialogComponent,
        PersonneDeletePopupComponent,
        PersonneDeleteUserDialogComponent,
        PersonneDeleteUserPopupComponent,
        PersonneChangePasswordDialogComponent,
        PersonneChangePasswordPopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AdmingatewayPersonneModule {}
